---
type: Page
title: 'Story 5.1: Implement Execution Engine (Agent 6)'
description: null
icon: null
createdAt: '2025-08-03T00:10:38.339Z'
creationDate: 2025-08-02 19:10
modificationDate: 2025-08-02 19:14
tags: []
coverImage: null
---

## **File Created:** `docs/stories/5.1.story.md`

# Story 5.1: Implement Execution Engine (Agent 6)

## Status: Draft

## Story

- As Agent 6, I want to execute trades based on the decisions from Agent 5, so that the system can interact with the market.

## Acceptance Criteria (ACs)

1. A Python service for Agent 6 is created.

2. It subscribes to the `trading-decisions` topic.

3. Upon receiving a `LONG` or `SHORT` signal, it connects to the brokerage API and places the corresponding /NQ futures order.

4. It publishes the result of the execution (fill, reject) to an `execution-logs` topic.

## Dev Technical Guidance

- This agent requires the brokerage API keys. It must have robust error handling for failed orders, connection issues, etc. Start with a paper-trading account.

---
