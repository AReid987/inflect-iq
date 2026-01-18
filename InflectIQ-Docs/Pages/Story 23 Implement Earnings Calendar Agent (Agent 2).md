---
type: Page
title: 'Story 2.3: Implement Earnings Calendar Agent (Agent 2)'
description: null
icon: null
createdAt: '2025-08-03T00:09:47.090Z'
creationDate: 2025-08-02 19:09
modificationDate: 2025-08-02 19:13
tags: []
coverImage: null
---

## **File Created:** `docs/stories/2.3.story.md`

# Story 2.3: Implement Earnings Calendar Agent (Agent 2)

## Status: Draft

## Story

- As Agent 2, I want to pull the weekly tech earnings calendar, so that the system is aware of potential market-moving events.

## Acceptance Criteria (ACs)

1. A Python service for Agent 2 is created.

2. It pulls upcoming earnings dates for Nasdaq-100 constituents from a financial data API.

3. It publishes a structured list of events to the `earnings-events` Pub/Sub topic.

## Dev Technical Guidance

- Use a financial data provider API that offers an earnings calendar endpoint. The output should be a simple list of `{date, ticker, time}` objects.

---
