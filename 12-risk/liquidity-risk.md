# Liquidity Risk

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Liquidity assumptions dominate many backtests. Ignoring them invents phantom exits.

---

## Simple View

**Liquidity risk** is the danger that you cannot transact at the marks your model assumes—spreads widen, depth vanishes, options wings become museums, assignment and hedges slip. A strategy can be “right” on mid prices and still ruinous at achievable fills.

Robber Baron research must treat liquidity as a first-class input to \(\Pi\), not a footnote.

> **IMPORTANT**
> Mid-mark P&amp;L is not research-grade for options without a cost model and stress on spreads.

---

## Practical View

### Channels

| Channel | Options / equity notes |
|---------|------------------------|
| Bid–ask | Especially wide OTM wings |
| Depth | Size vs displayed liquidity |
| Market impact | Walking the book |
| Funding / margin | Forced exits |
| Trading halts | Gaps in continuity |
| Early assignment | American short legs |

```mermaid
flowchart LR
  Idea[Strategy idea] --> Mid[Mid P&L]
  Mid --> Costs[Spreads / slip]
  Costs --> Real[Achievable Π]
  Real --> Risk[Risk metrics]
```

### Lab policy (PLANNED)

1. Default conservative half-spreads; stress wider.  
2. Penalize thin wings in multi-leg structures.  
3. Cap participation assumptions.  
4. Scenario: spreads ×2 simultaneous with spot shock.  
5. No fabricated capacity / AUM claims.

> **WARNING**
> Assuming you always exit iron condors at theoretical mid during a crash is a common fantasy fill.

> **RESEARCH NOTE**
> Liquidity is endogenous to stress—models that widen spreads when vol jumps are more honest than constant-spread worlds.

---

## Mathematical View

Simple cost overlay: executable price \(S^{\mathrm{exec}}=S^{\mathrm{mid}}\pm\tfrac12 s+\mathrm{impact}(q)\). Strategy P&amp;L uses executable prices. Temporary vs permanent impact models (Almgren–Chriss class) for larger notional research.

For options, spread \(s(K,\tau)\) often increases with moneyness distance and decreases with volume—estimate cautiously; don’t invent precise surfaces for docs.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Mid-only backtests | Optimistic |
| Constant spread in crises | Understated loss |
| Ignoring assignment | Broken “defined risk” |
| Size > depth | Fiction |
| Same liquidity all names | Universe bias |

---

## How Robber Baron Might Use This (PLANNED)

- Cost model module required for strategy evaluation badges.  
- Liquidity stress column beside ES.  
- Cross-link [../14-backtesting/liquidity.md](../14-backtesting/liquidity.md) and [../14-backtesting/slippage.md](../14-backtesting/slippage.md).  
- Treat capacity as RESEARCH unknown unless measured.

Liquidity honesty ≠ profitability.

---

## Related

- [options-risk.md](12-risk/options-risk)  
- [stress-testing.md](12-risk/stress-testing)  
- [../14-backtesting/transaction-costs.md](../14-backtesting/transaction-costs.md)  
- [../14-backtesting/liquidity.md](../14-backtesting/liquidity.md)  
- [risk-overview.md](12-risk/risk-overview)  
