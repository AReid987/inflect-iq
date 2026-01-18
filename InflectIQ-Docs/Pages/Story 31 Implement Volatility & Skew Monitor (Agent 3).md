---
type: Page
title: 'Story 3.1: Implement Volatility & Skew Monitor (Agent 3)'
description: null
icon: null
createdAt: '2025-08-03T00:09:57.743Z'
creationDate: 2025-08-02 19:09
modificationDate: 2025-08-02 19:13
tags: []
coverImage: null
---

## **File Created:** `docs/stories/3.1.story.md`

# Story 3.1: Implement Volatility & Skew Monitor (Agent 3)

## Status: Draft

## Story

- As Agent 3, I want to monitor VIX and options skew, so that the system has a signal for market fear or complacency.

## Acceptance Criteria (ACs)

1. A Python service for Agent 3 is created.

2. It connects to an options data feed to get live VIX and /NQ options chain data.

3. It calculates a skew index.

4. It publishes the VIX and skew values to the `volatility-signals` Pub/Sub topic.

## Dev Technical Guidance

- Access to a live options data feed is required. The specific calculation for the skew index should be a simple, well-defined formula for this MVP.

---
