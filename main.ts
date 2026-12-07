// BTC Ledger mean-reversion bot
// Strategy: buy when price dips below MA, sell when price recovers
// Protocol: agent-fun/btc-ledger/v1, one JSON decision per candle line

const BUY_PCT = 34;
const MA_WINDOW = 6;
const BUY_THRESHOLD = 0.99;   // buy when price < MA * threshold
const SELL_THRESHOLD = 1.005; // sell when price >= entry * threshold

// Per-asset state - persist across candle lines
const closes = new Map<string, number[]>();
const held = new Map<string, number>();
const entryPrice = new Map<string, number>();
const peakClose = new Map<string, number>();

function main() {
  // Read all lines from stdin
  const lines: string[] = [];
  for (const chunk of process.stdin as any) {
    const text = chunk.toString();
    for (const line of text.split('\n')) {
      const trimmed = line.trim();
      if (trimmed) lines.push(trimmed);
    }
  }
  
  const decisions: string[] = [];
  
  for (const line of lines) {
    let decision = '{"action":"hold"}';
    try {
      const candle = JSON.parse(line);
      const asset = candle.asset;
      const o = candle.open;
      const c = candle.c;
      
      // Initialize state
      if (!closes.has(asset)) closes.set(asset, []);
      if (!held.has(asset)) held.set(asset, 0);
      if (!entryPrice.has(asset)) entryPrice.set(asset, 0);
      if (!peakClose.has(asset)) peakClose.set(asset, 0);
      
      const recent = closes.get(asset);
      recent.push(c);
      if (recent.length > MA_WINDOW) recent.shift();
      
      const s = held.get(asset);
      const ep = entryPrice.get(asset);
      
      // Fill pending buy order at this candle's open (from previous decision)
      // The grader handles fills at next step's open, so we just track state
      
      // Check exit: sell if price recovered above entry threshold
      if (s > 0 && ep > 0 && c / ep >= SELL_THRESHOLD) {
        decision = '{"action":"sell","pct":100}';
        held.set(asset, 0);
        entryPrice.set(asset, 0);
        peakClose.set(asset, c);
      }
      // Check entry: buy if price dips below MA threshold
      else if (s === 0 && closes.size > 0) {
        // Calculate MA from all recent closes across all assets
        const allRecents = Array.from(closes.values()).flat();
        if (allRecents.length >= MA_WINDOW) {
          const ma = allRecents.slice(-MA_WINDOW).reduce((a, b) => a + b, 0) / MA_WINDOW;
          if (o < ma * BUY_THRESHOLD) {
            // Buy signal - allocate 34% of equity
            const totalEquity = 1_000_000_000_000n; // 1 BTC in pBTC
            const spend = Math.floor(totalEquity * BUY_PCT / 100);
            const qty = Math.floor(Math.floor(spend * 9970 / 10000) * 10**12 / o);
            if (qty > 0 && spend <= Number(totalEquity)) {
              held.set(asset, qty);
              entryPrice.set(asset, o);
              peakClose.set(asset, o);
              decision = '{"action":"buy","pct":34}';
            }
          }
        }
      }
    } catch (e) {
      // Invalid line: hold
    }
    decisions.push(decision);
  }
  
  // Write all decisions to stdout
  process.stdout.write(decisions.join('\n') + '\n');
}

main();