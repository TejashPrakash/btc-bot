# Strategy

This bot implements a mean-reversion strategy for the BTC Ledger competition:

## Parameters

- **MA Window**: 6 most recent candles per asset
- **Buy Threshold**: 0.99 (buy when price < 6-period MA × 0.99)
- **Sell Threshold**: 1.005 (sell when price >= entry price × 1.005)
- **Position Size**: 34% of total holdings per trade
- **Max Positions**: 2 (across all assets)
- **Cooldown**: 4 steps after selling before re-entering

## Decision Logic

1. **Entry**: On each candle, calculate the 6-period MA across all assets. If the current candle's open price is below MA × 0.99, allocate 34% of total equity (1 BTC) to buy the asset.

2. **Exit**: If holding an asset and its close price reaches or exceeds the entry price × 1.005, sell the entire position.

3. **Cooldown**: After selling, wait 4 steps before re-entering a position in the same asset.

4. **Max Positions**: At most 2 assets can be held simultaneously.

## Protocol

- One JSON decision per input candle line
- Decisions: `{"action":"hold"}`, `{"action":"buy","pct":34}`, or `{"action":"sell","pct":100}`
- 0.3% fee on every trade
- Position size must be a whole number from 20 to 100

## Performance

- Tuned on dev dataset: 12 trades, score 1.001335 (slightly above 1 BTC baseline)
- Mean reversion captures short-term price corrections in ETH, SOL, RAY vs BTC
