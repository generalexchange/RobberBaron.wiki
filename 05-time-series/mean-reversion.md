# Mean Reversion

> **Status:** RESEARCH / PLANNED mean-reversion hypotheses and estimators. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`cointegration.md`](05-time-series/cointegration), [`momentum.md`](05-time-series/momentum), [`arma.md`](05-time-series/arma), [`kalman-filter.md`](05-time-series/kalman-filter), [`../07-financial-machine-learning/labels.md`](../07-financial-machine-learning/labels.md).

---

## What it is

**Mean reversion** claims that a series is pulled toward a level (constant, slow trend, or equilibrium spread). It is a hypothesis about dynamics—not a personality trait of “the market.”

---

## Simple View

What goes up too far comes back—sometimes. Rates, spreads, and inventory-driven prices often show reversion. Equity prices in absolute levels usually do not on short horizons (closer to martingale + risk premium stories). Conflating these domains births bad strategies.

---

## Practical View

### Tests & models (conceptual)

| Tool | Role |
|------|------|
| AR(1) coefficient on levels/spreads | Half-life sketch |
| Variance ratio tests | Against random walk |
| OU process calibration | Continuous-time reversion |
| Half-life from AR/OU | Economic timing intuition |
| Hurst exponents | Fragile exploratory metric |

### Half-life (AR(1))

For \(X_t-\mu=\phi(X_{t-1}-\mu)+\varepsilon_t\), half-life \(\approx \log 2/|\log\phi|\) when \(0<\phi<1\). Estimation error is large; report uncertainty.

> **IMPORTANT**
> Estimated half-life shorter than your holding friction ⇒ edge may be illusory after costs.

---

## Mathematical View

**Ornstein–Uhlenbeck:**

\[
dX_t = \kappa(\mu-X_t)\,dt + \sigma\,dW_t
\]

with mean reversion speed \(\kappa>0\). Discrete AR(1) is an Euler cousin.

Stationarity requires reversion strong enough relative to noise; unit-root boundary is the random walk limit \(\kappa\to 0\).

---

## Strengths / weaknesses

**Strengths:** Clear economic stories for spreads; links to cointegration.  
**Weaknesses:** Structural breaks look like failed reversion; stop-outs before reversion; selection bias in choosing “what reverts.”

---

## Financial applications / failure modes / features / training / validation / interpretation / cost

**Applications:** relative value; inventory models; residual z-scores as features.  
**Failure modes:** z-score trading without break detection; look-ahead in \(\mu_t\).  
**Features:** spreads, residualized prices, PIT \(\mu\).  
**Training:** rolling \(\mu,\phi\).  
**Validation:** walk-forward with costs; compare to no-trade.  
**Interpretation:** distance-to-mean in vol units.  
**Computational cost:** low.

---

## Robber Baron use case (PLANNED)

**Intent:** Mean-reversion diagnostics and OU/AR tools for spread RESEARCH; z-score features gated by leakage checks.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`momentum.md`](05-time-series/momentum)  
- [`cointegration.md`](05-time-series/cointegration)  
- [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md)  

---

*Reversion is a claim about a series—not a market religion.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching mean reversion to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, mean reversion is decoration. With them, mean reversion becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce mean reversion as a competing hypothesis class.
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

1. **Forecast law** P_t from mean reversion (or ensemble)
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
