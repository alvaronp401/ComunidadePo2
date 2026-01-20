# Refugio dos Exilados - Architecture & Standards

**This document serves as the unwavering source of truth for the project's architecture, security, and coding standards.**

## 1. Core Principles

*   **Security First**: Zero Trust backend. All API routes (except public read-only if specified) require JWT Authentication.
*   **Separation of Concerns**: Strict decoupling between Database Entities and API Responses.
*   **Standardization**: Uniform Error Handling, API Responses, and Coding Styles.

## 2. Infrastructure (Docker)

*   **Strategy**: All infrastructure services (Database, Keycloak, etc.) run via `docker-compose`.
*   **Database**: PostgreSQL (Latest Alpine).
*   **Migrations**: usage of **Flyway** is mandatory.
    *   No manual schema changes.
    *   Scripts: `V{Major}.{Minor}.{Patch}__{Description}.sql`.

## 3. Backend Architecture (Quarkus)

### Layered Structure
1.  **Resource API Layer** (`/api`):
    *   Entry point for HTTP requests.
    *   **Strict Rule**: Never accept or return `Entity` classes. Use DTOs.
    *   Validations happen here (`@Valid`).
2.  **Service Layer**:
    *   Business Logic.
    *   Transaction Boundaries (`@Transactional`).
3.  **Repository Layer**:
    *   Database Access via Panache.
    *   Abstract generic queries.

### Key Patterns
*   **DTO Mapping**: Use **MapStruct** for zero-overhead mapping between Entities and DTOs.
*   **Base Entitiy**: All entities extend `BaseEntity` (id, createdAt, updatedAt).
*   **Global Exception Handling**: All exceptions must be caught by `GlobalExceptionHandler` and converted to a standard JSON error response:
    ```json
    {
      "code": "ERROR_CODE",
      "message": "Human readable message",
      "details": ["Validation error 1", "Validation error 2"]
    }
    ```

## 4. Frontend Architecture (React + Vite)

### Standards
*   **Language**: TypeScript (Strict mode).
*   **Styling**: TailwindCSS.
*   **State Management**: React Query (Server state) + Context API (UI state).

### Integration Pattern
*   **API Client**: Single Axios instance in `src/api/client.ts`.
*   **Interceptors**:
    *   *Request*: Automatically attach `Authorization: Bearer <token>`.
    *   *Response*: Global handler for `401 Unauthorized` (logout/redirect) and `500 Server Error` (toast notification).

## 5. Current Folder Structure (As Built)

### Backend (`/backend/src/main/java/com/refugio`)
*   `api/` -> REST Controllers (`LessonResource.java`) - *Entry Point Only*
*   `core/` -> Shared Logic (`BaseEntity.java`, `GlobalExceptionHandler.java`)
*   `domain/` -> JPA Entities (`LessonProgress.java`)
*   `repository/` -> Panache Repositories (`LessonProgressRepository.java`)
*   `service/` -> Business Logic (`LessonService.java`) - *Encapsulates rules*

### Frontend (`/frontend/src`)
*   `api/` -> Axios Configuration (`client.ts`)
*   `components/` -> Reusable UI (`PageLoader.tsx`, `ui/button.tsx`)
    *   `dashboard/` -> Feature Specific (`VideoPlayer.tsx`, `SidebarModule.tsx`, `SalesFunnel.tsx`)
*   `pages/` -> Route Views (`DashboardPage.tsx` - *Container Only*)
*   `services/` -> API Adapters (`LessonService.ts`)
*   `lib/` -> Utilities (`utils.ts`)

## 6. DMAIC Process Status

### Feature: Lesson Progress Tracking
*   **[D]efine**: Goal: Track user lesson completion across sessions. (Status: **Done**)
*   **[M]easure**: Current State: No persistence, frontend-only state lost on refresh. (Status: **Done**)
*   **[A]nalyze**: Root Cause: Missing backend table and API connection. (Status: **Done**)
*   **[I]mprove**:
    *   Created `lesson_progress` table (V1.0.1).
    *   Implemented `LessonResource` API.
    *   Integrated Frontend `LessonService` + `PageLoader`.
    *   (Status: **Done**)
*   **[C]ontrol**: Verify persistence via Docker logs and Browser Refresh. (Status: **Done**)

## 7. Branching & Git
*   `main`: Production-ready code.
*   `develop`: Integration branch.
*   `feature/abc`: Specific features.
