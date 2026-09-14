# Conformal Prediction

> **Status:** RESEARCH / CONCEPTUAL  
> **Implementation status:** **PLANNED**  
> **Brand:** Robber Baron  
> **Cross-links:** [`../15-model-validation/calibration.md`](15-model-validation/calibration), [`../07-financial-machine-learning/calibration.md`](07-financial-machine-learning/calibration), [`../04-statistics/confidence-intervals.md`](04-statistics/confidence-intervals), [`../15-model-validation/uncertainty.md`](15-model-validation/uncertainty)

---

## Executive Summary

**Conformal prediction** wraps any predictive model with a **distribution-free** procedure that outputs **prediction sets** (or intervals) with a **finite-sample coverage guarantee** under **exchangeability** of calibration and test points. Unlike classical confidence intervals that assume a parametric likelihood, conformal methods **pay for generality** with **wider sets** and **sensitivity to distribution shift**.

For Robber Baron, conformal prediction is a **candidate uncertainty layer** on forecasts—not a substitute for walk-forward validation, economic frictions, or multiplicity control in strategy search.

> **CONCEPTUAL**  
> Coverage guarantees hold under stated assumptions. Financial time series are typically **not exchangeable**. Treat guarantees as **conditional on calibration design**, not as market truth.

---

## Why It Matters

Probabilistic forecasts in finance fail in two public ways:

1. **Overconfidence** — intervals too narrow after regime change.
2. **False calibration** — reliability diagrams tuned on the same sample used for claims.

Conformal prediction offers a disciplined split:

- **Training** — fit the base model (any algorithm).
- **Calibration** — compute nonconformity scores on held-out exchangeable data.
- **Inference** — construct sets with nominal \(1-\alpha\) coverage **if exchangeability holds**.

This aligns with Robber Baron’s **forecast-not-oracle** doctrine ([`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)).

---

## Simple View

Given a new input \(x_{n+1}\), conformal prediction returns a **set** \(\mathcal{C}(x_{n+1})\) of plausible outcomes—not only a point forecast. The set is **large** when the model is uncertain and **small** when historical residuals were tight—**without** assuming Gaussian errors.

> **IMPORTANT**  
> A wide conformal set is honest uncertainty, not a trading signal to fade.

---

## Core Algorithm (Split Conformal)

### Nonconformity score

For regression, a common score is absolute residual magnitude:

$$
s_i = |y_i - \hat{f}(x_i)|
$$

For classification, \(s_i\) might be \(1 - \hat{p}(y_i \mid x_i)\).

### Calibration quantile

On a calibration set of size \(m\), let \(s_{(1)} \le \cdots \le s_{(m)}\) be order statistics. Choose

$$
\hat{q} = s_{(\lceil (m+1)(1-\alpha) \rceil)}
$$

### Prediction set at test time

$$
\mathcal{C}(x_{n+1}) = \left\{ y : |y - \hat{f}(x_{n+1})| \le \hat{q} \right\}
$$

Under **exchangeability** of calibration and test points:

$$
\mathbb{P}\left(Y_{n+1} \in \mathcal{C}(X_{n+1})\right) \ge 1 - \alpha
$$

This is a **finite-sample** statement—no asymptotic normality required.

---

## Full Conformal vs. Split Conformal

| Variant | Idea | Cost | Coverage |
|---------|------|------|----------|
| **Split conformal** | Hold out calibration fold | Low compute | Valid if calibration/test exchangeable |
| **Full conformal** | Retrain leaving each point out | Very high | Stronger symmetry assumptions in theory |
| **Jackknife+** | Approximate leave-one-out | Medium | Practical compromise |

Robber Baron will likely default to **split conformal inside purged walk-forward blocks** (**PLANNED**) rather than full conformal on large neural nets.

---

## Conformal vs. Calibration

| Dimension | Calibration | Conformal prediction |
|-----------|-------------|---------------------|
| **Goal** | Probabilities match frequencies | Sets cover outcomes at rate \(1-\alpha\) |
| **Output** | Adjusted \(\hat{p}(y\mid x)\) | Set \(\mathcal{C}(x)\) |
| **Assumptions** | Often parametric or isotonic | Exchangeability |
| **Finance fit** | Regime breaks reliability | Regime breaks exchangeability |
| **Typical failure** | Overfit reliability on test | Sets explode or undercover |

They are **complementary**:

- **Calibration** — "When we say 70%, does it happen ~70%?"
- **Conformal** — "What outcome range is compatible with past errors at this confidence?"

See [`../15-model-validation/calibration.md`](15-model-validation/calibration).

> **WARNING**  
> Applying isotonic calibration **on the test fold** and calling it conformal is **double dipping**. Protocol separation is mandatory.

---

## Financial Non-Stationarity Caveats

Exchangeability implies permuting calibration and test labels should not matter—a **strong** condition for ordered financial data.

| Violation | Effect on conformal sets |
|-----------|--------------------------|
| **Regime shift** | Under-coverage (sets too narrow) |
| **Vol clustering** | Scores correlate; effective \(m\) smaller |
| **Overlapping labels** | Dependence across \(s_i\); nominal \(\alpha\) wrong |
| **Leakage in features** | Artificially narrow sets (false confidence) |
| **Microstructure noise** | Scores dominated by bid-ask bounce |

### Mitigations (PLANNED research protocol)

1. **Purged calibration** — remove training samples whose labels overlap test ([`../07-financial-machine-learning/purged-cv.md`](07-financial-machine-learning/purged-cv)).
2. **Embargo gaps** — no calibration points immediately after test events ([`../07-financial-machine-learning/embargo.md`](07-financial-machine-learning/embargo)).
3. **Rolling recalibration** — refresh \(\hat{q}\) each walk-forward block.
4. **Conditional conformal (CQR)** — quantile regression base with conformal adjustment ([`../06-machine-learning/regression.md`](regression)).
5. **Report empirical coverage** — always compare nominal vs. realized coverage OOS.

> **RESEARCH NOTE**  
> Under drift, report: "Nominal 90% conformal; realized coverage 74% on block 2020–2022" — that honesty is the product.

---

## Conformalized Quantile Regression (CQR)

For return or volatility targets, train lower/upper quantile models \(\hat{q}_{\alpha/2}, \hat{q}_{1-\alpha/2}\). Define score:

$$
s_i = \max\left(\hat{q}_{\alpha/2}(x_i) - y_i,\; y_i - \hat{q}_{1-\alpha/2}(x_i)\right)
$$

Conformal adjustment widens the band by \(\hat{q}\) from calibration scores. Often **better width** than absolute-residual split conformal on heavy-tailed finance data—still **not magic**.

---

## Classification & Sets

For multi-class direction models, conformal returns **sets of labels**. Example: \(\mathcal{C}(x) = \{\text{up}, \text{flat}\}\) means "down" is rejected at level \(\alpha\).

**Robber Baron interpretation (PLANNED):** strategy gates may **abstain** when set size > 1, aligning with meta-labeling abstention concepts in financial ML literature—cite conceptually; do not treat as implemented.

---

## Failure Modes

| Failure | Description | Detection |
|---------|-------------|-----------|
| **Exchangeability fantasy** | Applying theorem to autocorrelated returns | Block-wise coverage plots |
| **Calibration contamination** | Test labels leaked into calibration scores | Audit PIT filters |
| **Score hacking** | Cherry-picking score function to shrink sets | Pre-register score definition |
| **Conditional miscoverage** | Global coverage OK but tails fail | Conditional coverage by vol regime |
| **Computational overkill** | Full conformal on GPU clusters for 5bp edge | Cost-benefit gate |
| **Replacing validation** | Conformal passes → skip walk-forward | Forbidden by research integrity policy |

---

## Robber Baron Integration (PLANNED)

```mermaid
flowchart LR
  TRAIN[Train base forecaster] --> CAL[Calibration fold purged]
  CAL --> SCORE[Nonconformity scores]
  SCORE --> Q[Quantile q hat]
  Q --> SET[Prediction sets on test]
  SET --> ARCH[Research archive]
  SET --> STRAT[Strategy abstention gate optional]
```

| Component | Role |
|-----------|------|
| **Forecast API** | Attach `conformal_set` alongside point/quantile forecasts |
| **Validation tier** | Coverage diagnostics required for probabilistic model promotion |
| **Monte Carlo** | Sample **within** conformal sets for stress paths—not only point forecasts |
| **General.exchange** | UI may show "model abstained" when sets are wide (**EXTERNAL**) |

**Implementation status:** **PLANNED**. No conformal module exists in-repo.

---

## When *Not* to Use Conformal (Here)

- Ultra-high-frequency labels dominated by microstructure noise (sets meaningless economically).
- Tiny calibration samples (\(m < 100\)) with heavy tails—quantile noise dominates.
- When the research question is **causal** (conformal is purely predictive).
- As a **license to skip** multiplicity correction in strategy tournaments ([`../14-backtesting/backtest-overfitting-overview.md`](14-backtesting/backtest-overfitting-overview)).

---

## Related Pages

- [`../15-model-validation/uncertainty.md`](15-model-validation/uncertainty)  
- [`../07-financial-machine-learning/model-drift.md`](07-financial-machine-learning/model-drift)  
- [`../04-statistics/confidence-intervals.md`](04-statistics/confidence-intervals)  
- [`../07-financial-machine-learning/walk-forward-validation.md`](07-financial-machine-learning/walk-forward-validation)  
- [`regression.md`](regression) — base models for CQR  

---

## References

- Vovk, V., Gammerman, A., & Shafer, G. (2005). *Algorithmic Learning in a Random World*. Springer.
- Papadopoulos, H., et al. (2002). Inductive confidence machines for regression. *ECML*.
- Romano, Y., Patterson, E., & Candès, E. (2019). Conformalized quantile regression. *NeurIPS*.
- Angelopoulos, A., & Bates, S. (2021). A gentle introduction to conformal prediction and distribution-free uncertainty quantification. *arXiv* (survey).
- Barber, R. F., et al. (2023). Conformal prediction beyond exchangeability. *Annals of Statistics* (drift extensions—research frontier).

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Coverage claims | Must report realized OOS coverage |
| Fake Sharpe / P&amp;L from conformal width | Forbidden |

---

*Conformal prediction sells honest sets—exchangeability is the receipt you must be able to show.*
