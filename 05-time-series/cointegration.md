# Cointegration

> **Status:** RESEARCH / PLANNED cointegration testing and residual modeling. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`stationarity.md`](05-time-series/stationarity), [`mean-reversion.md`](05-time-series/mean-reversion), [`arima.md`](05-time-series/arima), [`../04-statistics/regression.md`](../04-statistics/regression.md), [`kalman-filter.md`](05-time-series/kalman-filter).

---

## What it is

**Cointegration** (Engle & Granger, 1987; Johansen system methods) describes nonstationary series that share a common stochastic trend so a linear combination is stationary. Prices may wander; the spread may mean-revert.

---

## Simple View

Two drunks connected by a rubber band: each path is wild; the distance is disciplined. Pairs trading folklore lives here—and dies here when the rubber band snaps (structural break, de-listing, regime change).

> **WARNING**
> In-sample cointegration is common in mined pairs universes. Out-of-sample survival and costed trading are rarer.

---

## Practical View

### Workflow

1. Confirm integration orders (careful)  
2. Engle–Granger: regress, test residual stationarity  
3. Or Johansen VECM for systems  
4. Model residual with AR / OU / state-space  
5. Walk-forward: re-estimate hedge ratio; watch breaks  
6. Costs, short availability, corporate actions  

### Hedge ratio instability

OLS hedge ratios drift. Rolling or Kalman TVP ratios ([`kalman-filter.md`](05-time-series/kalman-filter)) are common RESEARCH options—each needs OOS discipline.

---

## Mathematical View

If \(\mathbf{X}_t\) is I(1) and \(\beta^\top\mathbf{X}_t\) is I(0) for some \(\beta\neq 0\), then \(\mathbf{X}_t\) is cointegrated with cointegrating vector \(\beta\).

**VECM:**

\[
\Delta \mathbf{X}_t = \Pi \mathbf{X}_{t-1} + \sum_{i=1}^{k-1}\Gamma_i\Delta\mathbf{X}_{t-i}+\varepsilon_t
\]

with \(\Pi=\alpha\beta^\top\) reduced rank under cointegration.

**Engle–Granger two-step:** residual-based ADF-style tests—power and size issues known; use as part of a battery.

---

## Strengths / weaknesses

**Strengths:** Principled long-run equilibrium language; better than correlating raw prices.  
**Weaknesses:** Breaks; multiple testing across pairs; finite-sample test pain; execution frictions dominate textbook spreads.

---

## Financial applications / failure modes / features / training / validation / interpretation / cost

**Applications:** pairs/baskets research; relative value; residual features for ML.  
**Failure modes:** mining thousands of pairs; ignoring dividends/rolls; treating EG residual as forever stationary.  
**Features:** aligned price clocks; adjustments.  
**Training:** rolling cointegration windows.  
**Validation:** OOS residual stationarity *and* economic metrics.  
**Interpretation:** half-life of spread; \(\beta\) economics.  
**Computational cost:** low per pair; large universes need multiple-testing control.

---

## Robber Baron use case (PLANNED)

**Intent:** Cointegration toolkit with mandatory multiple-testing and break monitors for relative-value RESEARCH; spreads as optional features, not auto-strategies.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`mean-reversion.md`](05-time-series/mean-reversion)  
- [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)  

---

*Rubber bands break. Test for the band—and for the snap.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching cointegration to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, cointegration is decoration. With them, cointegration becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce cointegration as a competing hypothesis class.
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

1. **Forecast law** P_t from cointegration (or ensemble)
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
