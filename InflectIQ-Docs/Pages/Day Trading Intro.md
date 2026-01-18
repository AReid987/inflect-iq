---
type: Page
title: Day Trading Intro
description: null
icon: null
createdAt: '2025-08-14T00:28:22.020Z'
creationDate: 2025-08-13 19:28
modificationDate: 2025-08-16 02:28
tags: []
coverImage: null
---

### Intro

At its core, day trading isn't just about buying low and selling high; 

it's a discipline that involves **strategy**, **risk management**, and **market analysis**. 

Think of it like building a complex application: you wouldn't start coding without a solid architecture, right?

Core 

1. **The fundamentals of day trading:** What it is and how it differs from other types of investing.

2. **Core terminology and concepts:** Understanding the language of the market (e.g., liquidity, spreads, leverage).

3. **The two main analysis methods:** An introduction to technical vs. fundamental analysis.

---

### What is Day Trading?

At its simplest, **day trading** is the practice of buying and selling a financial instrument (like a stock) within a single trading day. A day trader's goal is to profit from small price movements. The key rule is that no positions are held overnight. This distinguishes it from other styles:

- **Swing Trading:** Holding positions for several days or weeks to profit from larger price swings.

- **Investing:** Holding positions for months, years, or even decades, betting on the long-term growth of the asset.

From a systems-building perspective, this "no overnight positions" rule is a critical constraint. It means your autonomous agent must open and close all trades within the span of a few hours.

---

### Volatility

A day trader needs a "big mover." The technical term for this is **volatility** (📈). 

A stock that is highly volatile has large price swings, creating more opportunities to profit within a single day.

A second, equally important point: 

prediction. 

To make a trade, you need to get in and out of the stock easily and at a fair price. 

This brings us to another key characteristic: 

**liquidity** (💧).

- **Liquidity** refers to how easily a stock can be bought or sold without causing a major change in its price. 

- A stock with high trading volume (many buyers and sellers) is considered very liquid.

For an automated system, these two concepts are critical. Our agent would need to find stocks that are both volatile enough to be profitable and liquid enough to ensure trades can be executed instantly and efficiently.

---

The goal is to build a system, so we need to think like a system. 

- What are the inputs and actions?

The cost of a trade is determined by the 

- **bid-ask spread**. 

The actions you can take are 

- **order types**. 

You can amplify your trading power using 

- **leverage**

---

### The Bid-Ask Spread

Every stock you can trade has two prices at any given moment:

### **The Bid Price (BID 📥):** 

- The highest price that buyers in the market are currently willing to pay for the stock.

### **The Ask Price (ASK 📤):** 

- The lowest price that sellers are currently willing to accept for the stock.

The **spread** is the tiny difference between these two prices.

### `Ask Price - Bid Price = Spread`

Think of it as the market's built-in transaction cost. 

- To buy a stock, you have to pay the higher `ask` price. 

- To sell it, you have to accept the lower `bid` price. 

This spread is one of the main ways brokers and market makers earn money.

Here's why this matters for your system: 

- a stock with high liquidity will have a very small, or "tight," spread (maybe just a penny). 

- An illiquid stock will have a "wide" spread, making it more expensive to trade.

---

Let's try a quick scenario. Our trading agent identifies a stock to buy. 

The prices are:

- **Bid:** $10.00

- **Ask:** $10.05

If Our agent buys the stock and then has to sell it immediately for some reason, how much money does it lose per share just because of the spread?

---

It loses **$0.05 per share**, or `($10.05 - $10.00)`.

This spread is the first hurdle Our trade needs to overcome. 

- The stock's price has to move in your favor by more than the spread just for you to break even. 

- For your trading agent, this is a critical variable. 

- It must calculate this cost before ever entering a trade.

---

### Order Types

So, we understand the price. Now, how do we act on it? 

- This is done through **order types**. 

- They are the commands you send to your broker.

From a coding perspective, 

- these are the primary functions your agent will call to interact with the market. 

The two most essential ones -> 

- **Market Order** vs. a **Limit Order**?



