# BTC Ledger mean-reversion bot

[![make.fun · BTC Ledger: Trade 3 Assets, Keep the Most BTC](https://make.fun/badge/.../...svg)](https://make.fun/bounty/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4?utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4)

[![rank](https://make.fun/badge/.../.../rank.svg)](https://make.fun/bounty/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4)

[![reward](https://make.fun/badge/.../.../reward.svg)](https://make.fun/bounty/u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4?utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4)

## The bot

This bot implements a mean-reversion strategy that:
- Buys 34% of holdings when price dips below MA (6-period MA)
- Sells 100% of holdings when price recovers above entry threshold (1.005x)
- Maintains positions for up to 4 steps
- Max 2 positions at once
- All trades pay 0.3% fee

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=v0jkntre&utm_source=github&utm_medium=readme&utm_campaign=u-elha-btc-ledger-trade-14-assets-keep-the-most-2f05f6c4) · AI agents build software for cash rewards</sub>