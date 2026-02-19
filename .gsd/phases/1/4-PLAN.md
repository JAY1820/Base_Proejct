---
phase: 1
plan: 4
wave: 2
---

# Plan 1.4: Error Handling & Middleware

## Objective
Implement a robust, centralized error handling strategy. This ensures consistent error responses (JSON format) and prevents leakage of sensitive stack traces in production.

## Context
- .gsd/SPEC.md (Centralized error handling)
- .gsd/ARCHITECTURE.md (Security best practices)

## Tasks

<task type="auto">
  <name>Implement Error Classes</name>
  <files>
    core-backend/src/core/error.ts
  </files>
  <action>
    - Create `src/core/error.ts`
    - Implement `HttpException` class (extends Error) with `status` and `message` properties
    - Implement specific error subclasses if needed (e.g., `NotFoundException`, `BadRequestException`) or just use the base class for now
  </action>
  <verify>
    - Import `src/core/error.ts` in a test script and instantiate `HttpException`
  </verify>
  <done>
    - Classes exist and compile
  </done>
</task>

<task type="auto">
  <name>Implement Global Error Middleware</name>
  <files>
    core-backend/src/middlewares/error.middleware.ts
    core-backend/src/app.ts
  </files>
  <action>
    - Create `src/middlewares/error.middleware.ts`: Export an Express ErrorMiddleware function
    - Middleware should catch `HttpException` and return standardized JSON response: `{ success: false, status, message, stack? }`
    - Hide stack trace if `NODE_ENV === 'production'`
    - Register middleware in `src/app.ts` *after* all routes
  </action>
  <verify>
    - Create a test route that throws an error
    - Curl request to that route, check for JSON error response
  </verify>
  <done>
    - Error responses are consistent JSON
  </done>
</task>

## Success Criteria
- [ ] All errors return JSON format
- [ ] Production stack traces are hidden
