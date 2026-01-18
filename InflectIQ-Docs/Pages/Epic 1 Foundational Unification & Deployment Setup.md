---
type: Page
title: 'Epic 1: Foundational Unification & Deployment Setup'
description: null
icon: null
createdAt: '2025-08-02T20:09:42.977Z'
creationDate: 2025-08-02 15:09
modificationDate: 2025-08-02 15:12
tags: []
coverImage: null
---

### Epic 1: Foundational Unification & Deployment Setup

**Goal:** To establish the core project structure and migrate existing codebases into a single, deployable application shell.

- **Story 1.1:** As a developer, I want to set up a new Turborepo with separate packages for the Next.js web app, the backend trading service, and shared logic, so that the project has a clean, scalable foundation.

- **Story 1.2:** As a developer, I want to migrate the existing CLI trading logic into the new backend service package, so that it can be run and managed within the new architecture.

- **Story 1.3:** As a developer, I want to migrate the existing frontend code into the Next.js web app package, so that the UI is part of the monorepo.

- **Story 1.4:** As a developer, I want to establish a basic CI/CD pipeline using GitHub Actions that automatically deploys the unified application to Vercel on a push to the main branch, so that we have an automated deployment process from day one.

---
