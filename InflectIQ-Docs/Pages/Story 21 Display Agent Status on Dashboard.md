---
type: Page
title: 'Story 2.1: Display Agent Status on Dashboard'
description: null
icon: null
createdAt: '2025-08-02T20:35:06.905Z'
creationDate: 2025-08-02 15:35
modificationDate: 2025-08-02 15:35
tags: []
coverImage: null
---

# Story 2.1: Display Agent Status on Dashboard

## Status: Draft

## Story

- As a user, I want to view a dashboard that displays the real-time status (e.g., running, stopped) of each of my trading agents, so that I have immediate operational awareness.

## Acceptance Criteria (ACs)

1. A backend endpoint `GET /api/v1/agents` is created that returns a list of trading agents and their statuses.

2. For this story, the endpoint can return hardcoded, mock data.

3. A frontend component, `AgentStatusCard`, is created as specified in `docs/front-end-component-guide.md`.

4. The main dashboard page (`apps/web/src/app/(main)/dashboard/page.tsx`) fetches data from the `/api/v1/agents` endpoint.

5. The dashboard dynamically renders one `AgentStatusCard` for each agent returned from the API.

## Tasks / Subtasks

- [ ] **Backend:** Create the `/api/v1/agents` endpoint in the FastAPI application.

- [ ] **Backend:** Implement the endpoint to return a mock JSON array of agent objects.

- [ ] **Frontend:** Create the `AgentStatusCard.tsx` component.

- [ ] **Frontend:** On the dashboard page, use TanStack Query (`useQuery`) to fetch data from the backend endpoint.

- [ ] **Frontend:** Map over the fetched data to render the list of `AgentStatusCard` components.

## Dev Technical Guidance

- **API Contract:** The shape of the agent object returned from the API should match the `TradingAgent` interface defined in `docs/data-models.md`.

- **Component Design:** The visual implementation of the `AgentStatusCard` should follow the guidelines in the UI/UX Specification.

