# ARCHITECTURE.md

## Folder Structure

```
/
├── core-backend/           # Node.js/Express Backend
│   ├── src/
│   │   ├── config/         # Environment variables, database connection
│   │   ├── core/           # Core functionality (logger, basic error handling)
│   │   ├── modules/        # Feature modules (Auth, User, Role, Permission)
│   │   │   ├── auth/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── auth.routes.ts
│   │   │   │   └── auth.validation.ts
│   │   │   └── ...
│   │   ├── shared/         # Shared utilities, constants, interfaces
│   │   ├── routes/         # Centralized route definitions
│   │   │   ├── api.routes.ts   # /api/*
│   │   │   └── admin.routes.ts # /admin/*
│   │   └── app.ts          # Express app setup
│   └── package.json
│
├── admin-panel/            # React Admin Dashboard
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React Context (Auth, Theme)
│   │   ├── hooks/          # Custom hooks (useAuth, usePermission)
│   │   ├── layouts/        # Layout components (Dashboard, Auth)
│   │   ├── pages/          # Application pages
│   │   ├── services/       # API integration services
│   │   ├── types/          # TypeScript definitions
│   │   └── App.tsx
│   └── package.json
│
└── docker-compose.yml      # Docker orchestration
```

## Database Schema (MongoDB)

### Users Collection
- `_id`: ObjectId
- `email`: String (Unique)
- `password`: String (Hashed)
- `roles`: [ObjectId] (Ref: Roles)
- `permissions`: [ObjectId] (Ref: Permissions) - *Direct user permissions override*
- `createdAt`: Date
- `updatedAt`: Date

### Roles Collection
- `_id`: ObjectId
- `name`: String (Unique, e.g., 'admin', 'editor')
- `slug`: String (Unique, e.g., 'admin')
- `permissions`: [ObjectId] (Ref: Permissions)
- `description`: String

### Permissions Collection
- `_id`: ObjectId
- `name`: String (Unique, e.g., 'create-user')
- `slug`: String (Unique, e.g., 'user.create')
- `group`: String (e.g., 'User Management')
- `description`: String

## Security Best Practices

1.  **Authentication**:
    -   JWT for stateless authentication.
    -   Web tokens: Short-lived access tokens (15m), Long-lived refresh tokens (7d).
    -   HttpOnly cookies for refresh tokens to prevent XSS.

2.  **Authorization (RBAC)**:
    -   Middleware to check permissions on every protected route.
    -   `roleMiddleware` for coarse-grained access.
    -   `permissionMiddleware` for fine-grained access.

3.  **Data Protection**:
    -   Input validation using Zod schemas.
    -   Sanitization of inputs to prevent NoSQL injection.
    -   Helmet for setting secure HTTP headers.
    -   Rate limiting to prevent brute-force attacks.

4.  **Logging & Monitoring**:
    -   Pino logger for structured logging (JSON format).
    -   Centralized error handling middleware.

## Scalability Strategy

1.  **Stateless Architecture**:
    -   The backend is stateless, allowing horizontal scaling behind a load balancer.

2.  **Database Indexing**:
    -   Indexes on frequently queried fields (`email`, `slug`, `role.slug`).

3.  **Caching (Future)**:
    -   Redis can be introduced for caching permissions and session data if needed.

4.  **Microservices Ready**:
    -   The modular structure (`src/modules`) allows extracting features into separate services easily.
