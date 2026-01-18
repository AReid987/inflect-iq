---
type: Page
title: 'Story 2.3: Implement Agent Start/Stop Controls'
description: null
icon: null
createdAt: '2025-08-02T20:54:06.053Z'
creationDate: 2025-08-02 15:54
modificationDate: 2025-08-02 15:56
tags: []
coverImage: null
---

# Story 2.3: Implement Agent Start/Stop Controls

## Status: Draft

## Story

- As a user, I want to have start and stop buttons for each agent on the dashboard, so that I have direct control over their operation.

## Acceptance Criteria (ACs)

1. Backend endpoints `POST /api/v1/agents/{agent_id}/start` and `POST /api/v1/agents/{agent_id}/stop` are created.

2. For this story, the endpoints can simply log the action and return a `204 No Content` success response.

3. The `AgentStatusCard` component's "Start" and "Stop" buttons are now functional.

4. Clicking a button triggers a call to the respective backend endpoint with the correct `agent_id`.

5. The UI provides immediate feedback (e.g., disabling the buttons and showing a loading spinner) during the API call.

6. Upon a successful API response, the UI either re-fetches the agent list to show the updated status or optimistically updates the status locally.

## Tasks / Subtasks

- [ ] **Backend:** Create the `POST .../start` endpoint in FastAPI.

- [ ] **Backend:** Create the `POST .../stop` endpoint in FastAPI.

- [ ] **Frontend:** In `AgentStatusCard.tsx`, implement `onClick` handlers for the buttons.

- [ ] **Frontend:** Use TanStack Query's `useMutation` hook to handle the POST requests for starting and stopping agents.

- [ ] **Frontend:** Implement logic to invalidate the main agent list query upon successful mutation, causing a re-fetch.

- [ ] **Frontend:** Add loading states to the buttons to provide user feedback.

## Dev Technical Guidance

- This story focuses on the frontend-to-backend communication. The actual mechanism for starting/stopping the trading logic in the backend is out of scope for this story and will be handled later.

- Use optimistic UI updates for a faster perceived response. For example, immediately change the status to "stopping..." in the UI when the button is clicked.

