---
phase: 1
plan: 3
wave: 2
---

# Plan 1.3: Core Backend Infrastructure

## Objective
Implement core infrastructure components: Database connection (MongoDB), consistent logging (Pino), and environment configuration management.

## Context
- .gsd/SPEC.md (MongoDB, Mongoose, Pino)
- .gsd/ARCHITECTURE.md (Configuration strategy)

## Tasks

<task type="auto">
  <name>Install Infrastructure Dependencies</name>
  <files>
    core-backend/package.json
  </files>
  <action>
    - Install `mongoose`, `pino`, `dotenv`
    - Install dev dependencies: `@types/mongoose`, `pino-pretty` (for dev logging)
  </action>
  <verify>
    - `npm list mongoose` returns version
  </verify>
  <done>
    - Dependencies installed
  </done>
</task>

<task type="auto">
  <name>Implement Logger & Config</name>
  <files>
    core-backend/src/core/logger.ts
    core-backend/src/config/index.ts
    core-backend/.env.example
  </files>
  <action>
    - Create `src/config/index.ts`: Load `.env` using dotenv, validate required vars (PORT, MONGO_URI, LOG_LEVEL), export config object.
    - Create `src/core/logger.ts`: Configure Pino logger.
    - Create `.env.example`: Template for env vars.
  </action>
  <verify>
    - Run custom script to import logger and log "Test message"
  </verify>
  <done>
    - Logger works
    - Config loads env vars
  </done>
</task>

<task type="auto">
  <name>Implement Database Connection</name>
  <files>
    core-backend/src/database/index.ts
    core-backend/src/server.ts
  </files>
  <action>
    - Create `src/database/index.ts`: Export function `connectDatabase` that connects to MongoDB using Mongoose.
    - Update `src/server.ts`: Call `connectDatabase` before starting server.
  </action>
  <verify>
    - Start server, check logs for "Database connected" message (requires valid MONGO_URI or mock)
  </verify>
  <done>
    - Database connection logic implemented
  </done>
</task>

## Success Criteria
- [ ] Application connects to MongoDB on startup
- [ ] Logs are structured (JSON in prod, pretty in dev)
- [ ] Environment variables are type-safe/validated
