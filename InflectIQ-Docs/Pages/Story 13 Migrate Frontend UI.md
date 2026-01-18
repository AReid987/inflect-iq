---
type: Page
title: 'Story 1.3: Migrate Frontend UI'
description: null
icon: null
createdAt: '2025-08-03T00:08:49.478Z'
creationDate: 2025-08-02 19:08
modificationDate: 2025-08-02 19:12
tags: []
coverImage: null
---

## **File Created:** `docs/stories/1.3.story.md`

# Story 1.3: Migrate Frontend UI

## Status: Draft

## Story

- As a developer, I want to migrate the existing Next.js frontend code into the `apps/web` package, so that the UI is part of the monorepo.

## Acceptance Criteria (ACs)

1. The `src/` directory from the original Next.js project is copied into `apps/web/`.

2. All dependencies from the original `package.json` are merged into `apps/web/package.json`.

3. The frontend application starts successfully via the monorepo root.

## Dev Technical Guidance

- **Reference:** The `project-structure-ui.md` file shows the source structure.

- **Prisma:** Ensure the Prisma schema and client generation are correctly configured within the `apps/web` package.

---
