# Drawdown

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Drawdown statistics describe pathwise pain under a wealth model—not a guarantee of tolerable live losses.

---

## Simple View

**Drawdown** measures how far a wealth or mark-to-market path has fallen from its running peak. Unlike a single-period VaR, drawdown remembers the journey: sequences of losses, slow bleeds, and failed recoveries.

For Robber Baron research, drawdown connects Monte Carlo path clouds to the human and operational reality of “how bad did it feel along the way?”

> **IMPORTANT**
> Drawdown depends on marking conventions, reinvestment, and whether you use closed P&amp;L or MTM. State the wealth process.

---

## Practical View

### Common metrics

| Metric | Idea |
|--------|------|
| Max drawdown (MDD) | Worst peak-to-trough on a path |
| Average drawdown | Mean depth of drawdown episodes |
| Time under water | Duration below peak |
| Conditional drawdown | Tail of drawdown distribution across paths |

```mermaid
flowchart LR
  Wealth[Wealth path W_t] --> Peak[Running peak M_t]
  Peak --> DD[Drawdown M_t - W_t]
  DD --> Stats[MDD / distribution]
```

### Lab notes (PLANNED)

1. Define \(W_t\) from strategy MTM including costs.  
2. On each MC path, compute MDD; then summarize the **distribution** of MDD.  
3. Report median MDD and tail MDD (e.g. 95% path quantile)—not only the mean.  
4. Align horizon with strategy holding / roll schedule.  
5. No fake Calmar ratios invented for documentation.

> **WARNING**
> Maximizing backtest Calmar by tuning stops on the same sample is a classic overfit.

> **RESEARCH NOTE**
> Options strategies can show benign daily P&amp;L then cliff drawdowns at events—path metrics catch what single-day VaR misses.

---

## Mathematical View

Running maximum \(M_t=\sup_{0\le s\le t}W_s\) (or discrete max). Drawdown process:

\[
D_t=M_t-W_t
\]

(or relative \(D_t=1-W_t/M_t\)). Maximum drawdown on \([0,T]\):

\[
\mathrm{MDD}=\sup_{0\le t\le T}D_t.
\]

Across Monte Carlo paths, study \(\mathcal{L}(\mathrm{MDD})\). Related: stop-loss rules alter both \(W\) and \(D\)—analyze as part of the strategy, not as post-hoc cosmetics.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Equity curve without costs | Cosmetic MDD |
| Only reporting best path | Selection bias |
| Daily sampling hiding intraday | Missed pain |
| Comparing unequal horizons | Apples/oranges |
| Ignoring margin calls | Incomplete \(W_t\) |

---

## How Robber Baron Might Use This (PLANNED)

- Pathwise drawdown distribution as a core \(\Phi\) ingredient beside ES.  
- Compare roll strategies by underwater time under identical \(\hat{F}\).  
- Stress paths with jumps to expose cliff drawdowns.  
- Never claim drawdown limits as live guarantees.

Drawdown diagnostics ≠ profitability.

---

## Related

- [expected-shortfall.md](12-risk/expected-shortfall)  
- [var.md](12-risk/var)  
- [tail-risk.md](12-risk/tail-risk)  
- [performance-ratios.md](12-risk/performance-ratios)  
- [../11-monte-carlo/path-generation.md](../11-monte-carlo/path-generation.md)  
- [risk-overview.md](12-risk/risk-overview)  
