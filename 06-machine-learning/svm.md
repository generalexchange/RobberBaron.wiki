# Support Vector Machines (SVM)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`logistic-regression.md`](06-machine-learning/logistic-regression), [`classification.md`](06-machine-learning/classification), [`regression.md`](06-machine-learning/regression), [`../07-financial-machine-learning/regularization.md`](../07-financial-machine-learning/regularization.md).

---

## What it is

**SVMs** find max-margin separators in feature space, optionally after kernel lifting (Cortes & Vapnik; kernel methods literature). SVR applies related ideas to regression with \(\varepsilon\)-insensitive loss.

---

## Math intuition & core equations

Hard-margin (separable):

\[
\min_{w,b}\ \tfrac12\|w\|^2 \quad \text{s.t.}\ \ y_i(w^\top x_i+b)\ge 1
\]

Soft-margin adds slack penalties \(C\sum \xi_i\). Dual involves kernel \(K(x_i,x_j)=\langle\phi(x_i),\phi(x_j)\rangle\). Decision: \(\mathrm{sign}(\sum_i \alpha_i y_i K(x_i,x)+b)\).

Probabilities are not native—Platt scaling optional and must be time-aware.

---

## Simple / Practical

Maximize the street width between classes. Kernels buy nonlinearity at cost of scalability and interpretability. For large tabular finance sets, logistic/GBM often dominate operationally; SVM remains a RESEARCH comparator, especially medium \(n\).

---

## Strengths

- Strong theoretical margin intuition  
- Effective in medium dimensions with kernels  
- Sparse dual solutions (support vectors)  

## Weaknesses

- Scaling to very large \(n\) painful (classic QP)  
- Kernel/hyperparameter sensitivity  
- Probabilities bolted on  
- Opaque in kernel space  

## Financial applications

- Directional classifiers on engineered features  
- SVR for nonlinear regression baselines  
- Margin ideas as inspiration for robust losses  

## Failure modes

- RBF SVM with data-snooped \(\gamma,C\)  
- Treating distance-to-hyperplane as calibrated edge  
- Non-stationary kernels without refit  

## Feature requirements

Scaled features critical; PIT; prefer moderate \(p\) or explicit maps.

## Training considerations

Tune \(C\), kernel params via nested time CV; consider linear SVM (LIBLINEAR-style) first.

## Validation

Same classification scores; calibration after Platt separately validated.

## Interpretation

Linear SVM: coefficients like weighted features. Kernel: limited—support vector inspection.

## Computational cost

Between logistic and heavy ensembles for linear; kernel can be \(O(n^2)\)–\(O(n^3)\) pain.

## Robber Baron use case (PLANNED)

**Intent:** Optional model-zoo entry; linear SVM as margin-based linear baseline beside logistic.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`logistic-regression.md`](06-machine-learning/logistic-regression)  
- [`neural-networks.md`](06-machine-learning/neural-networks)  

---

*Wide margins. Narrow claims. Calibrate if you must speak probability.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching svm to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, svm is decoration. With them, svm becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce svm as a competing hypothesis class.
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

1. **Forecast law** P_t from svm (or ensemble)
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
