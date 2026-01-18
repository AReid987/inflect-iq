---
type: Page
title: 'Story 5.2: Build the Core Dashboard UI'
description: null
icon: null
createdAt: '2025-08-03T00:10:47.973Z'
creationDate: 2025-08-02 19:10
modificationDate: 2025-08-02 19:14
tags: []
coverImage: null
---

## **File Created:** `docs/stories/5.2.story.md`

# Story 5.2: Build the Core Dashboard UI

## Status: Draft

## Story

- As Chris, I want a dashboard that shows me the real-time status of my system, so I can monitor its performance and decisions.

## Acceptance Criteria (ACs)

1. The Next.js dashboard connects to the backend via a WebSocket for real-time updates from Pub/Sub.

2. The UI displays the current position (e.g., "LONG 1 /NQ").

3. The UI displays the current P&L.

4. The UI displays the latest signal received from each of the data agents (1-4).

## Dev Technical Guidance

- A WebSocket server can be added to the FastAPI backend to push messages from Pub/Sub to the connected frontend client.

---
