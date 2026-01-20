# 🚀 Deployment Guide - Hostinger VPS (CloudPanel)

This guide details how to securely deploy "Refúgio dos Exilados" to your VPS.

## ⚠️ Security Critical
The golden rule of this deployment: **The Backend Port (8080) is NEVER exposed to the internet.**
All traffic must pass through **Nginx** (via CloudPanel), which acts as our secure gatekeeper.

---

## 1. Preparation on VPS

Ensure your VPS has:
1.  **Docker & Docker Compose** installed.
2.  **Git** installed (to pull the repo).
3.  **CloudPanel** running (manages Nginx/SSL).

## 2. Setting up the Files

On your VPS, clone the repository to a folder (e.g., `/home/refugio/app`):

```bash
cd /home/refugio
git clone https://github.com/seu-usuario/refugiodosexilados.git app
cd app/deployment
```

## 3. Configuration (.env)

Create a `.env` file in the `deployment/` folder based on security best practices.
**DO NOT commit this file to Git.**

```bash
# .env content
DB_USER=refugio_prod
DB_PASSWORD=SuperSenhaSegura123!
DOMAIN_URL=https://refugiodosexilados.com
```

## 4. Launching the Backend

Run the production composition. This uses `docker-compose.prod.yaml` which binds ports to `127.0.0.1` only.

```bash
docker-compose -f docker-compose.prod.yaml up -d --build
```

**Verify Security:**
Run `netstat -tulnp | grep 8080`.
✅ **Correct**: `127.0.0.1:8080` (Localhost only)
❌ **DANGER**: `0.0.0.0:8080` (Exposed to world - Fix firewall immediately!)

## 5. Configuring CloudPanel / Nginx

1.  Login to CloudPanel.
2.  Go to your Generic Site (`refugiodosexilados.com`).
3.  **Vhost / Nginx Config**:
    Copy the content of `deployment/nginx-cloudpanel-example.conf` to your Vhost config.
    
    **Key adjustments in Nginx:**
    *   `root`: Point to where you built your React frontend (e.g., `/home/refugio/htdocs/frontend/dist`).
    *   `/api/`: Must proxy to `http://127.0.0.1:8080/api/`.

## 6. Frontend Build

On the VPS (or your local machine and upload via FTP):

```bash
cd frontend
npm install
npm run build
cp -r dist/* /home/refugio/htdocs/frontend/dist/
```

## 7. Final Checklist

- [ ] **SSL**: Is HTTPS active in CloudPanel?
- [ ] **Firewall**: Is port 8080 BLOCKED in Hostinger Firewall? (Should be by default, but check).
- [ ] **Database**: Is the database password strong?
- [ ] **Logs**: Check `docker logs -f refugio_backend_prod` for any startup errors.
