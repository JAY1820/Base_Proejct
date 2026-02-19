---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Core Backend Structure & Config

## Objective
Initialize the `core-backend` directory with TypeScript configuration, package management, and basic folder structure. This sets the foundation for all backend development.

## Context
- .gsd/SPEC.md (Framework-agnostic backend, TS, Node.js)
- .gsd/ARCHITECTURE.md (Folder structure definition)

## Tasks

<task type="auto">
  <name>Initialize Core Backend</name>
  <files>
    core-backend/package.json
    core-backend/tsconfig.json
    .gitignore
  </files>
  <action>
    - Create `core-backend` directory (if not exists)
    - Run `npm init -y` inside `core-backend`
    - Install dev dependencies: `typescript`, `ts-node`, `@types/node`, `nodemon`, `rimraf`
    - Create `tsconfig.json` with strict mode enabled, `outDir` to `./dist`, `rootDir` to `./src`
    - Create root `.gitignore` ignoring strict standard Node.js patterns (node_modules, dist, .env, etc.)
  </action>
  <verify>
    - Check if `core-backend/package.json` exists
    - Check if `core-backend/tsconfig.json` exists
    - Check `.gitignore` content
  </verify>
  <done>
    - npm install completes successfully
    - files exist
  </done>
</task>

<task type="auto">
  <name>Create Folder Structure</name>
  <files>
    core-backend/src/config
    core-backend/src/core
    core-backend/src/modules
    core-backend/src/shared
    core-backend/src/routes
  </files>
  <action>
    - Create all directories defined in ARCHITECTURE.md under `core-backend/src/`
    - Ensure `.gitkeep` or empty `index.ts` in each to preserve structure if needed
  </action>
  <verify>
    - `Test-Path core-backend/src/modules` returns true
  </verify>
  <done>
    - Directory structure matches ARCHITECTURE.md
  </done>
</task>

## Success Criteria
- [ ] `core-backend` is an initialized TypeScript project
- [ ] Folder structure is compliant with Clean Architecture limits
