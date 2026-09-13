# Lasso

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`ridge.md`](06-machine-learning/ridge), [`elastic-net.md`](06-machine-learning/elastic-net), [`feature-selection.md`](06-machine-learning/feature-selection), [`../04-statistics/regression.md`](../04-statistics/regression.md), [`../07-financial-machine-learning/regularization.md`](../07-financial-machine-learning/regularization.md).

---

## What it is

The **lasso** (Tibshirani, 1996) is linear regression (or GLM) with \(\ell_1\) penalty, inducing sparse coefficients—embedded feature selection.

---

## Math intuition & core equations

\[
\hat\beta\in\arg\min_\beta\ \frac{1}{2n}\|y-X\beta\|_2^2 + \lambda\|\beta\|_1
\]

Geometric intuition: \(\ell_1\) ball corners promote zeros. Coordinate descent / LARS path algorithms compute solutions efficiently.

For logistic: replace square loss with log loss + \(\lambda\|\beta\|_1\).

---

## Simple / Practical

Shrink some coefficients exactly to zero. When predictors are correlated (ubiquitous in finance), lasso arbitrarily picks one of a group—elastic net often friendlier. Always standardize; choose \(\lambda\) by time CV, not minimum in-sample MSE.

---

## Strengths

- Sparse, auditable models  
- Convex, mature solvers  
- Strong high-\(p\) baseline  

## Weaknesses

- Unstable selection under correlation  
- Biased magnitudes (consider refit OLS on selected set carefully—selection bias)  
- Linear functional form  

## Financial applications

- Sparse factor / signal zoos  
- Interpretable meta-label linear models  
- Screening before nonlinear models  

## Failure modes

- Full-sample \(\lambda\) pick then “confirm” on overlapping test  
- Claiming causal sparsity  
- Ignoring standardization  

## Feature requirements

Standardized PIT matrix; handle collinearity consciously.

## Training considerations

Regularization path; nested walk-forward \(\lambda\); optional adaptive lasso RESEARCH.

## Validation

OOS \(R^2\) / log loss; stability of selected sets across eras (Jaccard).

## Interpretation

Nonzero \(\beta\) lists with units; caution on selection uncertainty.

## Computational cost

Low–moderate; path algorithms efficient for large \(p\).

## Robber Baron use case (PLANNED)

**Intent:** Default sparse linear baseline for high-dimensional tabular forecasts.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`ridge.md`](06-machine-learning/ridge)  
- [`elastic-net.md`](06-machine-learning/elastic-net)  
- [`feature-selection.md`](06-machine-learning/feature-selection)  

---

*Sparsity is a prior. Selection is a risk. Validate both.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching lasso to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, lasso is decoration. With them, lasso becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce lasso as a competing hypothesis class.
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

1. **Forecast law** P_t from lasso (or ensemble)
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
