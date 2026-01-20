from flask import Flask, request, jsonify
import json
import os
from datetime import datetime
from functools import wraps
import jwt
from jwt import PyJWKClient
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Habilita CORS

DB_FILE = "server_db.json"

# --- SECURITY CONFIG ---
# Ajuste para o URL interno do Docker se necessario, mas localhost funciona se rodando fora
KEYCLOAK_URL = "http://localhost:8081/realms/refugio-realm" 
JWKS_URL = f"{KEYCLOAK_URL}/protocol/openid-connect/certs"

def requires_role(role_needed):
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            # 1. Pega o Token do Header
            auth_header = request.headers.get('Authorization')
            if not auth_header:
                return jsonify({"message": "Authorization header missing"}), 401
            
            try:
                # Bearer <token>
                token = auth_header.split(" ")[1]
                
                # 2. Busca Chave Publica no Keycloak (Cache automatico pelo PyJWKClient)
                jwks_client = PyJWKClient(JWKS_URL)
                signing_key = jwks_client.get_signing_key_from_jwt(token)
                
                # 3. Valida Assinatura
                data = jwt.decode(
                    token,
                    signing_key.key,
                    algorithms=["RS256"],
                    options={"verify_aud": False} # Simplifica, valida apenas assinatura/expiracao
                )
                
                # 4. Verifica Role
                roles = data.get("realm_access", {}).get("roles", [])
                
                # Permite se tiver a role pedida OU 'admin' (superusuário)
                if role_needed not in roles and 'admin' not in roles:
                     return jsonify({"message": f"Acesso Negado. Role '{role_needed}' necessaria."}), 403
                     
            except jwt.ExpiredSignatureError:
                return jsonify({"message": "Token Expirado"}), 401
            except jwt.InvalidTokenError as e:
                print(f"Invalid Token: {e}")
                return jsonify({"message": "Token Invalido"}), 401
            except Exception as e:
                print(f"Auth Error: {e}")
                return jsonify({"message": "Erro na autenticacao"}), 500
                
            return f(*args, **kwargs)
        return decorated_function
    return decorator

# --- DATABASE MANAGEMENT ---
def load_db():
    if not os.path.exists(DB_FILE):
        return {}
    with open(DB_FILE, "r") as f:
        return json.load(f)

def save_db(data):
    with open(DB_FILE, "w") as f:
        json.dump(data, f, indent=4)

# --- API ENDPOINTS ---

@app.route('/')
def home():
    return "🛡️ License Server is RUNNING (SECURE MODE)!"

@app.route('/validate', methods=['POST'])
def validate_license():
    # Endpoint PUBLICO (Bots acessam sem login)
    data = request.json
    hwid = data.get("hwid")
    
    print(f"📡 Request recebido para HWID: {hwid}")
    
    if not hwid:
        return jsonify({"status": "invalid", "message": "HWID Missing"}), 400

    db = load_db()
    
    if hwid not in db:
        return jsonify({
            "status": "denied",
            "message": "HWID não cadastrado."
        }), 403

    client = db[hwid]
    
    # 1. Check BAN
    if client.get("banned", False):
        return jsonify({
            "status": "banned",
            "message": "🚫 BANIDO: Violação de Termos."
        }), 403

    # 2. Check Expiration
    expire_str = client.get("expire_date", "2000-01-01")
    
    # Suporte Hibrido: Tenta ISO, depois Date Only
    try:
        expire_date = datetime.fromisoformat(expire_str)
    except ValueError:
         # Fallback para chaves antigas (assume final do dia)
         expire_date = datetime.strptime(expire_str, "%Y-%m-%d").replace(hour=23, minute=59, second=59)

    now = datetime.now()
    remaining = expire_date - now
    
    if now > expire_date:
         return jsonify({
            "status": "expired",
            "message": f"Licença expirou em {expire_str}"
        }), 403

    # 3. Success
    return jsonify({
        "status": "active",
        "message": "Acesso Autorizado",
        "days_left": remaining.days,
        "seconds_left": remaining.total_seconds(), # Precisao para frontend
        "expire_iso": expire_date.isoformat()
    })

# --- ADMIN API (PROTECTED) ---

@app.route('/admin/list', methods=['GET'])
@requires_role('keys') # Protegido
def admin_list():
    """Retorna todas as licencas para o Dashboard"""
    db = load_db()
    
    # Converter formato para lista amigavel ao frontend
    response_list = []
    for hwid, data in db.items():
        expire_str = data.get("expire_date", "2000-01-01")
        
        try:
            expire_date = datetime.fromisoformat(expire_str)
        except ValueError:
             expire_date = datetime.strptime(expire_str, "%Y-%m-%d").replace(hour=23, minute=59, second=59)

        remaining = expire_date - datetime.now()
        days_left = remaining.days
        
        response_list.append({
            "hwid": hwid,
            "banned": data.get("banned", False),
            "expire_date": expire_date.isoformat(), # Uniformiza para o frontend
            "days_left": days_left,
            "seconds_left": remaining.total_seconds(),
            "status": "BANNED" if data.get("banned") else ("EXPIRED" if days_left < 0 and remaining.total_seconds() < 0 else "ACTIVE")
        })
        
    return jsonify(response_list)

@app.route('/admin/toggle_ban', methods=['POST'])
@requires_role('keys') # Protegido
def admin_toggle_ban():
    data = request.json
    hwid = data.get("hwid")
    
    if not hwid: return "HWID missing", 400
    
    db = load_db()
    if hwid in db:
        # Inverte o status
        db[hwid]["banned"] = not db[hwid]["banned"]
        save_db(db)
        return jsonify({"status": "updated", "new_banned_state": db[hwid]["banned"]})
    
    return jsonify({"status": "error", "message": "HWID not found"}), 404

@app.route('/admin/delete', methods=['POST'])
@requires_role('keys') # Protegido
def admin_delete():
    data = request.json
    hwid = data.get("hwid")
    
    if not hwid: return "HWID missing", 400
    
    db = load_db()
    if hwid in db:
        del db[hwid]
        save_db(db)
        return jsonify({"status": "deleted", "hwid": hwid})
    
    return jsonify({"status": "error", "message": "HWID not found"}), 404

@app.route('/admin/add', methods=['POST'])
@requires_role('keys') # Protegido
def admin_add():
    """Adiciona ou renova um usuario com precisao de segundos"""
    data = request.json
    hwid = data.get("hwid")
    days = float(data.get("days", 30)) # Aceita float (ex: 2.5 dias)
    
    if not hwid: return "HWID missing", 400
    
    import datetime as dt
    # Soma EXATAMENTE o numero de dias ao momento atual
    expire = (datetime.now() + dt.timedelta(days=days)).isoformat(timespec='seconds')
    
    db = load_db()
    db[hwid] = {
        "banned": False,
        "expire_date": expire,
        "created_at": datetime.now().isoformat(timespec='seconds')
    }
    save_db(db)
    
# --- CONFIG MANAGEMENT ---
CONFIG_FILE = "server_config.json"

def load_config():
    if not os.path.exists(CONFIG_FILE):
        # Default Config
        return {"price_brl": 5.50}
    with open(CONFIG_FILE, "r") as f:
        return json.load(f)

def save_config(data):
    with open(CONFIG_FILE, "w") as f:
        json.dump(data, f, indent=4)

# --- PUBLIC API ---

@app.route('/quote', methods=['GET'])
def get_quote():
    """Retorna a cotação da Divine"""
    config = load_config()
    return jsonify({
        "currency": "Divine Orb",
        "price_brl": config.get("price_brl", 5.50),
        "updated_at": datetime.now().isoformat(),
        "discord_url": "https://discord.gg/refugiodosexilados"
    })

@app.route('/admin/set_quote', methods=['POST'])
@requires_role('keys') # Reusa a role 'keys' (admins tb tem acesso)
def set_quote():
    data = request.json
    try:
        new_price = float(data.get("price"))
        config = load_config()
        config["price_brl"] = new_price
        save_config(config)
        return jsonify({"status": "updated", "price_brl": new_price})
    except (ValueError, TypeError):
        return jsonify({"message": "Invalid Price"}), 400

if __name__ == '__main__':
    print("🚀 License Server rodando em http://localhost:5000 (SECURE w/ Authenticated JWT)")
    app.run(host='0.0.0.0', port=5000, debug=True)
