# Ensembles

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`random-forests.md`](06-machine-learning/random-forests), [`gradient-boosting.md`](06-machine-learning/gradient-boosting), [`model-selection.md`](06-machine-learning/model-selection), [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md).

---

## What it is

An **ensemble** combines multiple models to improve predictive performance or robustness—bagging, boosting, stacking, simple averaging of forecasts.

---

## Simple View

One model errs idiosyncratically; many models, if their errors disagree, can cancel. If their errors agree (same leak, same regime bet), the ensemble is a choir of the same mistake.

---

## Practical View

| Pattern | Idea |
|---------|------|
| Bagging | Average bootstrap-trained models (RF) |
| Boosting | Stage-wise focus on hard residuals |
| Stacking | Meta-model on OOF predictions—**time-aware OOF only** |
| Forecast combining | Average densities / quantiles from diverse families |

> **WARNING**
> Stacking with random K-fold OOF on time series leaks. Use purged walk-forward OOF.

---

## Mathematical View

Bagging reduces variance of unstable learners (Breiman). Boosting can be seen as functional gradient descent on loss (Friedman). Bayesian model averaging weights by posterior model probs—different culture, related goal.

---

## Strengths / weaknesses / finance / failure / features / training / validation / interpretation / cost

**Strengths:** Often strong tabular performance; uncertainty via disagreement (crude).  
**Weaknesses:** Interpretability drop; correlated errors; stacking overfitting.  
**Applications:** production-shaped RESEARCH forecasts; robustification across seeds.  
**Failure modes:** ensembling 50 leaked models; ignoring diversity.  
**Features:** shared PIT matrix.  
**Training:** expensive (\(M\times\)).  
**Validation:** ensemble as one candidate in walk-forward—not tuned on final test.  
**Interpretation:** harder; use feature attrition / permutation on whole.  
**Cost:** high.  
**Robber Baron use case (PLANNED):** default combining of classical + ML forecast families with pre-registered weights or stacking rules.  
**Implementation status:** **PLANNED**.

---

## Related pages

- [`random-forests.md`](06-machine-learning/random-forests)  
- [`gradient-boosting.md`](06-machine-learning/gradient-boosting)  
- [`machine-learning-overview.md`](06-machine-learning/machine-learning-overview)  

---

*Combine diversity—not duplicated delusion.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching ensembles to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, ensembles is decoration. With them, ensembles becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce ensembles as a competing hypothesis class.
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

1. **Forecast law** P_t from ensembles (or ensemble)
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
