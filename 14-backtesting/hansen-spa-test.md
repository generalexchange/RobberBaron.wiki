# Hansen Superior Predictive Ability (SPA) Test

> **Status:** RESEARCH / CONCEPTUAL  
> **Implementation status:** **PLANNED**  
> **Brand:** Robber Baron  
> **Cross-links:** [`whites-reality-check.md`](whites-reality-check), [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio), [`backtest-overfitting-overview.md`](backtest-overfitting-overview), [`../07-financial-machine-learning/multiple-testing.md`](07-financial-machine-learning/multiple-testing)

---

## Executive Summary

The **Hansen (2005) Superior Predictive Ability (SPA) test** refines bootstrap-based **data snooping** inference for the case where researchers compare many forecasting models or trading rules against a **benchmark**, and wish to know whether the **best candidate** truly **dominates**—not merely whether *some* candidate beat noise.

Relative to **White's Reality Check** ([`whites-reality-check.md`](whites-reality-check)), Hansen SPA **reduces power loss** from clearly inferior models by **down-weighting** negative performance differentials in the bootstrap world. It remains a **necessary skeptic**, not a **sufficient approval** for capital deployment.

> **CONCEPTUAL**  
> SPA adjusts inference for **model search** under shared data. It does not adjust for **hidden search**, **lookahead**, or **cost-free backtests**.

---

## Problem Statement

Given models \(j = 1,\ldots,M\), let \(L_{j,t}\) be a **loss** for model \(j\) at time \(t\) (e.g., squared forecast error, negative return). Benchmark loss \(L_{0,t}\) defines **loss differential**:

$$
d_{j,t} = L_{j,t} - L_{0,t}
$$

Sample mean differential:

$$
\bar{d}_j = \frac{1}{T}\sum_{t=1}^{T} d_{j,t}
$$

**Goal:** test whether **any** model beats the benchmark, while accounting for **max over \(j\)** under dependence.

---

## Test Statistics

### Consistent (standard) SPA statistic

Hansen focuses on:

$$
T_{M} = \max_{1 \le j \le M} \frac{\sqrt{T}\,\bar{d}_j}{\hat{\omega}_j}
$$

where \(\hat{\omega}_j\) is a **HAC-robust** scale estimate for model \(j\)'s differential series (Newey–West style).

Under the null that **all** models are **no better** than benchmark (possibly some worse), bootstrap the **studentized** max.

### Alternative formulations

- **Upper bound variant** — conservative when many models are worse than benchmark.
- **Stepwise SPA** — sequential elimination procedures in later literature (Romano–Wolf family).

Robber Baron documentation treats **Hansen (2005) SPA** as the canonical reference implementation target (**PLANNED**).

---

## Bootstrap Mechanics (Conceptual)

1. Compute \(\bar{d}_j\) and studentized components for all \(j\).
2. **Recenter** bootstrap draws under null where **positive superiority** is absent.
3. For each bootstrap replicate \(b\), compute \(T_M^{(b)} = \max_j \text{studentized mean}^{(b)}_j\).
4. **p-value** = proportion of \(T_M^{(b)} \ge T_M^{\text{obs}}\).

Use **block bootstrap** when \(\{d_{j,t}\}\) are serially dependent (overlapping forecasts, slow-decaying strategies).

> **WARNING**  
> Block length should relate to **forecast horizon** and **strategy holding period**, not an arbitrary 5-day default.

---

## SPA vs. White Reality Check

| Aspect | White (2000) | Hansen SPA (2005) |
|--------|--------------|-------------------|
| Null emphasis | All models useless | None better than benchmark |
| Inferior models | Enter max equally | Partially clipped / reweighted |
| Power | Can be low if many bad models | Often higher when noise models abound |
| Statistic | Max of scaled means | Studentized max of loss diffs |
| Typical use | Large model menus | Forecast comparison tournaments |

Both require **honest \(M\)** and **nested selection/evaluation** discipline.

---

## Loss Functions for Trading Applications

| Loss proxy | Interpretation | Caveat |
|------------|----------------|--------|
| Negative mean return | Profit vs. benchmark | Ignores risk |
| Negative Sharpe | Risk-adjusted | Estimation noise in \(\hat{\sigma}\) |
| MSE of return forecast | Forecasting contest | Not identical to P&amp;L |
| Negative Sortino | Downside focus | Threshold arbitrary |
| Economic loss with costs | Closer to deployment | Needs execution model |

Robber Baron (**PLANNED**) will prefer **loss series computed with declared frictions** on **evaluation folds only** ([`execution-model.md`](execution-model), [`transaction-costs.md`](transaction-costs)).

---

## Assumptions

1. **Stationary** loss differentials (or appropriate blocking).
2. **Benchmark** is **fixed** and not cherry-picked post hoc.
3. **Model set** is **pre-registered**.
4. Asymptotics or bootstrap validity with \(T \to \infty\) and \(M\) fixed or growing slowly.

Violations in finance are routine—report **diagnostics**, not only p-values.

---

## Failure Modes

| Failure | Symptom | Mitigation |
|---------|---------|------------|
| **Benchmark mining** | SPA passes after trying 20 benchmarks | Freeze benchmark ex ante |
| **Hidden overfitting** | Models tuned on SPA evaluation sample | Nested CV / walk-forward |
| **Dependent models** | Effective \(M\) smaller but reported \(M\) large | Cluster models; report clusters |
| **Unstable Sharpe denominators** | Wild studentized stats | Minimum variance floors; use mean return + HAC |
| **SPA worship** | p=0.04 → live trading | Economic validation tier still required |

---

## Relationship to Deflated Sharpe & PBO

| Tool | Mechanism | Complementarity |
|------|-----------|-----------------|
| **SPA** | Bootstrap inference on loss differentials | Frequentist hypothesis test |
| **Deflated Sharpe** | Analytical haircut on Sharpe for trials | Quick screening metric |
| **PBO** | Combinatorial split on rank reversal | IS/OOS rank stability |

Use **multiple lenses**—see [`backtest-overfitting-overview.md`](backtest-overfitting-overview).

---

## Robber Baron Integration (PLANNED)

```mermaid
flowchart TB
  MENU[Pre-registered model menu M] --> WF[Walk-forward evaluation fold]
  WF --> DIFF[Loss differential series d_jt]
  DIFF --> SPA[Hansen SPA bootstrap]
  SPA --> ARCH[Archive p-value + all models]
  ARCH --> TIER[Verification tier gate]
```

| Requirement | Detail |
|-------------|--------|
| **Trial ledger** | Log every candidate considered |
| **Benchmark policy** | Document benchmark choice in research protocol |
| **Block bootstrap config** | Block length tied to horizon; seed recorded |
| **Narrative firewall** | LLM summaries may not claim "SPA proved alpha" |

**Implementation status:** **PLANNED**.

---

## Practical Reading Guide

### Simple

If you tried 500 signals and the best beat cash by a lot, SPA asks: **is that max still extreme after accounting for trying 500?**

### Practical

Run SPA on **evaluation data** never used for hyperparameter tuning. Pair with **OOS holdout** untouched until final gate.

### Mathematical

Treat SPA as a **max statistic** over a **high-dimensional vector** of mean loss differentials with **HAC covariance** estimated per coordinate and **bootstrap** world that respects time dependence.

---

## Related Pages

- [`whites-reality-check.md`](whites-reality-check)  
- [`probability-of-backtest-overfitting.md`](probability-of-backtest-overfitting)  
- [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio)  
- [`data-snooping.md`](data-snooping)  
- [`walk-forward.md`](walk-forward)  
- [`../15-model-validation/economic-validation.md`](15-model-validation/economic-validation)  

---

## References

- Hansen, P. R. (2005). A Test for Superior Predictive Ability. *Journal of Business & Economic Statistics*, 23(4), 365–378.
- White, H. (2000). A Reality Check for Data Snooping. *Econometrica* — [`whites-reality-check.md`](whites-reality-check).
- Hansen, P. R., & Lunde, A. (2011). The model confidence set. *Econometrica* (related model-set inference).
- Romano, J. P., & Wolf, M. (2005). Stepwise multiple testing as formalized data snooping. *Econometrica*.
- Bailey, D. H., & López de Prado, M. (2014). The deflated Sharpe ratio. *Journal of Portfolio Management* — [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio).

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| SPA pass | Necessary skepticism, not deployment approval |

---

*SPA asks whether the champion survives a fair tournament—not whether the tournament was the only one you ever ran.*
