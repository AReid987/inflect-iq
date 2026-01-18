---
type: Page
title: 'Aigency Trades: Story 1.1: Set Up Turborepo Project Structure'
description: null
icon: null
createdAt: '2025-08-02T20:21:33.468Z'
creationDate: 2025-08-02 15:21
modificationDate: 2025-08-02 15:22
tags: []
coverImage: null
---

# Story 1.1: Set Up Turborepo Project Structure

## Status: Draft

## Story

- As a developer, I want to set up a new Turborepo with separate packages for the Next.js web app, the backend trading service, and shared logic, so that the project has a clean, scalable foundation.

## Acceptance Criteria (ACs)

1. A new project initialized with Turborepo exists at the root level.

2. The directory structure precisely matches the one defined in `docs/project-structure.md`.

3. The `apps/web` directory contains a functional, boilerplate Next.js with TypeScript application.

4. The `apps/api` directory contains a placeholder Python project structure ready for FastAPI.

5. The `packages/` directory contains subdirectories for `ui`, `config`, and `shared-types`, each with a basic `package.json`.

6. The root `package.json` and `turbo.json` files are configured to manage the workspace.

7. A root-level `npm install` (or equivalent) successfully installs all dependencies for the entire monorepo.

8. A root-level `npm run build` (or equivalent) successfully builds all applications and packages in the monorepo.

## Tasks / Subtasks

- [ ] Initialize a new Turborepo project using the `npx create-turbo@latest` command.

- [ ] Delete any boilerplate applications that come with the default Turborepo starter.

- [ ] Create the application directories: `apps/web` and `apps/api`.

- [ ] Scaffold a new Next.js + TypeScript application inside `apps/web`.

- [ ] Create a basic Python project structure inside `apps/api` (e.g., an `app/` subdirectory and a `requirements.txt`).

- [ ] Create the package directories: `packages/ui`, `packages/config`, and `packages/shared-types`.

- [ ] Add a placeholder `package.json` to each directory within `packages/`.

- [ ] Configure the root `package.json` workspaces to include the new `apps/*` and `packages/*`.

- [ ] Configure the `turbo.json` pipeline for basic build and dev tasks.

- [ ] Run the install and build commands from the root to verify success.

## Dev Technical Guidance

- The **primary reference** for this task is the file `docs/project-structure.md`. The final directory structure you create **MUST** match the one defined in that document.

- Refer to `docs/tech-stack.md` for the chosen technologies. `apps/web` must be Next.js with TypeScript. `apps/api` should be set up for Python.

- The `packages/ui` directory should be configured as a stub for shared React components.

- The `packages/config` directory is intended to hold shared configurations like ESLint (`eslint-preset-acme`).

- The `packages/shared-types` directory is for sharing TypeScript interfaces between the frontend and backend in the future.

---
