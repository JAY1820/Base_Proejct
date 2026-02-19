---
phase: 1
plan: 5
wave: 3
---

# Plan 1.5: Admin Panel Setup

## Objective
Initialize the React frontend application using Vite and configure Tailwind CSS for styling. Set up the basic directory structure.

## Context
- .gsd/SPEC.md (React, Vite, Tailwind)
- .gsd/ARCHITECTURE.md (Folder structure)

## Tasks

<task type="auto">
  <name>Initialize React App</name>
  <files>
    admin-panel/package.json
    admin-panel/vite.config.ts
    admin-panel/tsconfig.json
  </files>
  <action>
    - Create `admin-panel` application using `npm create vite@latest admin-panel -- --template react-ts`
    - Run `npm install` inside `admin-panel`
  </action>
  <verify>
    - `npm run dev` starts the dev server (curl check)
  </verify>
  <done>
    - Vite project initialized
  </done>
</task>

<task type="auto">
  <name>Configure Tailwind CSS</name>
  <files>
    admin-panel/tailwind.config.js
    admin-panel/postcss.config.js
    admin-panel/src/index.css
  </files>
  <action>
    - Install `tailwindcss` `postcss` `autoprefixer` as dev dependencies
    - Run `npx tailwindcss init -p` to create config files
    - Configure `tailwind.config.js` to scan `./src/**/*.{js,ts,jsx,tsx}`
    - Add standard Tailwind directives to `src/index.css`: `@tailwind base; @tailwind components; @tailwind utilities;`
  </action>
  <verify>
    - Check if `admin-panel/tailwind.config.js` has content paths configured
  </verify>
  <done>
    - Tailwind configured
  </done>
</task>

<task type="auto">
  <name>Create Folder Structure</name>
  <files>
    admin-panel/src/components
    admin-panel/src/context
    admin-panel/src/hooks
    admin-panel/src/layouts
    admin-panel/src/pages
    admin-panel/src/services
    admin-panel/src/types
  </files>
  <action>
    - Create directories defined in ARCHITECTURE.md under `admin-panel/src/`
    - Clean up default `src/App.tsx` and `src/App.css` (remove boilerplate)
  </action>
  <verify>
    - `Test-Path admin-panel/src/components` returns true
  </verify>
  <done>
    - Frontend structure ready
  </done>
</task>

## Success Criteria
- [ ] Admin panel runs on dev server (default port 5173)
- [ ] Tailwind CSS constructs (e.g., `text-xl`) work
