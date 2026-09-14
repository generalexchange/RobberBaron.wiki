# White's Reality Check

> **Status:** RESEARCH / CONCEPTUAL  
> **Implementation status:** **PLANNED**  
> **Brand:** Robber Baron  
> **Cross-links:** [`data-snooping.md`](data-snooping), [`hansen-spa-test.md`](hansen-spa-test), [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio), [`backtest-overfitting-overview.md`](backtest-overfitting-overview), [`../07-financial-machine-learning/multiple-testing.md`](07-financial-machine-learning/multiple-testing)

---

## Executive Summary

**White (2000) Reality Check** addresses **data snooping**: when many models or strategies are evaluated on the same historical sample, the **best in-sample performer** is biased upward. White's bootstrap procedure tests whether the **maximum observed performance** is statistically distinguishable from what **pure luck** could produce under a **null that all models have zero predictive ability**.

For Robber Baron, the Reality Check is a **research integrity gate**—not a green light for deployment. It quantifies skepticism after **model search**, complementing walk-forward protocols and holdout vaults.

> **CONCEPTUAL**  
> Passing White's Reality Check does **not** prove future profitability. It reduces one specific snooping narrative—it does not remove costs, regime risk, or undisclosed trials.

---

## The Problem White Solves

Researchers try \(M\) strategies \(\{g_1, \ldots, g_M\}\) on sample \(\{1,\ldots,T\}\). Each yields a performance statistic \(\hat{\theta}_j\) (e.g., mean excess return, Sharpe, negative MSE).

Let \(\hat{\theta}_{(M)} = \max_j \hat{\theta}_j\).

Under independent sampling and true null \(\theta_j = 0\) for all \(j\), \(\hat{\theta}_{(M)}\) still looks impressive when \(M\) is large.

**Data snooping** is selecting the winner without adjusting for \(M\) and **shared data dependence**.

See: [`data-snooping.md`](data-snooping), [`selection-bias.md`](selection-bias).

---

## Test Statistic (Conceptual)

Let \(f_j(Z_t, \hat{\beta}_j)\) be a **loss differential** or **performance score** for model \(j\) at time \(t\), centered under the null. Define:

$$
\bar{f}_j = \frac{1}{T}\sum_{t=1}^{T} f_j(Z_t)
$$

White's Reality Check focuses on:

$$
\hat{V}_M = \max_{1 \le j \le M} \sqrt{T}\,\bar{f}_j
$$

(or closely related max statistics depending on formulation).

**Alternative hypothesis:** at least one model has genuine predictive content beyond the benchmark.

---

## Bootstrap Procedure (Sketch)

1. **Estimate** each model on the sample; compute \(\bar{f}_j\).
2. **Recenter** residuals under the null (all models useless vs. benchmark).
3. **Bootstrap** the max statistic many times (block bootstrap if time series dependent).
4. **p-value** = fraction of bootstrap max statistics ≥ observed \(\hat{V}_M\).

If p-value is small, reject the global null that **all** models are worthless—**weak evidence** that *something* in the menu beat noise, not that the argmax is the true champion.

> **WARNING**  
> Dependence across \(f_j\) (overlapping features, similar signals) inflates false confidence if ignored. Use **block bootstrap** with block length tied to overlap horizon.

---

## Assumptions & Limitations

| Assumption | Finance reality |
|------------|-----------------|
| Stationary bootstrap world | Regime breaks |
| Correct null recentering | Model estimation error |
| Known set of \(M\) models | Hidden trials not logged |
| Performance functional well-defined | Sharpe with tiny \(\hat{\sigma}\) unstable |

### Known limitations

1. **Low power** when many models are noise but one is genuinely weak.
2. **Hidden search** — if researchers tried 10,000 variants but report 50, the test is invalid.
3. **Sharpe as statistic** — non-normality of returns; consider studentized variants or mean return with HAC SE.
4. **Does not replace OOS** — in-sample bootstrap on the same sample that **selected** hyperparameters still risks contamination unless nested.

---

## Comparison to Related Methods

| Method | Question | Reference |
|--------|----------|-----------|
| **White Reality Check** | Is max performance beyond luck? | White (2000) |
| **Hansen SPA** | Is **best** model better, accounting for inferior models? | Hansen (2005) — [`hansen-spa-test.md`](hansen-spa-test) |
| **Deflated Sharpe** | Haircut Sharpe for \(M\) trials & non-normality | Bailey & López de Prado — [`deflated-sharpe-ratio.md`](deflated-sharpe-ratio) |
| **PBO** | Probability best IS model fails OOS | Bailey et al. — [`probability-of-backtest-overfitting.md`](probability-of-backtest-overfitting) |
| **Bonferroni** | Conservative per-trial alpha | Classical multiple testing |

White is the **bootstrap max-stat** family ancestor for financial snooping tests.

---

## Practical Protocol (PLANNED)

When Robber Baron archives a **strategy tournament**:

1. **Pre-register** the candidate set \(M\) and benchmark (e.g., buy-and-hold, zero signal).
2. **Freeze** data vintage and protocol ([`../02-floppydisk/data-versioning.md`](02-floppydisk/data-versioning)).
3. **Compute** per-model score series \(f_{j,t}\) on **evaluation fold only** (not selection fold).
4. **Run** block bootstrap Reality Check with documented block length.
5. **Archive** p-value, \(M\), block length, seed, and **all** models—not only the winner.
6. **Pair** with OOS walk-forward and economic cost model.

> **IMPORTANT**  
> Running Reality Check **only on the winner** after selection is methodologically void.

---

## Failure Modes

| Failure | Consequence |
|---------|-------------|
| Unlogged trials | Test pretends \(M\) is small |
| In-sample selection + in-sample test | Circular evidence |
| i.i.d. bootstrap on daily returns with overlap | Anti-conservative p-values |
| Sharpe without minimum track record | Inflated max statistic |
| Treating pass as "deploy" | Product/policy violation |
| Ignoring transaction costs | "Significant" paper alpha |

---

## Robber Baron Integration (PLANNED)

| Layer | Intent |
|-------|--------|
| **Research archive** | Store full model menu + Reality Check artifacts |
| **Verification tier** | High-tier promotion may require snooping-adjusted inference |
| **Trial ledger** | Mandatory count of attempted models ([`../15-model-validation/research-integrity.md`](15-model-validation/research-integrity)) |
| **Reporting** | Narratives may **not** omit failed siblings in the same search |

**Implementation status:** **PLANNED**. No bootstrap engine exists in this repository.

---

## Worked Shape (Illustrative — No Empirical Claims)

Suppose \(M=200\) linear signals on the same 10-year daily panel. Max in-sample Sharpe = 1.4. Reality Check p-value = 0.38. **Interpretation:** max performance is **plausible under global null**—do not promote without new OOS protocol and reduced \(M\).

No numbers here are from Robber Baron runs; the example shows **interpretive grammar** only.

---

## Related Pages

- [`backtest-overfitting-overview.md`](backtest-overfitting-overview) — unified §49 map  
- [`overfitting.md`](overfitting)  
- [`out-of-sample.md`](out-of-sample)  
- [`../15-model-validation/statistical-significance.md`](15-model-validation/statistical-significance)  
- [`../22-open-source/backtesting-frameworks.md`](22-open-source/backtesting-frameworks)  

---

## References

- White, H. (2000). A Reality Check for Data Snooping. *Econometrica*, 68(5), 1097–1126.
- Hansen, P. R. (2005). A Test for Superior Predictive Ability. *Journal of Business & Economic Statistics* — see [`hansen-spa-test.md`](hansen-spa-test).
- Romano, J. P., & Wolf, M. (2005). Stepwise multiple testing as formalized data snooping. *Econometrica*.
- Harvey, C. R., Liu, Y., & Zhu, H. (2016). ... and the cross-section of expected returns. *Review of Financial Studies* (multiplicity in factor mining).

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Passing Reality Check | Not sufficient for live capital claims |

---

*The Reality Check asks whether your best story is still plausible when the library of stories is honest.*
