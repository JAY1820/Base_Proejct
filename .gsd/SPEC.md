# SPEC.md — Project Specification

> **Status**: `FINALIZED`

## Vision
A reusable, production-ready backend foundation with a robust RBAC system and a React-based Admin Panel. The project aims to provide a scalable, framework-agnostic starting point for future applications, focusing on Clean Architecture, security, and developer experience.

## Goals

1.  **Build a Core Backend Foundation**:
    -   Node.js, Express, TypeScript, Clean Architecture.
    -   MongoDB with Mongoose.
    -   Robust Authentication (JWT, Access/Refresh Tokens).
    -   Advanced RBAC (User-Role-Permission, similar to Spatie).
    -   Docker-ready.

2.  **Develop a Modern Admin Panel**:
    -   React, Vite, TypeScript, Tailwind CSS.
    -   User, Role, and Permission management interfaces.
    -   Protected routes and permission-based UI rendering.

3.  **Ensure Reusability & Scalability**:
    -   Clear separation of concerns (Core, Modules, Shared).
    -   Framework-agnostic design for public APIs.
    -   Centralized configuration, logging (Pino), error handling, and validation (Zod).

## Non-Goals (Out of Scope)
-   Specific business domain logic (e.g., e-commerce, blogging) beyond the core system.
-   Public-facing frontend implementation (API is agnostic).
-   Specific deployment infrastructure details beyond Docker.

## Users
-   **Developers**: Who will use this template to bootstrap new projects.
-   **Administrators**: Who will use the Admin Panel to manage users, roles, and permissions.

## Constraints
-   **Backend**: Node.js, Express, TypeScript, MongoDB.
-   **Frontend**: React, Vite, Tailwind CSS.
-   **Architecture**: Monorepo (`/core-backend`, `/admin-panel`).

## Success Criteria
-   [ ] Backend compiles and runs with Docker.
-   [ ] JWT Authentication (Login, Refresh, Logout) works.
-   [ ] RBAC system limits access correctly (API & UI).
-   [ ] Admin Panel can manage Users, Roles, and Permissions.
-   [ ] Codebase follows Clean Architecture principles.
