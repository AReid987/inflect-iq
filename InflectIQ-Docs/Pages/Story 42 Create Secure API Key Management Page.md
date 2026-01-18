---
type: Page
title: 'Story 4.2: Create Secure API Key Management Page'
description: null
icon: null
createdAt: '2025-08-02T20:57:30.612Z'
creationDate: 2025-08-02 15:57
modificationDate: 2025-08-02 15:57
tags: []
coverImage: null
---

# Story 4.2: Create Secure API Key Management Page

## Status: Draft

## Story

- As a user, I want a dedicated settings page where I can securely enter, update, and store my encrypted brokerage API keys, so that the application can trade on my behalf.

## Acceptance Criteria (ACs)

1. A settings page exists at the `/settings` route and is protected by authentication.

2. The page contains a form with fields for Brokerage API Key and Secret Key.

3. A backend endpoint `POST /api/v1/user/keys` is created and protected.

4. When the form is submitted, the keys are sent to the backend endpoint.

5. The backend **encrypts** the keys before saving them to the user's record in the database.

6. The raw, unencrypted keys are **never** returned to the frontend in any API response.

## Tasks / Subtasks

- [ ] **Frontend:** Create the UI for the settings page and form in `apps/web/src/app/(main)/settings/page.tsx`.

- [ ] **Frontend:** Implement the form submission logic using `useMutation`.

- [ ] **Backend:** Create the `POST /api/v1/user/keys` endpoint.

- [ ] **Backend:** Add an encryption library (e.g., `cryptography` for Python) and create utility functions for encryption/decryption.

- [ ] **Backend:** Implement the endpoint logic to get the logged-in user's ID, encrypt the submitted keys, and update their record in the database using Prisma.

- [ ] **Backend:** Ensure the API response only contains a success or error status, not the keys themselves.

## Dev Technical Guidance

- **Security is Paramount:** The encryption key used by the backend must be a securely stored environment variable. The raw API keys from the user should only exist in memory on the server for the brief moment before they are encrypted and stored.

- **Prisma:** The database schema (`schema.prisma`) for the `User` model will need fields to store the encrypted keys (e.g., as a `String` or `Bytes`).

