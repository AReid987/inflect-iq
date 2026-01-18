---
type: Page
title: 'Aigency Trades: Doc Sharding: Operational Guidelines'
description: null
icon: null
createdAt: '2025-08-02T20:14:53.617Z'
creationDate: 2025-08-02 15:14
modificationDate: 2025-08-02 15:18
tags: []
coverImage: null
---

### Operational Guidelines

This document contains the coding standards, testing strategy, and security best practices for the project.

- **Coding Standards:** Use Prettier/ESLint for TypeScript and Black/Flake8 for Python. `camelCase` for TS, `snake_case` for Python.

- **Overall Testing Strategy:** Unit tests for components/functions, Integration tests for API endpoints, E2E tests for critical user flows.

- **Security Best Practices:** Manage secrets via Vercel Environment Variables. Use Pydantic for backend input validation. Implement secure authentication.

