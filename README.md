# 🎮 Comunidade Po2 - Platform

This repository contains the full-stack infrastructure for the "Refúgio dos Exilados" community platform and license management system.
It orchestrates the User Dashboard, Security Authentication, and License Validation for external tools.

## 🏗️ Architecture

The project follows a Microservices-like architecture managed by Docker Compose:

*   **Frontend:** React (Vite + TypeScript). User Dashboard for buying/managing licenses.
*   **Backend:** Java (Quarkus). Core business logic, integrating with Mercado Pago (if active) and Database.
*   **Auth:** Keycloak. Identity and Access Management.
*   **Database:** Oracle Express Edition (XE).
*   **License Server:** Python (Flask). Dedicated High-Performance microservice for validating HWIDs from client bots.

## 🚀 How to Run (Development)

Prerequisite: Docker & Docker Compose installed.

1.  **Start Infrastructure:**
    ```bash
    docker-compose up -d
    ```
    This will spin up: Database, Keycloak, Backend, and License Server.

2.  **Start Frontend:**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

3.  **Access:**
    *   Frontend: `http://localhost:5173`
    *   Keycloak: `http://localhost:8081`
    *   License Server: `http://localhost:5000`

## 📦 Deployment (AWS)

For production deployment of the License Server component, refer to `GUIDE_DEPLOY_AWS.md` (available in the documentation).

---
*Powered by Refúgio dos Exilados*
