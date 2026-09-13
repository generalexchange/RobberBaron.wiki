# Momentum

> **Status:** RESEARCH / PLANNED momentum diagnostics and baselines. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`mean-reversion.md`](05-time-series/mean-reversion), [`autocorrelation.md`](05-time-series/autocorrelation), [`forecasting.md`](05-time-series/forecasting), [`../07-financial-machine-learning/features.md`](../07-financial-machine-learning/features.md), [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md).

---

## What it is

**Momentum** hypotheses claim that past performance positively predicts near-future performance over some horizon and universe—cross-sectional ranking and time-series trend following are related but distinct implementations. Academic literature (Jegadeesh & Titman, 1993, and a vast subsequent body) documents patterns; implementation reality includes costs, crashes, and crowding.

---

## Simple View

Winners keep winning for a while—until they don’t. Momentum is one of the most studied empirical regularities and one of the most dangerous to “just ship” because everyone knows the story, crashes cluster, and definitions multiply until data mining wins.

> **WARNING**
> Momentum *crashes* (e.g., sharp recoveries after bear markets) are part of the phenomenon’s risk, not footnotes. Any Robber Baron RESEARCH must include left-tail evaluation.

---

## Practical View

### Two cultures

| Style | Construction |
|-------|----------------|
| Cross-sectional | Rank names by past return; long winners / short losers |
| Time-series / trend | Sign of past return vs own history; position per asset |

### Design knobs (all mineable—dangerous)

Lookback, skip month (classic microstructure/earnings issues), holding period, weighting, universe, vol scaling, industry neutralization.

### Honest baseline role

Momentum features may enter ML stacks; classical momentum portfolios remain baselines for “did we beat a dumb known factor?”

---

## Mathematical View

Simple time-series signal:

\[
s_t = \sum_{i=L}^{L+H} r_{t-i}
\]

with forecast link \(\mathbb{E}[r_{t+1}\mid s_t]\) estimated carefully under dependence.

Cross-sectional: ranks \(R_t^{(i)}\) of lookback returns; portfolio weights \(w_t^{(i)}=f(R_t^{(i)})\).

Overlap induces strong serial correlation in strategy returns—use HAC / block methods for inference ([`../04-statistics/bootstrap.md`](../04-statistics/bootstrap.md)).

---

## Strengths / weaknesses

**Strengths:** Deep literature; simple baselines; often survives some cost regimes historically (sample-dependent).  
**Weaknesses:** Crowding; crashes; definition fishing; capacity; tax/short costs; non-stationarity of premia.

---

## Financial applications / failure modes / features / training / validation / interpretation / cost

**Applications:** baseline factor; features (past returns, trend filters); regime-conditional studies.  
**Failure modes:** ignoring skip-period rationale while peaking; survivor bias; using close-to-close with unrealistic fills.  
**Features:** past returns at multiple horizons—PIT.  
**Training:** not much “fitting,” but hyperparameter search is still overfitting.  
**Validation:** walk-forward; crash windows mandatory; multiple-testing across knobs.  
**Interpretation:** premia vs compensation for crash risk.  
**Computational cost:** low per definition; high if searching huge grids.

---

## Robber Baron use case (PLANNED)

**Intent:** Canonical momentum definitions frozen as baselines; ML must report incremental value over them; crash metrics first-class.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`mean-reversion.md`](05-time-series/mean-reversion)  
- [`../07-financial-machine-learning/multiple-testing.md`](../07-financial-machine-learning/multiple-testing.md)  
- [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md)  

---

*Persistence is empirical—and empirically fragile at the tails.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching momentum to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, momentum is decoration. With them, momentum becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce momentum as a competing hypothesis class.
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

1. **Forecast law** P_t from momentum (or ensemble)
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
