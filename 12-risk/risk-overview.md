# Risk Overview

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Risk tools describe model worlds. They do not eliminate uncertainty or authorize trades.

---

## Simple View

Risk documentation in Robber Baron is the art of answering: **under this forecast and these assumptions, how bad can strategy outcomes get—and along which dimensions?** Risk is not a single dashboard tile. It is a portfolio of lenses: quantiles, tail averages, path drawdowns, factor shocks, liquidity, and model doubt.

The immersive posture: you walk into a room of clouds (Monte Carlo), fences (VaR), ravines (ES), scars (drawdown), and adversarial drills (stress). Leaving with one number is leaving early.

> **IMPORTANT**
> Robber Baron risk metrics evaluate research hypotheses. They are not brokerage limits, regulatory capital, or advice.

---

## Practical View

### Lens map

| Lens | Page |
|------|------|
| Quantile loss | [var.md](var) |
| Tail average | [expected-shortfall.md](expected-shortfall), [cvar.md](cvar) |
| Path pain | [drawdown.md](drawdown) |
| Extremes | [tail-risk.md](tail-risk) |
| What-ifs | [scenario-analysis.md](scenario-analysis), [stress-testing.md](stress-testing) |
| Knobs | [sensitivity-analysis.md](sensitivity-analysis) |
| Wrong model | [model-risk.md](model-risk) |
| Exits | [liquidity-risk.md](liquidity-risk) |
| Nonlinear books | [options-risk.md](options-risk) |
| Aggregation | [portfolio-risk.md](portfolio-risk) |
| Co-movement | [beta.md](beta), [factor-risk.md](factor-risk) |
| Sizing lore | [kelly.md](kelly) |
| Compressed scores | [performance-ratios.md](performance-ratios) |

```mermaid
flowchart TB
  F[Forecast F-hat] --> MC[Monte Carlo Π]
  MC --> Dist[Loss / wealth laws]
  Dist --> Metrics[VaR ES DD]
  Dist --> Stress[Stress / scenarios]
  Metrics --> Phi[Research score Φ]
  Stress --> Phi
```

### Lab constitution (PLANNED)

1. No strategy ranking on mean alone.  
2. ES + drawdown minimum pair.  
3. At least one stress pack.  
4. Liquidity overlay acknowledged.  
5. Model challenger when claims are strong.  
6. No fake Sharpe / accuracy / P&amp;L in docs.

> **WARNING**
> Risk theater—pretty heatmaps without definitions—fails the brand standard of honest research.

> **RESEARCH NOTE**
> ADR-007 positions Monte Carlo as the uncertainty engine feeding these lenses.

---

## Mathematical View

A research risk pipeline picks a loss law \(\mathcal{L}(L)\) induced by \(\Pi\) under \(\hat F\), then applies functionals \(\Phi_j(\mathcal{L})\). Multi-criteria evaluation yields a vector of scores; scalarization into \(\Phi\) is a **policy choice** documented in [../10-strategies/objective-functions.md](10-strategies/objective-functions)—not a law of nature.

Coherent risk measures satisfy axioms useful for aggregation; VaR may not. Path-dependent functionals (drawdown) live outside one-period coherent theory—still essential.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Single-metric culture | Blind spots |
| Measure confusion | Nonsense |
| Fantasy liquidity | Optimistic tails |
| Silent model risk | Precise wrongness |
| Ratio worship | Tail amnesia |
| Calling verification “alpha” | Category error |

---

## How Robber Baron Might Use This (PLANNED)

- Unified risk engine consuming MC outputs and scenario packs.  
- Standard report sections for every strategy evaluation.  
- Cross-links into backtesting failure modes and options Greeks.  
- Persistent reminder: **Verification ≠ profitability.**

Risk literacy ≠ profitability.

---

## Related

- **Institutional extensions:** [`../29-advanced-institutional/`](29-advanced-institutional/) — FRTB ES, XVA, reverse stress, Kupiec/Christoffersen, model governance  
- [expected-shortfall.md](expected-shortfall)  
- [tail-risk.md](tail-risk)  
- [model-risk.md](model-risk)  
- [../11-monte-carlo/monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
- [../11-monte-carlo/ml-monte-carlo.md](11-monte-carlo/ml-monte-carlo)  
- [../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine)  
