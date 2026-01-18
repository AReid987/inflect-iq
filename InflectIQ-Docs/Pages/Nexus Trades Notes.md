---
type: Page
title: Nexus Trades Notes
description: null
icon: null
createdAt: '2025-08-14T03:20:21.066Z'
creationDate: 2025-08-13 22:20
modificationDate: 2025-08-13 22:22
tags: []
coverImage: null
---

Got it — you want a strategy for /NQ (Nasdaq‑100 futures). I need one quick choice so I build the right rules. Pick one of the options below (or tell me your own), and optionally adjust the defaults I show:

1. Trend‑following breakout (recommended for futures)

- Description: buy on a confirmed breakout above a recent high and ride the trend with a trailing stop.

- Defaults: Entry = close > MaximumPrice(/NQ, 20); Exit = Price crosses below SimpleMovingAverage(/NQ, 10) OR trailing stop at 2 * AverageTrueRange(/NQ, 14). Rebalance/check every trading day. Risk sizing: 2% of buying power per trade. Initial value default = $10,000.

1. SMA crossover momentum

- Description: classic momentum: go long when short SMA crosses above long SMA, exit on opposite cross.

- Defaults: Buy when SimpleMovingAverage(/NQ, 50) > SimpleMovingAverage(/NQ, 200) AND SimpleMovingAverage(/NQ, 50, -1) <= SimpleMovingAverage(/NQ, 200, -1). Sell when SimpleMovingAverage(/NQ, 50) < SimpleMovingAverage(/NQ, 200). Check daily. Position = 5% of buying power per signal (or full allocation if you prefer).

1. Mean‑reversion (RSI + Bollinger)

- Description: buy dips when RSI shows oversold and price touches lower volatility band; sell when mean reversion completes.

- Defaults: Buy when RelativeStrengthIndex(/NQ, 14) < 30 AND Price(/NQ) < BollingerBand(/NQ, 20, 2). Sell when RelativeStrengthIndex(/NQ, 14) > 60 OR Price(/NQ) > SimpleMovingAverage(/NQ, 20). Check daily. Position sizing: 1–2% risk per trade.

1. Intraday volatility breakout (ATR‑based, short‑term)

- Description: enter intraday breakout using prior session range and ATR; tight stops and fixed targets.

- Defaults: Enter long when Price > PreviousSessionHigh + 0.5 *AverageTrueRange(/NQ, 14); Stop = entry - 1.0* ATR(14); Target = entry + 2.0 * ATR(14). Intraday only (specify hours). Size by fixed $ risk per trade (e.g., $200).

Tell me:

- Which option (1–4) you want (or describe a custom idea),

- Any parameter changes (SMA windows, ATR multipliers, RSI thresholds, check frequency),

- Position sizing: $ per trade or % of buying power, and max position %,

- Whether to use default initial value $10,000 or a different amount,

- If you want me to produce the final portfolio JSON now.

Pick a choice and I’ll generate the full Description and the JSON portfolio with strategy text.

---

### Simple Version

Got it — you want a trading strategy for /NQ (Nasdaq‑100 futures). I need one quick choice so I can build the rules. Pick one option below (or give your own) and optionally change the defaults I show.

#### Trend‑following breakout (recommended for futures)

- What it does: Buy when price breaks above a recent high and stay in the trade while the trend continues, using a trailing stop to protect gains.

- Default rules: Enter when today’s close is higher than the highest price over the last 20 days. Exit when price falls below the 10‑day simple moving average or when a trailing stop at 2 × the 14‑day Average True Range (ATR) is hit. Check/rebalance daily. Risk per trade: 2% of buying power. Default starting account: 10,000 dollars.

####  SMA crossover momentum

- What it does: Classic momentum system — go long when a short moving average crosses above a long moving average, exit when it crosses back.

- Default rules: Buy when the 50‑day simple moving average crosses above the 200‑day SMA (i.e., 50 > 200 today and 50 ≤ 200 yesterday). Sell when the 50‑day SMA falls below the 200‑day SMA. Check once per day. Position size: 5% of buying power per signal (or full allocation if you prefer).

1. Mean‑reversion (RSI + Bollinger)

- What it does: Buy dips when the market looks oversold and price touches the lower volatility band; sell when it reverts back to normal.

- Default rules: Buy when 14‑period RSI < 30 AND price is below the lower Bollinger Band (20, 2). Sell when RSI > 60 OR price moves above the 20‑day SMA. Check daily. Position sizing: risk 1–2% per trade.

1. Intraday volatility breakout (ATR‑based, short‑term)

- What it does: Enter short‑term intraday breakouts using the prior session’s range and ATR; use tight stops and fixed profit targets.

- Default rules: Enter long when price exceeds yesterday’s high plus 0.5 × 14‑day ATR. Stop = entry − 1.0 × ATR(14). Target = entry + 2.0 × ATR(14). Intraday only (you must specify trading hours). Size by fixed dollar risk per trade (example: 200 dollars).

Tell me:

- Which option (1–4) you want, or describe a custom idea.

- Any parameter changes (SMA windows, ATR multipliers, RSI thresholds, how often to check).

- Position sizing: dollars per trade or % of buying power, and maximum position %.

- Whether to use the default initial account value of 10,000 dollars or a different amount.

- If you want me to produce the final portfolio JSON now.

Pick a choice and I’ll generate the full description and the JSON portfolio with the strategy text.

---

