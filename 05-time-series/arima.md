# ARIMA Models

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`arma.md`](05-time-series/arma), [`stationarity.md`](05-time-series/stationarity), [`forecasting.md`](05-time-series/forecasting), [`cointegration.md`](05-time-series/cointegration).

---

## What it is

**ARIMA(\(p,d,q\))** applies ARMA to a series after \(d\) differences. It models stochastic trends via integration rather than deterministic time polynomials alone.

---

## Simple View

If levels wander like a random walk, model the differences. If differences still show ARMA patterns, capture them. Forecasts for levels rebuild by integrating differenced forecasts—uncertainty widens with horizon.

---

## Practical View

- Identify \(d\) via plots + unit-root clues + forecast skill (not tests alone)  
- Seasonal ARIMA (SARIMA) when calendar structure dominates  
- For asset *prices*, financial practice often models returns directly (\(d=1\) on logs) rather than searching large \(d\)  
- For rates/spreads, mixed integration orders appear—cointegration may be better than independent ARIMAs  

---

## Mathematical View

\[
\phi(B)(1-B)^d X_t = \theta(B)\varepsilon_t
\]

with backshift \(B X_t=X_{t-1}\). For \(d\ge 1\), \(\{X_t\}\) is nonstationary (unit root factors).

Forecast intervals for integrated processes grow without the stationary bound—honest for levels, terrifying for naive long-horizon price targets.

### Structural breaks vs unit roots

Breaks can mimic unit roots (Perron-style literature). Robber Baron RESEARCH should prefer break-aware evaluation over single-test religion.

---

## Strengths / weaknesses

**Strengths:** Classic, auditable, strong baseline for many macroeconomic-style series.  
**Weaknesses:** Weak for heteroskedastic asset returns without vol layer; poor for abrupt regime changes; multivariate needs VARIMA / VECM thinking.

---

## Financial applications / failure modes / validation / cost

**Applications:** rates, certain alternatives, residual benchmarks, teaching.  
**Failure modes:** over-differencing; claiming long-horizon price CI as tradeable edges.  
**Validation:** walk-forward on the decision variable (returns vs levels).  
**Cost:** low–moderate.

**Feature requirements:** regularly spaced clock or explicit irregular-time handling.  
**Training considerations:** re-estimate periodically; watch parameter jumps.  
**Interpretation:** integration order as “how shocks persist.”  
**Computational cost:** low.

---

## Robber Baron use case (PLANNED)

**Intent:** ARIMA/SARIMA baseline grid in classical forecasting suite; logged in research archive with order selection path.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`arma.md`](05-time-series/arma)  
- [`cointegration.md`](05-time-series/cointegration)  
- [`forecasting.md`](05-time-series/forecasting)  

---

*Difference until stationary—or justify why you did not.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching arima to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, arima is decoration. With them, arima becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce arima as a competing hypothesis class.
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

1. **Forecast law** P_t from arima (or ensemble)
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
