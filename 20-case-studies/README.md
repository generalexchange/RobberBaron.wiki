# Case Studies Index

**Section:** `docs/20-case-studies/`  
**Product:** Robber Baron  
**As of:** documentation pass 2026-09  
**Status:** RESEARCH / CONCEPTUAL narratives — pedagogical failure modes and method comparisons. **Not** live trading logs. **No** fabricated backtest Sharpe ratios presented as empirical results from this engine (the engine does not exist yet).

---

## How to read these studies

Robber Baron case studies use two spines depending on theme.

### Narrative spine (failure modes & discipline)

| Section | Meaning |
|---------|---------|
| **QUESTION** | What decision or claim is under scrutiny? |
| **DATA** | What inputs would be required (conceptually)? |
| **HYPOTHESIS** | What belief is being tested? |
| **METHOD** | How Robber Baron *would* approach it (PLANNED) |
| **FAILURE MODES** | How the study goes wrong in the wild |
| **EVIDENCE STANDARD** | What would count as support vs refutation |
| **CONCLUSION** | Takeaway for Robber Baron design |

### Institutional model spine (full pipeline)

Used by the `*-case-study.md` institutional model series. All numbers in those documents are **ILLUSTRATIVE / SYNTHETIC**.

| Section | Meaning |
|---------|---------|
| **QUESTION** | Research question |
| **DATA** | Conceptual datasets |
| **HYPOTHESIS** | Testable belief |
| **FEATURES** | Inputs and engineered signals |
| **MODEL** | Model class and equations |
| **BASELINE** | Simpler alternatives |
| **TRAINING** | Estimation protocol |
| **VALIDATION** | Honesty checks before backtest |
| **BACKTEST** | In-sample or protocol-bound simulation |
| **OOS** | Out-of-sample holdout behavior |
| **MONTE CARLO** | Scenario and uncertainty bands |
| **RISK** | Tail, model, and implementation risk |
| **SENSITIVITY** | Parameter and assumption stress |
| **RESULT** | Conceptual finding (not performance marketing) |
| **LIMITATIONS** | Known failure boundaries |
| **REPRODUCIBILITY** | What a `ResearchResult` must record |
| **CONCLUSION** | Design takeaway + doc links |

These are **research discipline documents**, not performance advertisements.

---

## Catalog — institutional model case studies (CONCEPTUAL)

| Study | Theme |
|-------|-------|
| [black-litterman-case-study.md](black-litterman-case-study) | Equilibrium + views portfolio fusion |
| [heston-calibration-case-study.md](heston-calibration-case-study) | SV surface fit vs physical forecasting |
| [merton-jump-earnings-case-study.md](merton-jump-earnings-case-study) | Jump risk around corporate events |
| [ou-pairs-cointegration-case-study.md](ou-pairs-cointegration-case-study) | Mean-reversion time scales & mining bias |
| [almgren-chriss-execution-case-study.md](almgren-chriss-execution-case-study) | Optimal execution vs VWAP baselines |
| [riskmetrics-ewma-var-case-study.md](riskmetrics-ewma-var-case-study) | EWMA VaR coverage & tail limits |
| [market-regime-clustering-case-study.md](market-regime-clustering-case-study) | Unsupervised regimes & label churn |
| [options-strategy-full-pipeline-case-study.md](options-strategy-full-pipeline-case-study) | End-to-end forecast → MC → validation |
| [rag-market-context-case-study.md](rag-market-context-case-study) | Grounded retrieval vs trade oracle |
| [memecoin-extreme-volatility-case-study.md](memecoin-extreme-volatility-case-study) | Extreme vol honesty & model failure |

---

## Catalog — narrative case studies (RESEARCH)

| Study | Theme |
|-------|-------|
| [the-perfect-backtest.md](the-perfect-backtest) | Look-ahead, leakage, survivorship, fantasy fills |
| [ml-vs-simple-model.md](ml-vs-simple-model) | Complexity vs baselines |
| [iron-condor.md](iron-condor) | Short premium structure under uncertainty |
| [straddle.md](straddle) | Volatility views vs realized moves |
| [covered-call.md](covered-call) | Income overlay trade-offs |
| [cash-secured-put.md](cash-secured-put) | Obligation vs premium |
| [regime-change.md](regime-change) | Nonstationarity breaks naive fits |
| [historical-state-similarity.md](historical-state-similarity) | Analog retrieval ≠ destiny |
| [monte-carlo-vs-point-forecast.md](monte-carlo-vs-point-forecast) | Distributions vs single numbers |
| [options-pricing.md](options-pricing) | Model price vs market; assumptions |
| [volatility-forecasting.md](volatility-forecasting) | Vol forecasts as inputs, not oracles |
| [strategy-selection.md](strategy-selection) | Mapping forecasts to structures |
| [portfolio-risk.md](portfolio-risk) | Aggregation and concentration |
| [model-validation.md](model-validation) | Walk-forward, purge, honesty |
| [ml-strategy.md](ml-strategy) | ML signal → strategy without leap of faith |

---

## Publication

To mirror this section (and all of `docs/`) to the GitHub wiki, see [`../scripts/sync-github-wiki.md`](scripts/sync-github-wiki) and [`../scripts/publish-wiki.ps1`](scripts/publish-wiki.ps1).

---

## Related sections

- [`../14-backtesting/`](14-backtesting/)  
- [`../15-model-validation/`](15-model-validation/)  
- [`../07-financial-machine-learning/`](07-financial-machine-learning/)  
- [`../10-strategies/`](10-strategies/)  
- [`../13-portfolio/`](13-portfolio/)  
- [`../08-rag-cag/`](08-rag-cag/)  

---

*Narrative and institutional model case studies for Robber Baron research integrity.*
