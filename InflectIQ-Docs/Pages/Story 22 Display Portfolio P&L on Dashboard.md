---
type: Page
title: 'Story 2.2: Display Portfolio P&L on Dashboard'
description: null
icon: null
createdAt: '2025-08-02T20:48:59.068Z'
creationDate: 2025-08-02 15:48
modificationDate: 2025-08-02 15:55
tags: []
coverImage: null
---

# Story 2.2: Display Portfolio P&L on Dashboard

## Status: Draft

## Story

- As a user, I want the dashboard to show my overall portfolio's profit and loss (P&L) in real-time, so I can track performance at a glance.

## Acceptance Criteria (ACs)

1. A backend endpoint `GET /api/v1/portfolio/summary` is created that returns a summary of the portfolio.

2. For this story, the endpoint can return hardcoded, mock data (e.g., `{"total_pnl": 500.75, "total_value": 10500.75}`).

3. A new frontend component `PortfolioSummaryCard.tsx` is created.

4. The dashboard page fetches data from the `/api/v1/portfolio/summary` endpoint and displays the P&L and total value in the new component.

5. The P&L value is displayed in green if positive and red if negative.

## Tasks / Subtasks

- [ ] **Backend:** Create the `/api/v1/portfolio/summary` endpoint in the FastAPI application.

- [ ] **Backend:** Implement the endpoint to return a mock JSON object with P&L and total value.

- [ ] **Frontend:** Create the `PortfolioSummaryCard.tsx` component.

- [ ] **Frontend:** On the dashboard page, use TanStack Query (`useQuery`) to fetch the portfolio summary.

- [ ] **Frontend:** Pass the fetched data to the `PortfolioSummaryCard` component for display.

- [ ] **Frontend:** Implement conditional styling for the P&L value based on its sign.

## Dev Technical Guidance

- **API Contract:** The shape of the object returned from the API should be consistent with the API reference, like `{ "total_pnl": number, "total_value": number }`.

- **UI:** The component should have a clear loading state while data is being fetched. Refer to the UI/UX spec for visual guidelines.

