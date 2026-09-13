# Naive Bayes

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`classification.md`](06-machine-learning/classification), [`logistic-regression.md`](06-machine-learning/logistic-regression), [`../04-statistics/conditional-probability.md`](../04-statistics/conditional-probability.md), [`../04-statistics/bayesian-statistics.md`](../04-statistics/bayesian-statistics.md).

---

## What it is

**Naive Bayes** classifiers estimate class-conditional feature distributions and combine them with class priors via Bayes’ rule, assuming features are conditionally independent given the class. The independence assumption is usually false; the classifier can still be a strong baseline.

---

## Math intuition & core equations

\[
P(Y=c\mid x)\propto P(Y=c)\prod_{j=1}^p P(x_j\mid Y=c)
\]

Gaussian NB: \(x_j\mid Y=c\sim\mathcal{N}(\mu_{c,j},\sigma_{c,j}^2)\). Multinomial NB: count data. Bernoulli NB: binary features.

Decision: \(\arg\max_c \log P(Y=c)+\sum_j\log P(x_j\mid Y=c)\).

---

## Simple / Practical

Fast, scalable, works with little data, probabilistic outputs (often poorly calibrated). Useful smoke-test baseline before heavy models. For continuous market features, Gaussian NB is a blunt instrument—prefer logistic or trees as primary baselines, keep NB for high-dimensional sparse contexts (e.g., bag-of-tokens news flags).

---

## Strengths

- Extremely fast train/predict  
- Simple probabilistic story  
- Works in high dimensions with sparse counts  
- Strong text-classification baseline historically  

## Weaknesses

- Conditional independence rarely true  
- Poor calibration common  
- Correlated financial features double-count evidence  
- Limited expressivity vs interactions  

---

## Financial applications

- News/token triage features → coarse sentiment class priors  
- Quick baseline for meta-label probability  
- QC anomaly flags when combined with density views  

## Failure modes

- Feeding highly collinear technical indicators as “independent”  
- Trusting raw NB probabilities as bet sizes  
- Ignoring base-rate shifts across regimes  

## Feature requirements

Prefer discrete/sparse or roughly Gaussian continuous after transforms; PIT aligned; document tokenization for text.

## Training considerations

Estimate class-conditional parameters by MLE/MAP with smoothing (\(\alpha\)-smoothing for discrete). Tiny classes need hierarchical shrinkage (RESEARCH).

## Validation

Log loss / Brier + calibration curves; purged CV; compare to logistic.

## Interpretation

Per-feature log-likelihood ratios—readable but misleading under dependence.

## Computational cost

\(O(np)\) train; tiny memory—among the cheapest classifiers.

## Robber Baron use case (PLANNED)

**Intent:** Optional baseline in text/context classification paths and as a sanity comparator in tabular zoos.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`logistic-regression.md`](06-machine-learning/logistic-regression)  
- [`../08-rag-cag/document-processing.md`](../08-rag-cag/document-processing.md)  

---

*Naive assumptions. Useful baselines. Calibrate before sizing.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching naive bayes to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, naive bayes is decoration. With them, naive bayes becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce naive bayes as a competing hypothesis class.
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

1. **Forecast law** P_t from naive bayes (or ensemble)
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
