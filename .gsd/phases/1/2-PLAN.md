---
phase: 1
plan: 2
wave: 1
---

# Plan 1.2: Core Backend Implementation

## Objective
Set up the Express application, server entry point, and basic health check route. Verify the server can start and respond to requests.

## Context
- .gsd/SPEC.md (Express, Node.js)
- core-backend/package.json (created in Plan 1.1)

## Tasks

<task type="auto">
  <name>Install Core Dependencies</name>
  <files>
    core-backend/package.json
  </files>
  <action>
    - Install production dependencies: `express`, `cors`, `helmet`, `dotenv`
    - Install dev dependencies: `@types/express`, `@types/cors`
  </action>
  <verify>
    - `npm list express` returns version
  </verify>
  <done>
    - Dependencies installed
  </done>
</task>

<task type="auto">
  <name>Create App & Server Entry Points</name>
  <files>
    core-backend/src/app.ts
    core-backend/src/server.ts
  </files>
  <action>
    - Create `src/app.ts`: Initialize Express app, apply default middlewares (cors, helmet, json), export app.
    - Create `src/server.ts`: Import app, listen on port (default 5000), log startup message.
    - Add `dev` script to `package.json`: `nodemon src/server.ts`
  </action>
  <verify>
    - Run `npm run dev` and check for "Server running" message
    - Curl request to localhost:5000 (should 404 but connect)
  </verify>
  <done>
    - Server starts and listens
  </done>
</task>

## Success Criteria
- [ ] Server running on port 5000
- [ ] Express app handles requests
