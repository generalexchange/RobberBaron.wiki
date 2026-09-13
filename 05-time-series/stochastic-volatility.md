# Stochastic Volatility

> **Status:** RESEARCH / PLANNED latent volatility models. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`garch.md`](05-time-series/garch), [`state-space-models.md`](05-time-series/state-space-models), [`kalman-filter.md`](05-time-series/kalman-filter), [`../04-statistics/bayesian-statistics.md`](../04-statistics/bayesian-statistics.md).

---

## What it is

**Stochastic volatility (SV)** models treat log-variance (or variance) as a latent stochastic process—often AR(1)—observed indirectly through returns. Unlike GARCH, tomorrow’s vol is not a deterministic function of the past observable path alone; there is an extra noise channel.

---

## Simple View

GARCH says vol is a known function of history. SV says vol has its own weather system you only see through the turbulence it causes. That extra flexibility can fit better—and can overfit quieter samples—and usually costs more to estimate (MCMC, particle filters).

---

## Practical View

- Start with GARCH baselines; escalate to SV when RESEARCH needs latent-state uncertainty  
- Bayesian MCMC common (Kim, Shephard, Chib and related literature)  
- Leverage SV: correlate return and vol innovations  
- Compare predictive scores, not only in-sample marginal likelihood  

> **WARNING**
> Identification and label-switching issues appear in richer latent models. Diagnostics are not optional.

---

## Mathematical View

### Basic discrete-time SV

\[
r_t = \exp(h_t/2) z_t, \qquad h_t = \mu + \phi(h_{t-1}-\mu) + \sigma_\eta \eta_t
\]

with \(z_t,\eta_t\) noises (possibly correlated). \(h_t\) latent.

### Continuous-time cousins

Hull–White / Heston-type SDEs in derivatives modeling—related spirit, different estimation culture. Robber Baron physical-measure forecasting should not casually swap risk-neutral calibrated Heston parameters as physical truths.

### Filtering

Need \(p(h_t\mid r_{1:t})\). Kalman applies after approximations (e.g., log \(r_t^2\) linearization—noisy). Particle filters more general ([`state-space-models.md`](05-time-series/state-space-models)).

---

## Strengths / weaknesses

**Strengths:** Principled latent uncertainty; flexible persistence; natural Bayesian story.  
**Weaknesses:** Compute; harder operations; easier to mis-specify quietly; not automatically better OOS than GARCH(1,1).

---

## Financial applications / failure modes / training / validation / cost

**Applications:** vol-of-vol research; uncertainty bands on \(\sigma_t\); Monte Carlo path generation with latent states.  
**Failure modes:** trusting filtered \(h_t\) as tradeable “vol signal” without costed tests.  
**Training:** MCMC/VI budgets; prior sensitivity checks.  
**Validation:** OOS log scores; RV comparisons; stress on jump days (SV without jumps suffers).  
**Features:** univariate returns first; multivariate SV is RESEARCH-hard.  
**Interpretation:** posterior of \(h_t\) paths.  
**Computational cost:** high vs GARCH.

---

## Robber Baron use case (PLANNED)

**Intent:** Optional SV backend when distributional vol uncertainty is first-class; never replaces GARCH baseline requirement.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`garch.md`](05-time-series/garch)  
- [`kalman-filter.md`](05-time-series/kalman-filter)  
- [`../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md`](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md)  

---

*Latent weather for variance—estimated carefully, trusted provisionally.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching stochastic volatility to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, stochastic volatility is decoration. With them, stochastic volatility becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce stochastic volatility as a competing hypothesis class.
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

1. **Forecast law** P_t from stochastic volatility (or ensemble)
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
