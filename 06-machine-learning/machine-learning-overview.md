# Machine Learning Overview

> **Status:** RESEARCH / PLANNED. No ML runtime in this repository.
>
> Brand: **Robber Baron**. Companions: [`supervised-learning.md`](06-machine-learning/supervised-learning), [`unsupervised-learning.md`](06-machine-learning/unsupervised-learning), [`model-selection.md`](06-machine-learning/model-selection), [`../07-financial-machine-learning/financial-ml-overview.md`](../07-financial-machine-learning/financial-ml-overview.md), [`../00-overview/philosophy.md`](../00-overview/philosophy.md).

---

## Simple View

Machine learning searches a hypothesis class \(\mathcal{H}\) for a map \(f\) that predicts well under a loss, given data. “Well” must be defined on **future** market states, not on reshuffled yesterday.

Robber Baron’s overview stance:

1. Prefer probabilistic outputs when decisions need uncertainty  
2. Require classical baselines  
3. Treat search over models/features as a multiple-testing problem  
4. Keep strategy/risk layers separate from raw model scores  

---

## Practical View

### Taxonomy (working)

| Branch | Goal | Finance examples |
|--------|------|------------------|
| Supervised | Predict labeled \(Y\) | Direction, residual return, realized vol |
| Unsupervised | Structure in \(X\) | Regime clusters, anomaly flags |
| Representation learning | Embeddings | Cross-asset states, text/news (RAG) |
| Reinforcement learning | Sequential decisions | Hazardous in finance—see FML RL page |

### Tabular vs sequence vs text

- **Tabular:** trees/linear often strong; deep nets not automatic winners  
- **Sequence:** ARIMA/GARCH/state-space vs RNNs/transformers/foundation models  
- **Text/context:** embeddings + RAG/CAG ([`../08-rag-cag/README.md`](../08-rag-cag/README.md))—assistive, not numeric oracles  

### Experiment skeleton (PLANNED)

```text
hypothesis → features (PIT) → baselines → candidate models →
walk-forward purged CV → calibration → archive → decide
```

> **WARNING**
> Leaderboard browsing on Kaggle-like reshuffles is not market research. Time is not an i.i.d. fold id.

---

## Mathematical View

### Risk minimization

Population risk \(R(f)=\mathbb{E}[\ell(f(X),Y)]\). Empirical risk \(\hat R_n(f)\). ERM picks \(f\in\mathcal{H}\) minimizing \(\hat R_n\)—possibly with regularizer \(\lambda\Omega(f)\).

Generalization theory (VC, Rademacher, PAC-Bayes—name-level) motivates capacity control; finance adds **distribution shift** that breaks i.i.d. theorems’ relevance.

### Forecast framing

Prefer learning \(P_\theta(Y\mid X)\) or quantiles rather than only \(\arg\max\) class labels when outputs feed Monte Carlo ([ADR-008](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)).

---

## Strengths of ML (when disciplined)

- Nonlinear interactions  
- High-dimensional feature use with regularization  
- Representation sharing across tasks  

## Weaknesses (especially finance)

- Silent leakage  
- Non-stationarity  
- Low SNR  
- Crowded ideas  
- Compute theater without baselines  

---

## Robber Baron use case (PLANNED)

**Intent:** ML platform emits versioned forecast artifacts with baseline deltas, calibration, and validation reports—never raw “buy” authority.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`ensembles.md`](06-machine-learning/ensembles)  
- [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md)  
- [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md)  

---

*Learn maps. Prove them forward in time. Keep trades downstream.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching machine learning overview to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, machine learning overview is decoration. With them, machine learning overview becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce machine learning overview as a competing hypothesis class.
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

1. **Forecast law** P_t from machine learning overview (or ensemble)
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
