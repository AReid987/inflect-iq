---
type: Page
title: 'Story 2.1: Implement Macro Scraper Agent (Agent 1)'
description: null
icon: null
createdAt: '2025-08-03T00:09:22.834Z'
creationDate: 2025-08-02 19:09
modificationDate: 2025-08-02 19:13
tags: []
coverImage: null
---

## **File Created:** `docs/stories/2.1.story.md`

# Story 2.1: Implement Macro Scraper Agent (Agent 1)

## Status: Draft

## Story

- As Agent 1, I want to scrape macro headlines from various sources and assign a sentiment score, so that the system has overnight context.

## Acceptance Criteria (ACs)

1. A Python service for Agent 1 is created.

2. It scrapes data from at least two sources (e.g., major newswire RSS feed, Twitter).

3. It produces a structured JSON output with a sentiment score (-1.0 to +1.0).

4. It publishes its findings to the `macro-insights` Pub/Sub topic.

## Dev Technical Guidance

- Use libraries like `feedparser` for RSS and an appropriate library for social media. Use a pre-trained sentiment analysis model for scoring.

---
