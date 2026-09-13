# Risk Documentation Index

**Section:** `docs/12-risk/`  
**Product:** Robber Baron  
**Audience:** Researchers designing risk analytics on simulated strategy ensembles.

> **Status:** RESEARCH / PLANNED. No risk engine code exists yet.  
> **Brand:** Robber Baron  
> **Disclaimer:** Risk metrics are research diagnostics. Verification ≠ profitability. No fabricated Sharpe/P&amp;L tables.

---

## Purpose

Risk converts path clouds into **decision-relevant summaries**: tails, drawdowns, sensitivities, concentrations. Robber Baron plans to compute risk on **Monte Carlo outputs** and scenario sets—not as a substitute for validation.

---

## Document Map

| Document | Role |
|----------|------|
| [risk-overview.md](12-risk/risk-overview) | Risk philosophy in Robber Baron |
| [var.md](12-risk/var) | Value-at-Risk |
| [cvar.md](12-risk/cvar) | Conditional VaR |
| [expected-shortfall.md](12-risk/expected-shortfall) | Expected shortfall |
| [stress-testing.md](12-risk/stress-testing) | Stress tests |
| [scenario-analysis.md](12-risk/scenario-analysis) | Named scenarios |
| [sensitivity-analysis.md](12-risk/sensitivity-analysis) | Local sensitivities |
| [drawdown.md](12-risk/drawdown) | Drawdown paths |
| [tail-risk.md](12-risk/tail-risk) | Tail focus |
| [factor-risk.md](12-risk/factor-risk) | Factor lenses |
| [beta.md](12-risk/beta) | Beta methods (PLANNED) |
| [portfolio-risk.md](12-risk/portfolio-risk) | Portfolio aggregation |
| [options-risk.md](12-risk/options-risk) | Options-specific risk |
| [liquidity-risk.md](12-risk/liquidity-risk) | Liquidity |
| [model-risk.md](12-risk/model-risk) | Model risk |
| [performance-ratios.md](12-risk/performance-ratios) | Sharpe/Sortino/Calmar weaknesses |
| [kelly.md](12-risk/kelly) | Kelly + estimation error danger |

---

## Related

- [../11-monte-carlo/](../11-monte-carlo/)  
- [../10-strategies/objective-functions.md](../10-strategies/objective-functions.md)  
- [../13-portfolio/](../13-portfolio/)  

---

*Robber Baron risk — measure the cloud; don’t worship a single number.*
