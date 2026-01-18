---
type: Page
title: Notes
description: null
icon: null
createdAt: '2025-08-10T06:52:30.675Z'
creationDate: 2025-08-10 01:52
modificationDate: 2025-08-11 20:24
tags: []
coverImage: null
---

/NQ contract is a **leveraged “stock” that tracks the Nasdaq-100 index** (Apple, Nvidia, Microsoft, etc.).

1. **On Sunday night or Monday morning he “votes” on where that index will be by Thursday/Friday.**

2. **He either wins or loses money** depending on how far the index actually moves.

Below is the plain-English version m plus the data each agent in the system needs to ingest.

---

1. Product itself

- /NQ = a **futures contract** on the Nasdaq-100 index.

- One contract is worth **20 x the index value**

    - Indext at 20000 --> contract notional == 400 000

    - Tick Size: price moves in 0.25 point steps;

    - each step = 5. 

    - Margin: put down 30k to control $400k exposure (leverage = 13x)

1. Weekly cycle => "verticals”

2. Pick a **direction (long or short)** on Sunday night / Monday morning.

3. Target horizon = **close of business Thursday or Friday**.

4. Closes the trade before the weekly options expire or before the Friday settlement.

5. Profit/loss is the difference between the entry price and the exit price multiplied by $20 × number of contracts.

6. Overnight macro headlines

    - /NQ trades almost 24 h; 

        - big news (Fed speeches, inflation numbers, China tech bans, etc.) arrives while U.S. cash market is closed

    - **Agent task**: 

        - scrape major newswires, central-bank calendars, FX moves, bond yields 

            - → assign **sentiment score** that can flip the long/short bias before 09:30 ET.

7. Weekly tech earnings calendar

    - 60 % of /NQ weight is megacap tech.

    - **Agent task**: 

        - pull earnings dates & whisper numbers for every Nasdaq-100 constituent, 

            - estimate **overnight gap risk** for each ticker, then aggregate into an **index-level gap estimate**.

8. VIX and implied-vol skew

    - VIX = “fear gauge” derived from S&P-500 options, but it correlates 0.8+ with Nasdaq volatility.

    - Skew = how much extra traders pay for downside puts vs upside calls.

    - **Agent task**: 

        - download live VIX and /NQ option surface each minute → compute **skew index**; sudden spike in skew often precedes sell-offs.

9. Order-flow data (CME’s MBO feed)• MBO = Market-By-Order; you see every single order placed/cancelled in the book.• **Agent task**: micro-structure agent counts **aggressive buy vs sell pressure**, **iceberg detection**, **spoofing patterns** → outputs **short-term edge probability**.

---

---

VIX — the CBOE Volatility Index — is a market measure of expected near-term volatility for the S&P 500, derived from S&P 500 option prices. Key points:

- What it measures:

    - Implied volatility (expected annualized volatility) over the next 30 days implied by a wide range of S&P 500 (SPX) option prices.

    - Higher VIX = market expects bigger swings (more “fear”); lower VIX = calmer expectations.

- How it’s interpreted:

    - Often called the “fear gauge.” Spikes occur during market stress; it tends to mean-revert (spikes up quickly, drifts down gradually).

    - A value of, say, 20 means the market is pricing ~20% annualized volatility over the next 30 days (rough approximation).

- How it’s calculated (high level):

    - A model-free formula blends prices of many out-of-the-money SPX calls and puts across strikes to estimate expected variance; then converted to annualized volatility.

- Tradability and products:

    - You cannot buy the VIX index directly. Tradable instruments include VIX futures and VIX options, and ETPs/ETFs that track VIX futures (e.g., VXX, UVXY) — these track futures curves and can decay over time.

    - VIX-linked instruments behave differently than spot VIX; they can suffer from roll cost and contango.

- Practical notes for options/strategies:

    - Rising VIX usually means option premiums increase (beneficial for option sellers if managed) and vice versa.

    - Volatility spikes can quickly change probabilities used in strategies (e.g., vertical spreads, straight option buys).

---

Current VIX (approx): 15–16 (varies intraday) — check live quote for exact value: CBOE/market pages (example: TradingView, YCharts) [TradingView](https://www.tradingview.com/symbols/CBOE-VIX/) [YCharts](https://ycharts.com/indicators/vix_volatility_index).

Quick refresher — spot VIX vs VIX futures

- Spot VIX (the index) is a 30-day, model-free measure of implied volatility derived from SPX option prices; it’s not tradable directly. [CBOE](https://www.cboe.com/tradable_products/vix/)

- VIX futures are exchange-traded contracts on expected future levels of the VIX. They have expirations and a forward curve (near-term vs longer-term expectations). Futures may trade above (contango) or below (backwardation) spot VIX. [CBOE term structure](https://www.cboe.com/tradable_products/vix/term_structure/)

- VIX ETPs/ETFs (e.g., VXX, UVXY) track VIX futures, not spot VIX. Because they roll futures, they can lose value over time in contango.

How volatility moves affect option prices

- Rising VIX → option premium increases (beneficial if you're net long volatility or selling premium can become more costly to hedge).

- Falling VIX → premiums decrease (good for net sellers; hurts long option positions).

- Vol spikes are fast; reversion is slower. Position sizing and exit rules are critical.

Practical implications for your three strategies (from clipboard)

Strategy 1: Vertical option around 230–330 (defined-risk spread)

- Impact: Vertical spreads have limited risk/reward and profit from directional move +/− volatility change depending on net debit/credit.

    - If you buy a debit vertical: rising VIX before expiration increases premium and helps; falling VIX hurts.

    - If you sell a credit vertical: falling VIX helps (premiums decay), rising VIX hurts.

- Management tips:

    - Monitor implied vol vs realized vol; if VIX spikes unexpectedly, cut or hedge (buy puts or VIX futures) to limit losses.

    - Use position size so max loss is acceptable; your stated ~57–58% win rate is plausible for defined-risk trades, but tail spikes can wipe gains.

Strategy 2: “40 ticks up then 40 ticks down” (very short-term scalping / mean-reversion)

- Impact: Short intraday moves are driven by realized volatility and order flow more than VIX. VIX level matters less for intraday tick behavior, but elevated baseline vol increases chance of quick large moves (more false breakouts).

- Management tips:

    - Use strict stops and small size. In higher VIX regimes expect more frequent whipsaws — widen stops or reduce size.

    - Don’t rely on options with wide spreads; prefer instruments with tight liquidity.

Strategy 3: Straight option buys (long calls/puts) — highest risk/reward

- Impact: Long options are long volatility — they benefit from rising implied vol (VIX up) and big realized moves. They lose from time decay (theta) and falling implied vol.

- Management tips:

    - Buy options with enough time (longer-dated) to weather theta if you expect a multi-day move; shorter-dated options are cheaper but decay fast.

    - Consider buying on volatility dips if you expect realized vol to pick up (i.e., buy when VIX is low and expected to rise).

    - Use defined exits (profit target and max loss) because many long-option trades expire worthless.

Concrete actions you can take right now

- Check current spot VIX and nearby VIX futures curve before placing trades: spot vs front-month futures tells you if premium/decay risk is high. [CBOE term structure](https://www.cboe.com/tradable_products/vix/term_structure/)

- If you’re net long options, favor trades when implied vol is low relative to historical/realized vol; if net short, be cautious when VIX is depressed (spikes more likely).

- Size positions so that an unexpected VIX spike (e.g., +50% VIX) won’t blow up your account — use stress tests: simulate option P/L for +/−20–50% VIX moves.

Want me to:

- fetch the exact live VIX level and front-month futures curve now, or

- run a quick stress table showing how a +/- 30% VIX move affects one of your example option positions (provide strike, expiry, debit/credit)?

---

j 

