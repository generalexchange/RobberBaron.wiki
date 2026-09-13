# Kalman Filter

> **Status:** RESEARCH / PLANNED filtering utilities for linear Gaussian state space. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`state-space-models.md`](05-time-series/state-space-models), [`stochastic-volatility.md`](05-time-series/stochastic-volatility), [`../04-statistics/bayesian-statistics.md`](../04-statistics/bayesian-statistics.md), [`regime-models.md`](05-time-series/regime-models).

---

## What it is

The **Kalman filter** (Kalman, 1960) recursively computes exact conditional means and covariances of a latent Gaussian state given a linear Gaussian observation model. It is optimal \(L^2\) filtering under those assumptions and a workhorse for time-varying parameter and signal-extraction problems.

---

## Simple View

You have a hidden state (true fair value, latent factor, time-varying beta). You see noisy measurements. Kalman blends model prediction with new observations using relative uncertainties—less trust in noisy sensors, more trust when the state is believed volatile.

---

## Practical View

### Classic finance uses

- Time-varying beta / hedge ratios  
- Trend extraction / denoise (careful not to leak)  
- Pair spread state with mean reversion  
- Macro nowcasting-style latent factors  

### Practitioner checklist

1. Write state and observation equations explicitly  
2. Initialize coherently  
3. Tune \(Q,R\) noise covariances via MLE / EM / grid + OOS  
4. Inspect innovations whiteness  
5. Compare to rolling OLS baseline  

> **WARNING**
> Kalman on prices with misspecified dynamics produces silky curves that look like “signals” and fail like fantasies.

---

## Mathematical View

### Linear Gaussian state space

\[
x_t = F_t x_{t-1} + w_t, \quad w_t\sim\mathcal{N}(0,Q_t)
\]
\[
y_t = H_t x_t + v_t, \quad v_t\sim\mathcal{N}(0,R_t)
\]

**Predict:** \(x_{t|t-1}=F_t x_{t-1|t-1}\), \(P_{t|t-1}=F_t P_{t-1|t-1}F_t^\top+Q_t\)  
**Update:** Kalman gain \(K_t=P_{t|t-1}H_t^\top(H_t P_{t|t-1}H_t^\top+R_t)^{-1}\), then update mean/cov.

RTS smoother gives \(x_{t|T}\) using future data—**forbidden for live trading features** unless lagged appropriately; fine for offline analysis with PIT honesty.

---

## Strengths / weaknesses

**Strengths:** Fast, exact under assumptions, interpretable uncertainties.  
**Weaknesses:** Linearity/Gaussianity; sensitive to \(Q,R\); multimodal regimes need switching/particle methods.

---

## Financial applications / failure modes / features / training / validation / interpretation / cost

**Applications:** TVP regressions; latent factor extraction; cleanup of noisy markers.  
**Failure modes:** using smoothed states as if filtered; overfitting noise matrices to in-sample beauty.  
**Features:** observations \(y_t\) PIT; exogenous inputs in \(F_t,H_t\) allowed (DSSE).  
**Training:** estimate parameters by prediction-error decomposition likelihood.  
**Validation:** innovation diagnostics; OOS tracking error vs baselines.  
**Interpretation:** filter uncertainty \(P_{t|t}\) as state confidence—not P&L confidence.  
**Computational cost:** \(O(T n^3)\) naive in state dim \(n\)—keep states small.

---

## Robber Baron use case (PLANNED)

**Intent:** Shared Kalman/TVP toolkit for research features and baselines; smoother outputs tagged offline-only.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`state-space-models.md`](05-time-series/state-space-models)  
- [`mean-reversion.md`](05-time-series/mean-reversion)  
- [`../07-financial-machine-learning/leakage.md`](../07-financial-machine-learning/leakage.md)  

---

*Filter forward. Smooth only when the clock allows.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching kalman filter to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, kalman filter is decoration. With them, kalman filter becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce kalman filter as a competing hypothesis class.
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

> **RESEARCH NOTE**
> Classical time-series baselines remain mandatory peers for any neural or foundation-model candidate on the same target.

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

1. **Forecast law** P_t from kalman filter (or ensemble)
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
