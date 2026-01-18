---
type: Page
title: 'Story 3.2: Implement Order-Flow Analyzer (Agent 4)'
description: null
icon: null
createdAt: '2025-08-03T00:10:11.489Z'
creationDate: 2025-08-02 19:10
modificationDate: 2025-08-02 19:13
tags: []
coverImage: null
---

## **File Created:** `docs/stories/3.2.story.md`

# Story 3.2: Implement Order-Flow Analyzer (Agent 4)

## Status: Draft

## Story

- As Agent 4, I want to analyze high-frequency order-flow data, so that the system has a short-term intraday edge.

## Acceptance Criteria (ACs)

1. A Python service for Agent 4 is created.

2. It connects to a Market-By-Order (MBO) data feed.

3. It calculates the net aggressive buy vs. sell imbalance per a short time interval.

4. It publishes the imbalance value to the `order-flow-imbalance` Pub/Sub topic.

## Dev Technical Guidance

- This is a performance-sensitive component. For the MVP, a Python implementation is acceptable. Access to a live or historical MBO feed is required for development.

---
