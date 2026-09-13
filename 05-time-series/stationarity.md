# Stationarity

> **Status:** RESEARCH / PLANNED stationarity diagnostics in research QC. Not implemented as code here.
>
> Brand: **Robber Baron**. Companions: [`autocorrelation.md`](05-time-series/autocorrelation), [`arima.md`](05-time-series/arima), [`cointegration.md`](05-time-series/cointegration), [`forecasting.md`](05-time-series/forecasting), [`../07-financial-machine-learning/model-drift.md`](../07-financial-machine-learning/model-drift.md).

---

## Simple View

A process is **strictly stationary** if shifting the time window does not change the joint distribution of any finite collection of points. **Weak (second-order) stationarity** asks less: constant mean, finite variance, autocovariance depending only on lag.

Prices are usually not stationary. Returns sometimes look closer—until volatility regimes shift. Pretending global stationarity is how models memorize one decade and die in the next.

> **IMPORTANT**
> Local approximate stationarity (rolling windows, regime pieces) is often the honest working hypothesis—not eternal i.i.d.

---

## Practical View

### What practitioners do

1. Plot levels and differences  
2. Inspect rolling mean/variance  
3. ACF of returns vs squared returns (vol clustering)  
4. Unit-root tests as *clues* (ADF, PP, KPSS)—know their power problems  
5. Decide: difference, detrend, remain in levels only with cointegration logic, or use time-varying models  

### Transforms

| Transform | Intent |
|-----------|--------|
| Log returns | Stabilize scale of prices |
| Differences | Remove stochastic trends (if I(1)) |
| Seasonal differences | Calendar patterns |
| Standardization by local vol | Approximate conditional stationarity |

> **WARNING**
> Over-differencing injects MA structure and hurts forecasts. Under-differencing leaves spurious regressions.

---

## Mathematical View

### Weak stationarity

Process \(\{X_t\}\) weakly stationary if \(\mathbb{E}|X_t|^2<\infty\), \(\mathbb{E}X_t=\mu\), and \(\gamma(h)=\mathrm{Cov}(X_{t+h},X_t)\) independent of \(t\).

### Strict stationarity

\((X_{t_1+k},\ldots,X_{t_n+k})\stackrel{d}{=}(X_{t_1},\ldots,X_{t_n})\) for all \(k,n,t_i\).

### Unit roots

Random walk \(X_t=X_{t-1}+\varepsilon_t\) is not stationary; \(\Delta X_t\) may be. ARIMA models encode integration order \(d\) ([`arima.md`](05-time-series/arima)).

### Why finance breaks textbook stationarity

- Vol clustering → unconditional distributions mixture-like  
- Structural breaks (policy, microstructure, tick size)  
- Slow variation in liquidity and participation  
- Discrete events (earnings, FOMC)  

---

## Financial applications

- Pre-model QC gates  
- Choosing level vs return modeling  
- Detecting drift of feature distributions ([`../07-financial-machine-learning/feature-drift.md`](../07-financial-machine-learning/feature-drift.md))  

---

## Failure modes

1. ADF “rejects unit root” once → forever trust returns model.  
2. Ignoring breaks inside long samples.  
3. Training foundation models across regimes without evaluation that respects breaks.  

---

## Robber Baron use case (PLANNED)

**Intent:** Every series extract ships a stationarity dossier (rolling moments, ACF of \(r\) and \(r^2\), optional unit-root battery) before model fitting is allowed in CI-for-research.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`arima.md`](05-time-series/arima)  
- [`regime-models.md`](05-time-series/regime-models)  
- [`../06-machine-learning/time-series-foundation-models.md`](../06-machine-learning/time-series-foundation-models.md)  

---

*If the law moves, your global fit is a museum piece.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching stationarity to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, stationarity is decoration. With them, stationarity becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce stationarity as a competing hypothesis class.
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

1. **Forecast law** P_t from stationarity (or ensemble)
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
