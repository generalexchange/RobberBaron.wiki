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
| [risk-overview.md](risk-overview) | Risk philosophy in Robber Baron |
| [var.md](var) | Value-at-Risk |
| [cvar.md](cvar) | Conditional VaR |
| [expected-shortfall.md](expected-shortfall) | Expected shortfall |
| [stress-testing.md](stress-testing) | Stress tests |
| [scenario-analysis.md](scenario-analysis) | Named scenarios |
| [sensitivity-analysis.md](sensitivity-analysis) | Local sensitivities |
| [drawdown.md](drawdown) | Drawdown paths |
| [tail-risk.md](tail-risk) | Tail focus |
| [factor-risk.md](factor-risk) | Factor lenses |
| [beta.md](beta) | Beta methods (PLANNED) |
| [portfolio-risk.md](portfolio-risk) | Portfolio aggregation |
| [options-risk.md](options-risk) | Options-specific risk |
| [liquidity-risk.md](liquidity-risk) | Liquidity |
| [model-risk.md](model-risk) | Model risk |
| [performance-ratios.md](performance-ratios) | Sharpe/Sortino/Calmar weaknesses |
| [kelly.md](kelly) | Kelly + estimation error danger |

---

## Related

- [../11-monte-carlo/](11-monte-carlo/)  
- [../10-strategies/objective-functions.md](10-strategies/objective-functions)  
- [../13-portfolio/](13-portfolio/)  

---

*Robber Baron risk — measure the cloud; don’t worship a single number.*
