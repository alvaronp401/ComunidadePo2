# Usar imagem leve do Python
FROM python:3.12-slim

# Diretório de trabalho no container
WORKDIR /app

# Instalar dependências (apenas flask e requests por enquanto)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar o código e o banco de dados inicial
COPY license_server.py .
COPY server_db.json .

# Expor a porta 5000
EXPOSE 5000

# Rodar com Gunicorn para produção (mais robusto que o servidor dev do Flask)
# Primeiro instalamos o gunicorn
RUN pip install gunicorn

# Comando de entrada
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "license_server:app"]
