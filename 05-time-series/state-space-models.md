# State-Space Models

> **Status:** RESEARCH / PLANNED general state-space framework. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`kalman-filter.md`](05-time-series/kalman-filter), [`stochastic-volatility.md`](05-time-series/stochastic-volatility), [`regime-models.md`](05-time-series/regime-models), [`../04-statistics/bayesian-statistics.md`](../04-statistics/bayesian-statistics.md).

---

## What it is

A **state-space model** separates **latent states** that evolve in time from **observations** emitted conditionally on those states. Kalman filters, hidden Markov models, stochastic volatility, and many structural time-series models are instances.

---

## Simple View

Think of two layers: the world’s hidden weather (state), and the instruments’ readings (data). Inference asks: given readings, what weather paths make sense? Prediction asks: where might weather go next, and what readings follow?

---

## Practical View

### Why Robber Baron cares

- Unified language for TVP, factors, regimes, SV  
- Forces explicit observation equations (good for audit)  
- Natural home for uncertainty propagation into Monte Carlo  

### Method ladder

| Assumptions | Tool |
|-------------|------|
| Linear Gaussian | Kalman filter/smoother |
| Discrete regimes | HMM / Hamilton filter |
| Nonlinear / non-Gaussian | Extended/UKF approximations; particle filters |
| Fully Bayesian | MCMC / SMC  

---

## Mathematical View

Generic form:

\[
x_t \sim p(x_t\mid x_{t-1},\theta), \qquad y_t \sim p(y_t\mid x_t,\theta).
\]

Filtering distribution \(p(x_t\mid y_{1:t})\); predictive \(p(y_{t+1}\mid y_{1:t})\); smoothing \(p(x_t\mid y_{1:T})\).

**Likelihood** via prediction-error decomposition:

\[
p(y_{1:T}\mid\theta)=\prod_{t=1}^T p(y_t\mid y_{1:t-1},\theta).
\]

---

## Strengths / weaknesses

**Strengths:** Modular; uncertainty-native; connects classical and Bayesian.  
**Weaknesses:** Specification burden; compute for particles/MCMC; easy to over-parameterize latent dimension.

---

## Financial applications / failure modes / validation / cost

**Applications:** latent liquidity; factor states; vol states; unobserved components of spreads.  
**Failure modes:** states that redo the observation one-for-one (unidentifiable); using future smoothing in live features.  
**Feature requirements:** clear measurement definitions.  
**Training:** joint state-parameter inference carefully.  
**Validation:** predictive scores; simulation-based calibration.  
**Interpretation:** state paths as hypotheses.  
**Computational cost:** varies from cheap Kalman to expensive SMC.

---

## Robber Baron use case (PLANNED)

**Intent:** State-space as an internal modeling grammar for uncertainty engines; implementations arrive per model family, not as one mega-framework on day one.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`kalman-filter.md`](05-time-series/kalman-filter)  
- [`regime-models.md`](05-time-series/regime-models)  
- [`../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md`](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md)  

---

*Separate what evolves from what is seen—then infer with the clock.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching state space models to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, state space models is decoration. With them, state space models becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce state space models as a competing hypothesis class.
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

1. **Forecast law** P_t from state space models (or ensemble)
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
