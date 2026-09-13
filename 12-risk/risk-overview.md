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
| Quantile loss | [var.md](12-risk/var) |
| Tail average | [expected-shortfall.md](12-risk/expected-shortfall), [cvar.md](12-risk/cvar) |
| Path pain | [drawdown.md](12-risk/drawdown) |
| Extremes | [tail-risk.md](12-risk/tail-risk) |
| What-ifs | [scenario-analysis.md](12-risk/scenario-analysis), [stress-testing.md](12-risk/stress-testing) |
| Knobs | [sensitivity-analysis.md](12-risk/sensitivity-analysis) |
| Wrong model | [model-risk.md](12-risk/model-risk) |
| Exits | [liquidity-risk.md](12-risk/liquidity-risk) |
| Nonlinear books | [options-risk.md](12-risk/options-risk) |
| Aggregation | [portfolio-risk.md](12-risk/portfolio-risk) |
| Co-movement | [beta.md](12-risk/beta), [factor-risk.md](12-risk/factor-risk) |
| Sizing lore | [kelly.md](12-risk/kelly) |
| Compressed scores | [performance-ratios.md](12-risk/performance-ratios) |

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

A research risk pipeline picks a loss law \(\mathcal{L}(L)\) induced by \(\Pi\) under \(\hat F\), then applies functionals \(\Phi_j(\mathcal{L})\). Multi-criteria evaluation yields a vector of scores; scalarization into \(\Phi\) is a **policy choice** documented in [../10-strategies/objective-functions.md](../10-strategies/objective-functions.md)—not a law of nature.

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

- [expected-shortfall.md](12-risk/expected-shortfall)  
- [tail-risk.md](12-risk/tail-risk)  
- [model-risk.md](12-risk/model-risk)  
- [../11-monte-carlo/monte-carlo-overview.md](../11-monte-carlo/monte-carlo-overview.md)  
- [../11-monte-carlo/ml-monte-carlo.md](../11-monte-carlo/ml-monte-carlo.md)  
- [../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md)  
