# Backtest Overfitting — Unified Overview

> **Status:** RESEARCH / CONCEPTUAL  
> **Implementation status:** **PLANNED**  
> **Brand:** Robber Baron  
> **Section:** §49 methods encyclopedia tie-in  
> **Cross-links:** [`data-snooping.md`](data-snooping), [`overfitting.md`](overfitting), [`../15-model-validation/research-integrity.md`](15-model-validation/research-integrity)

---

## Executive Summary

**Backtest overfitting** is the systematic gap between **in-sample historical performance** and **out-of-sample deployable performance** caused by **search**, **flexibility**, and **protocol violations**—not merely by "having parameters." Robber Baron treats overfitting control as a **bundle of methods**, not a single test.

This page unifies the **§49 toolkit**:

| Method | Document |
|--------|----------|
| White Reality Check | [`whites-reality-check.md`](whites-reality-check) |
| Hansen SPA | [`hansen-spa-test.md`](hansen-spa-test) |
| Probability of Backtest Overfitting | [`probability-of-backtest-overfitting.md`](probability-of-backtest-overfitting) |
| Deflated Sharpe Ratio | [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio) |

Supporting discipline: walk-forward, holdout vaults, trial ledgers, economic validation.

> **CONCEPTUAL**  
> No method here **proves** alpha. They **raise the cost of lying to yourself** about search.

---

## The Core Failure Chain

```mermaid
flowchart TD
  SEARCH[Model / strategy search] --> IS[In-sample winner]
  IS --> STORY[Narrative + equity curve]
  STORY --> DEPLOY[Deployment fantasy]
  SEARCH --> SNOOP[Data snooping]
  SNOOP --> IS
  IS --> OOS[Out-of-sample reality]
  OOS --> LOSS[Underperformance / rank reversal]
```

**Backtest overfitting** sits at the junction of **SEARCH → IS winner → false generalization**.

---

## Definitions

| Term | Meaning |
|------|---------|
| **Backtest** | Historical simulation under explicit protocol ([`backtesting-overview.md`](backtesting-overview)) |
| **Overfitting** | Performance attributable to noise fitting, not structure ([`overfitting.md`](overfitting)) |
| **Data snooping** | Repeated use of same data for selection ([`data-snooping.md`](data-snooping)) |
| **Multiplicity** | Many hypotheses / models tested ([`../07-financial-machine-learning/multiple-testing.md`](07-financial-machine-learning/multiple-testing)) |
| **OOS** | Evaluation on eras not used for selection ([`out-of-sample.md`](out-of-sample)) |

---

## Method Comparison Matrix

| Method | Primary question | Output | Depends on honest \(M\) | Time-series aware |
|--------|------------------|--------|-------------------------|-------------------|
| **Walk-forward** | Rolling OOS performance? | Curves, blocks | Partially | Yes (if purged) |
| **Holdout vault** | Sealed era survival? | Pass/fail | Yes | Yes |
| **White RC** | Max stat vs. luck? | p-value | **Yes** | Block bootstrap |
| **Hansen SPA** | Best vs. benchmark? | p-value | **Yes** | Block bootstrap |
| **PBO** | IS winner rank reversal? | Probability | **Yes** | Split design |
| **Deflated Sharpe** | SR haircut for trials? | Adjusted SR | **Yes** | Moments / \(T\) |
| **Bonferroni / FDR** | Family-wise error? | Adjusted α | **Yes** | Varies |

**No single column replaces the others.**

---

## Recommended Layered Protocol (PLANNED)

Robber Baron research integrity (**PLANNED**) stacks defenses:

### Layer 0 — Protocol hygiene

- PIT data from Floppydisk ([`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data))  
- No lookahead ([`lookahead-bias.md`](lookahead-bias))  
- Declared costs ([`transaction-costs.md`](transaction-costs), [`execution-model.md`](execution-model))  
- Trial ledger starts **before** first backtest  

### Layer 1 — Structural OOS

- Walk-forward with purge/embargo ([`walk-forward.md`](walk-forward), [`../07-financial-machine-learning/purged-cv.md`](07-financial-machine-learning/purged-cv))  
- Holdout vault for final promotion ([`out-of-sample.md`](out-of-sample))  

### Layer 2 — Multiplicity analytics

- **Deflated Sharpe** — fast screen on reported winner  
- **PBO** — rank stability under combinatorial splits  
- **White RC / Hansen SPA** — inferential tests on evaluation fold  

### Layer 3 — Economic & operational validation

- Capacity, liquidity ([`liquidity.md`](liquidity))  
- Regime stress ([`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing))  
- Model health monitoring ([`../15-model-validation/model-health.md`](15-model-validation/model-health))  

### Layer 4 — Product boundary

- General.exchange may refuse surfacing (**EXTERNAL**) — [`../01-architecture/general-exchange-integration.md`](01-architecture/general-exchange-integration)  

---

## When to Apply Which Tool

| Situation | First tool | Second tool |
|-----------|------------|-------------|
| Many variants, need quick screen | Deflated Sharpe | PBO |
| Forecast tournament vs. benchmark | Hansen SPA | White RC |
| Large neural hyperparameter soup | Trial ledger + holdout | SPA on evaluation only |
| Small \(M\), long \(T\), clean protocol | Walk-forward OOS | Deflated Sharpe sanity check |
| Strategy correlation clusters | Cluster-aware \(M_{\text{eff}}\) | Bootstrap with block |

---

## Common Anti-Patterns (Forbidden)

1. **Winner-only statistics** — reporting only IS max Sharpe.  
2. **Post-hoc benchmark** — choosing cash vs. SPY after seeing results.  
3. **SPA on tuning set** — circular inference.  
4. **Ignoring hidden trials** — invalidates all §49 methods.  
5. **Pass any one test → QED** — violates [`../00-overview/philosophy.md`](00-overview/philosophy).  
6. **LLM-generated significance** — narratives must bind to archived numbers ([`../26-policies/documentation-quality-control.md`](26-policies/documentation-quality-control)).  

---

## Relationship to Model Validation

| Backtesting §49 | Model validation §15 |
|-----------------|----------------------|
| Strategy / rule search | Forecast calibration |
| Sharpe / P&amp;L functionals | Log loss, Brier, PIT |
| PBO, DSR | Conformal coverage ([`../06-machine-learning/conformal-prediction.md`](06-machine-learning/conformal-prediction)) |
| Shared | Research integrity, trial logs |

Forecast models can feed strategies; **overfitting gates apply at both layers**.

---

## Failure Modes Encyclopedia (Selected)

| Mode | Detection | Mitigation |
|------|-----------|------------|
| **Invisible \(M\)** | Ledger audit | Mandatory logging |
| **IS/OOS leakage** | Purge tests | Embargo + nested CV |
| **Cost-free alpha** | Gross vs. net SR | Execution model |
| **Regime cherry-pick** | Era stability | Multi-era walk-forward |
| **Survivorship** | Universe diff | PIT universe ([`survivorship-bias.md`](survivorship-bias)) |
| **Test shopping** | Method changelog | Pre-register §49 battery |

Full catalog: [`failure-modes.md`](failure-modes), [`what-can-go-wrong.md`](what-can-go-wrong).

---

## Robber Baron Integration (PLANNED)

```mermaid
flowchart LR
  subgraph IntegrityBundle["Integrity bundle PLANNED"]
    DSR[Deflated Sharpe]
    PBO[PBO]
    SPA[Hansen SPA]
    WRC[White RC optional]
  end
  LEDGER[Trial ledger] --> IntegrityBundle
  WF[Walk-forward OOS] --> IntegrityBundle
  IntegrityBundle --> ARCH[Immutable research archive]
  ARCH --> TIER[Verification tier]
  TIER --> GE[General.exchange EXTERNAL]
```

**Implementation status:** **PLANNED** — documentation only today.

---

## Operator Checklist

Before calling a backtest "validated":

- [ ] Trial count \(M\) logged and includes failed attempts  
- [ ] Data vintage pinned ([`../02-floppydisk/data-versioning.md`](02-floppydisk/data-versioning))  
- [ ] Walk-forward OOS with purge/embargo  
- [ ] Holdout vault untouched until final gate  
- [ ] Deflated Sharpe computed on declared winner  
- [ ] PBO or rank-stability diagnostic  
- [ ] White RC or Hansen SPA on **evaluation** fold  
- [ ] Net-of-cost performance  
- [ ] Economic validation tier completed  
- [ ] No IMPLEMENTED claims without code ([`../26-policies/documentation-quality-control.md`](26-policies/documentation-quality-control))  

---

## Related Pages

- [`backtesting-overview.md`](backtesting-overview)  
- [`data-snooping.md`](data-snooping)  
- [`selection-bias.md`](selection-bias)  
- [`../15-model-validation/verification.md`](15-model-validation/verification)  
- [`../16-research/research-workflow.md`](16-research/research-workflow)  
- [`../20-case-studies/the-perfect-backtest.md`](20-case-studies/the-perfect-backtest)  

---

## References

- White, H. (2000). Reality Check — [`whites-reality-check.md`](whites-reality-check).
- Hansen, P. R. (2005). SPA — [`hansen-spa-test.md`](hansen-spa-test).
- Bailey, D. H., & López de Prado, M. (2014). Deflated Sharpe — [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio).
- López de Prado, M. (2018). *Advances in Financial Machine Learning*. Wiley.
- Harvey, C. R., Liu, Y., & Zhu, H. (2016). Multiplicity in factor research.

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| §49 bundle | Conceptual unity page |

---

*Overfitting is not one mistake—it is a menu of temptations. §49 is the menu of antidotes.*
