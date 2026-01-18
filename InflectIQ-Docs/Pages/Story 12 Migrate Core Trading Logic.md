---
type: Page
title: 'Story 1.2: Migrate Core Trading Logic'
description: null
icon: null
createdAt: '2025-08-03T00:08:30.107Z'
creationDate: 2025-08-02 19:08
modificationDate: 2025-08-02 19:12
tags: []
coverImage: null
---

## **File Created:** `docs/stories/1.2.story.md`

# Story 1.2: Migrate Core Trading Logic

## Status: Draft

## Story

- As a developer, I want to migrate the existing `moneymagents` logic into the `apps/api` package, so that it can be run and managed within the new architecture.

## Acceptance Criteria (ACs)

1. The core Python source code from `moneymagents` is moved into `apps/api`.

2. The logic is refactored out of CLI entry points and is available as importable modules.

3. A new `main.py` initializes a FastAPI application.

4. All Python dependencies are consolidated into `apps/api/requirements.txt`.

## Dev Technical Guidance

- **Reference:** The `project-structure-backend.md` file shows the source structure. The goal is to make the logic in `agents/` and `graph/` usable by a web framework.

---
