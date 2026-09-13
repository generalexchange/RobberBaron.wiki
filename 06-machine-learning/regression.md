# Regression (Machine Learning)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**. Complements classical [`../04-statistics/regression.md`](../04-statistics/regression.md).
>
> Brand: **Robber Baron**. Companions: [`lasso.md`](06-machine-learning/lasso), [`ridge.md`](06-machine-learning/ridge), [`gradient-boosting.md`](06-machine-learning/gradient-boosting), [`neural-networks.md`](06-machine-learning/neural-networks), [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md).

---

## What it is

**ML regression** predicts continuous targets: returns, residual returns, realized volatility, spreads, quantiles thereof. The hypothesis class may be linear, trees, kernels, or nets.

---

## Simple View

Guess a number (or a distribution over numbers). Squared error loves means; absolute error loves medians; pinball loves quantiles. Pick the loss that matches the decision use.

---

## Practical View

| Target | Typical losses |
|--------|----------------|
| Conditional mean return | MSE / Huber |
| Robust location | MAE / Huber |
| Quantile / VaR-like | Pinball |
| Full distribution | Log score / CRPS via generative or multi-quantile heads |

Baselines: historical mean, ARIMA, ridge. Evaluate walk-forward; report \(R^2_{\mathrm{OOS}}\) that may be negative.

---

## Mathematical View

\[
\hat f \in \arg\min_{f\in\mathcal{H}}\sum_i \ell(f(x_i),y_i)+\lambda\Omega(f)
\]

Quantile regression: \(\ell_\tau(u)=u(\tau-\mathbf{1}_{u<0})\).

---

## Strengths / weaknesses / finance / failure / features / training / validation / interpretation / cost

**Strengths:** Preserves magnitude information discarded by hard classification.  
**Weaknesses:** Tiny SNR; heteroskedasticity; need vol scaling sometimes.  
**Applications:** return/vol forecasts; residual targets.  
**Failure modes:** optimizing MSE then thresholding naively into trades.  
**Features:** scaled PIT features; optional vol normalization of \(y\).  
**Training:** early stopping on time validation.  
**Validation:** MAE/RMSE/CRPS vs baselines by era.  
**Interpretation:** partial dependence with caution under dependence.  
**Cost:** varies.  
**Robber Baron use case (PLANNED):** primary numeric forecast path alongside classifiers.  
**Implementation status:** **PLANNED**.

---

## Related pages

- [`classification.md`](06-machine-learning/classification)  
- [`elastic-net.md`](06-machine-learning/elastic-net)  
- [`../07-financial-machine-learning/probability-forecasting.md`](../07-financial-machine-learning/probability-forecasting.md)  

---

*Regress to a functional of the future—then score that functional.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching regression to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, regression is decoration. With them, regression becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce regression as a competing hypothesis class.
5. **Refuse** to discuss "signals" until walk-forward deltas exist.

> **IMPORTANT**
> Robber Baron onboarding should grade researchers on protocol adherence before model cleverness. Cleverness without protocol is how libraries fill with beautiful lies.

---

## Extended Practical Level — Research checklist

### Pre-fit gate

- [ ] Dataset version / Floppydisk snapshot id recorded
- [ ] Feature manifest hashed; PIT rules reviewed
- [ ] Label interval graph available (for purge/embargo)
- [ ] Primary metric + baselines pre-registered
- [ ] Search budget M (models × hypers × features) declared
- [ ] Random seeds fixed for archive reproducibility

### Fit gate

- [ ] Nested time validation for hyperparameters
- [ ] Scaling/imputation fit inside folds only
- [ ] Residuals / calibration inspected on validation folds
- [ ] Leakage unit smoke tests executed

### Post-fit gate

- [ ] Outer walk-forward scores vs baselines tabulated by era
- [ ] Regime-stratified metrics (high/low vol) reported
- [ ] Failure cases archived (dates where model collapsed)
- [ ] Claim type labeled: predictive vs causal vs descriptive
- [ ] Implementation status remains **PLANNED** until code exists—docs are not runtime

### Operational anti-patterns

| Anti-pattern | Replace with |
|--------------|--------------|
| Shuffle K-fold | Purged walk-forward |
| Tune on test | Nested outer holdout |
| Report best seed only | Seed distribution |
| Narrative without metrics | Injected quant artifacts |
| "Significant" after shopping | Multiplicity ledger |



---

## Extended Mathematical Level — Formal sketch

Let samples be time-indexed pairs (x_t, y_{t,h}) with dependence. A learner produces f_{θ,t} using only information legally in I_t after purge rules. Predictive evaluation uses a proper scoring rule S (or a registered point loss ℓ):

$$
\widehat{\mathrm{Skill}} = \frac{1}{|\mathcal{T}|}\sum_{t\in\mathcal{T}} \Big( S(P^{\mathrm{base}}_t, y_{t,h}) - S(P^{\mathrm{model}}_t, y_{t,h}) \Big)
$$

Positive skill means improvement versus baseline on the outer test times T. Dependence across t implies that naive standard errors on skill are optimistic—use block/HAC thinking for inference.

Capacity control enters either as explicit penalties or as early-stopping / posterior concentration. None of these repair leakage: if x_t is not F_t-measurable, skill is counterfeit.

### Connection to decision layers

Robber Baron separates:

1. **Forecast law** P_t from regression (or ensemble)
2. **Decision map** π(P_t, risk state) in strategy/risk services
3. **Evaluation** of both forecast skill and economic value under costs

ADR-008 intent: do not collapse (1) into a naked trade id.

---

## Failure anthology (expanded)

1. **Silent horizon mismatch** — model trained on h=1, deployed as if h=5.
2. **Vol regime mirage** — skill only in calm years; crash years omitted from summary tables.
3. **Feature store clock bug** — same-bar close used to predict same-bar return.
4. **Meta-label theater** — filters winners without counting skipped mass.
5. **Foundation-model exemption fallacy** — skipping ARIMA/GARCH gates because a paper looked strong on non-market data.
6. **LLM numeric freestyle** — language layer invents a Sharpe; quant archive does not contain it.

Each deserves an incident template in research context RAG.

---

## Robber Baron integration notes (PLANNED)

| Integration point | Role of this topic |
|-------------------|--------------------|
| Research methodology | Hypothesis class entry |
| Forecast evaluation service | Candidate emitter |
| Monte Carlo | Optional distributional input |
| RAG/CAG | Explanation assist only |
| General.exchange downstream | Never direct, unvalidated |

**Software status:** **PLANNED / RESEARCH**. No claim of implemented estimators, endpoints, or live metrics in this repository.

---

## Further reading compass (name/year only)

Consult primary literature appropriate to the method family; do not paste textbook proofs into this repo. Pair every external claim with an internal validation plan. Cont (2001) stylized facts remain a useful humility check for return modeling. Methodology discipline aligns with Robber Baron research-methodology docs.

---

*Protocol before prowess. Baselines before bravado. Planned code—present standards.*
