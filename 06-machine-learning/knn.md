# k-Nearest Neighbors (k-NN)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`classification.md`](06-machine-learning/classification), [`regression.md`](06-machine-learning/regression), [`../08-rag-cag/similarity-search.md`](../08-rag-cag/similarity-search.md), [`../08-rag-cag/vector-search.md`](../08-rag-cag/vector-search.md).

---

## What it is

**k-NN** predicts by averaging labels (regression) or voting/probabilities (classification) among the \(k\) closest training points in feature space. It is memory-based learning—related in spirit to historical analogy / similarity search.

---

## Math intuition & core equations

Given metric \(d\), find \(N_k(x)=\{i: x_i\text{ among }k\text{ nearest to }x\}\).

Regression: \(\hat y(x)=\frac{1}{k}\sum_{i\in N_k(x)} y_i\) (or distance-weighted).  
Classification: majority vote or \(\hat p(c\mid x)=\frac{1}{k}\sum_{i\in N_k(x)}\mathbf{1}_{y_i=c}\).

---

## Simple / Practical

“Find similar past states; see what happened next.” Curse of dimensionality makes “similar” meaningless in raw high-\(p\) spaces—reduce dimensions or use learned embeddings. For time series, distance must respect time (DTW variants, shapelets—RESEARCH) or operate on engineered state vectors with PIT honesty.

> **WARNING**
> Neighbor retrieval that includes future windows or non-causal embeddings is leakage cosplay.

---

## Strengths

- Simple nonparametric intuition  
- Adaptive to local structure  
- Natural link to analog forecasting  

## Weaknesses

- Slow predict (\(O(n)\) brute force) without indexes  
- Curse of dimensionality  
- Sensitive to scaling and \(k\)  
- Stores training data  

## Financial applications

- Analog / similarity forecasts on compressed market states  
- Baseline for embedding quality (do neighbors share outcomes?)  
- Local regime comparisons  

## Failure modes

- Euclidean distance on unscaled mixed units  
- \(k\) tuned on leaked CV  
- Neighbors from wrong corporate-action-adjusted history  

## Feature requirements

Comparable scales; preferably low-\(d\) states or embeddings; PIT.

## Training considerations

“Training” is storage + metric choice; tune \(k\), weights, metric via time CV. Consider FAISS/Annoy-style indexes for large \(n\) (**PLANNED** infra).

## Validation

Same as task metrics; also neighbor outcome homogeneity diagnostics.

## Interpretation

Show nearest neighbors and their timestamps—excellent audit story when metrics match.

## Computational cost

Train cheap; predict expensive without ANN. Memory \(O(n)\).

## Robber Baron use case (PLANNED)

**Intent:** Similarity-based analog forecasts on Floppydisk state vectors; shared infra with [`../08-rag-cag/similarity-search.md`](../08-rag-cag/similarity-search.md).

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../08-rag-cag/vector-search.md`](../08-rag-cag/vector-search.md)  
- [`unsupervised-learning.md`](06-machine-learning/unsupervised-learning)  

---

*Neighbors tell stories. Distance defines which stories you hear.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching knn to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, knn is decoration. With them, knn becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce knn as a competing hypothesis class.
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

1. **Forecast law** P_t from knn (or ensemble)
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
