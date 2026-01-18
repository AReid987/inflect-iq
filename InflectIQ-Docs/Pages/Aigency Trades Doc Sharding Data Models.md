---
type: Page
title: 'Aigency Trades: Doc Sharding: Data Models'
description: null
icon: null
createdAt: '2025-08-02T20:14:24.620Z'
creationDate: 2025-08-02 15:14
modificationDate: 2025-08-02 15:17
tags: []
coverImage: null
---

### Data Models

#### `TradingAgent`

- **Description:** Represents a single trading agent instance.

- **Schema:** `id: string; name: string; status: 'running' | 'stopped' | 'error'; strategy_name: string; asset_class: string;`

#### `Trade`

- **Description:** Represents a single executed trade.

- **Schema:** `id: string; agent_id: string; symbol: string; quantity: number; price: number; side: 'buy' | 'sell'; timestamp: Date;`

