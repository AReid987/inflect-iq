---
type: Page
title: 'Aigency Trades: Doc Sharding: API Reference'
description: null
icon: null
createdAt: '2025-08-02T20:13:47.558Z'
creationDate: 2025-08-02 15:13
modificationDate: 2025-08-02 15:17
tags: []
coverImage: null
---

### API Reference

The backend will expose the following key internal REST API endpoints.

- `GET /api/v1/agents`

    - Description: Retrieves the status and basic P&L for all trading agents.

    - Success Response (`200 OK`): `[{ "id": "uuid", "name": "Agent 1", "status": "running", "pnl": 123.45 }]`

- `POST /api/v1/agents/{agent_id}/start`

    - Description: Starts a specific trading agent.

    - Success Response (`204 No Content`):

- `POST /api/v1/agents/{agent_id}/stop`

    - Description: Stops a specific trading agent.

    - Success Response (`204 No Content`):

- `GET /api/v1/portfolio/summary`

    - Description: Retrieves the overall portfolio summary.

    - Success Response (`200 OK`): `{ "total_pnl": 500.75, "total_value": 10500.75 }`

