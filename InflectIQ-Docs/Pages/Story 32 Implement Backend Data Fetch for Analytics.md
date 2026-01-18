---
type: Page
title: 'Story 3.2: Implement Backend Data Fetch for Analytics'
description: null
icon: null
createdAt: '2025-08-02T20:56:33.135Z'
creationDate: 2025-08-02 15:56
modificationDate: 2025-08-02 15:56
tags: []
coverImage: null
---

# Story 3.2: Implement Backend Data Fetch for Analytics

## Status: Draft

## Story

- As a user, I want the system to fetch and process the necessary market data to power the 'stockbot' analytics panel, so that the displayed information is accurate and up-to-date.

## Acceptance Criteria (ACs)

1. The backend service integrates a client/SDK for a market data provider (e.g., Alpaca, Polygon).

2. New backend modules/functions exist to fetch historical price data for a given symbol.

3. New backend modules/functions exist to calculate technical indicators (e.g., RSI, MACD) from the price data.

4. The `GET /api/v1/analytics/technical` endpoint is updated to use this new logic, replacing the mock data with real calculated data.

## Tasks / Subtasks

- [ ] **Backend:** Add a data provider SDK (e.g., `alpaca-trade-api-python`) to `apps/api/requirements.txt`.

- [ ] **Backend:** Implement a service/utility function to fetch historical bars for a stock symbol.

- [ ] **Backend:** Install a library for technical analysis (e.g., `pandas-ta`).

- [ ] **Backend:** Implement a service that takes price data and returns calculated indicators.

- [ ] **Backend:** Update the `/api/v1/analytics/technical` endpoint to orchestrate fetching, calculating, and returning the real data.

## Dev Technical Guidance

- **Reference:** The `moneymagents/dataflows` directory in your original project structure contains examples of how data was fetched from providers like Finnhub and yFinance. This can be used as a reference.

- **Security:** The API key for the market data provider must be stored securely as an environment variable and not hardcoded.

