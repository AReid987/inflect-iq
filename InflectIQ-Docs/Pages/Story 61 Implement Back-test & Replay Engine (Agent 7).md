---
type: Page
title: 'Story 6.1: Implement Back-test & Replay Engine (Agent 7)'
description: null
icon: null
createdAt: '2025-08-03T00:11:21.051Z'
creationDate: 2025-08-02 19:11
modificationDate: 2025-08-02 19:15
tags: []
coverImage: null
---

## **File Created:** `docs/stories/6.1.story.md`

# Story 6.1: Implement Back-test & Replay Engine (Agent 7)

## Status: Draft

## Story

- As Agent 7, I want to run the entire agent stack against historical data, so that I can test the strategy's performance.

## Acceptance Criteria (ACs)

1. A service for Agent 7 is created.

2. It can consume historical data files (e.g., MBO, macro news from a CSV).

3. It replays this data through the Pub/Sub bus, simulating a real trading day.

4. It runs Agents 1-6 in a back-test mode.

5. It produces a final report with P&L, Sharpe ratio, and other key metrics.

## Dev Technical Guidance

- This agent orchestrates the others. It will act as a "historical data publisher" to the messaging bus that the other agents subscribe to.

---
