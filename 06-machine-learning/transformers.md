# Transformers

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`neural-networks.md`](06-machine-learning/neural-networks), [`time-series-foundation-models.md`](06-machine-learning/time-series-foundation-models), [`../08-rag-cag/embeddings.md`](../08-rag-cag/embeddings.md), [`../08-rag-cag/llm-role.md`](../08-rag-cag/llm-role.md), [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md).

---

## What it is

**Transformers** (Vaswani et al., 2017) use self-attention to mix information across token positions without strict sequential recurrence. They dominate NLP and appear increasingly in time-series and multimodal research—including foundation-model forecasters.

---

## Math intuition & core equations

Scaled dot-product attention:

\[
\mathrm{Attention}(Q,K,V)=\mathrm{softmax}\Big(\frac{QK^\top}{\sqrt{d_k}}\Big)V
\]

Multi-head attention concatenates several such maps. Positional encodings inject order. Masking enforces causality for autoregressive decoding.

For time series, “tokens” may be time points, patches (PatchTST-style), or variate tokens (iTransformer-style)—see foundation-models page.

---

## Simple / Practical

Attention lets each time step look at others (within mask rules). That expressivity is powerful and expensive, and it does not repeal non-stationarity. For Robber Baron, transformers are **candidates**, especially pretrained TS foundation models—never exempt from ARIMA/GARCH/linear baselines.

---

## Strengths

- Long-range mixing (subject to compute)  
- Pretraining / transfer ecosystem  
- Flexible tokenization schemes  
- Strong sequence representation learning  

## Weaknesses

- Quadratic attention cost in sequence length (many efficient variants exist—still complex)  
- Data and tuning hunger  
- Opaque attention ≠ explanation  
- Easy to leak via future tokens if masks wrong  
- May lose to simple models on noisy finance tasks  

## Financial applications

- Sequence forecasting RESEARCH  
- Embedding market state trajectories  
- Text transformers for news/research corpora (RAG)—assistive  
- Multimodal fusion experiments  

## Failure modes

- Bidirectional encoders used as if causal for live features  
- Fine-tuning on overlapping labels without purge  
- Claiming universal superiority from non-finance benchmarks  

## Feature requirements

Tokenization scheme documented; causal masks audited; PIT alignment of each token.

## Training considerations

Pretrain vs from-scratch; freeze strategies; short context first; mixed precision; seed variance.

## Validation

Walk-forward probabilistic scores; ablation on attention windows; classical baselines mandatory.

## Interpretation

Attention maps are suggestive only; prefer predictive checks.

## Computational cost

High train/infer relative to GBM on tabular; manage sequence length aggressively.

## Robber Baron use case (PLANNED)

**Intent:** Sequence encoder/forecast candidates and text embedding backbone for RAG/CAG; numeric forecasts still gated by forecast evaluation service.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`time-series-foundation-models.md`](06-machine-learning/time-series-foundation-models)  
- [`../08-rag-cag/rag.md`](../08-rag-cag/rag.md)  

---

*Attend carefully. Mask causally. Baseline humbly.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level — Classroom intuition

Imagine teaching transformers to a new Robber Baron researcher on day one. The first obligation is not sophistication—it is **naming the claim**. What random variable is being predicted? At what horizon? Under what information set? Which baseline already speaks to that claim?

Without those answers, transformers is decoration. With them, transformers becomes a falsifiable instrument.

Worked teaching dialogue:

1. **State the observable.** Example: next-day residual return after a factor model, or probability that a triple-barrier upper hit occurs first.
2. **State the loss.** Squared error, log loss, pinball, QLIKE—pick one primary score before fitting.
3. **State the baseline.** Historical mean, logistic, ARIMA, GARCH, or naive seasonal as appropriate.
4. **Only then** introduce transformers as a competing hypothesis class.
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

1. **Forecast law** P_t from transformers (or ensemble)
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
