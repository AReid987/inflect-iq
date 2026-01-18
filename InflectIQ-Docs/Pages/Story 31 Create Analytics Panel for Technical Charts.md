---
type: Page
title: 'Story 3.1: Create Analytics Panel for Technical Charts'
description: null
icon: null
createdAt: '2025-08-02T20:54:47.454Z'
creationDate: 2025-08-02 15:54
modificationDate: 2025-08-02 15:56
tags: []
coverImage: null
---

# Story 3.1: Create Analytics Panel for Technical Charts

## Status: Draft

## Story

- As a user, I want to see a dedicated panel on my dashboard that displays charts of key technical indicators (e.g., RSI, MACD) for assets my agents are trading, so that I have more context for their decisions.

## Acceptance Criteria (ACs)

1. A new backend endpoint `GET /api/v1/analytics/technical` is created.

2. For this story, the endpoint returns a mock JSON object with data suitable for charting (e.g., an array of data points with timestamps and values).

3. A new frontend component `AnalyticsPanel.tsx` is created.

4. A charting library (e.g., Recharts) is installed and configured in the frontend project.

5. The `AnalyticsPanel` fetches data from the new endpoint and renders a line or bar chart displaying the technical indicator data.

6. The dashboard page now includes the `AnalyticsPanel` component.

## Tasks / Subtasks

- [ ] **Backend:** Create the `/api/v1/analytics/technical` endpoint in FastAPI.

- [ ] **Backend:** Implement the endpoint to return a mock data series for at least one technical indicator (e.g., RSI).

- [ ] **Frontend:** Install a charting library like Recharts (`npm install recharts`).

- [ ] **Frontend:** Create the `AnalyticsPanel.tsx` component.

- [ ] **Frontend:** Inside the component, fetch data and configure a chart to display it.

- [ ] **Frontend:** Add the `AnalyticsPanel` to the `dashboard/page.tsx` layout.

## Dev Technical Guidance

- **Mock Data Shape:** The API should return a predictable shape, for example: `{ "indicator": "RSI", "data": [{ "timestamp": 1672531200, "value": 70.5 }, ...] }`.

- **Charting Library:** Recharts is recommended as it integrates well with the `shadcn/ui` aesthetic. Refer to its documentation for implementation details.

