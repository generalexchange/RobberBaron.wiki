# Regularization (Financial ML)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`../06-machine-learning/ridge.md`](../06-machine-learning/ridge.md), [`../06-machine-learning/lasso.md`](../06-machine-learning/lasso.md), [`../06-machine-learning/elastic-net.md`](../06-machine-learning/elastic-net.md), [`overfitting.md`](07-financial-machine-learning/overfitting), [`../04-statistics/bayesian-statistics.md`](../04-statistics/bayesian-statistics.md).

---

## Simple View

**Regularization** limits effective capacity—penalties, early stopping, dropout, priors, constrained architectures—so models cannot memorize every wiggle of noise. In low-SNR finance, regularization is oxygen.

---

## Practical View

| Knob | Examples |
|------|----------|
| Explicit norms | \(\ell_1,\ell_2\), elastic net |
| Early stopping | GBM / nets on time val |
| Stochastic regularizers | Dropout, bagging |
| Economic constraints | Sign constraints, smooth betas |
| Ensemble shrinkage | Pull forecasts toward baseline |

Tune regularizers with **nested walk-forward**, not minimum in-sample loss.

---

## Mathematical View

\[
\min_f\ \hat R_n(f)+\lambda\Omega(f)
\]

Equivalent to constrained ERM. Bayesian priors encode \(\Omega\). Pathologies remain under leakage—regularization does not fix contaminated \(\mathcal{I}_t\).

---

## Failure modes / Robber Baron

**Failure modes:** \(\lambda\) picked on test; tiny \(\lambda\) after “it hurt my Sharpe.”  
**Robber Baron use case (PLANNED):** default penalties on linear/logit; early stopping defaults on trees/nets; baseline shrinkage combining.  
**Implementation status:** **PLANNED**.

---

## Related pages

- [`overfitting.md`](07-financial-machine-learning/overfitting)  
- [`../06-machine-learning/model-selection.md`](../06-machine-learning/model-selection.md)  

---

*Constrain capacity. Leave leakage to the leakage docs—penalties won’t save you there.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

regularization is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

Think in obligations:

1. What would falsify today’s claim?
2. What information was legally knowable?
3. What baseline already exists?
4. What did we try and discard (multiplicity)?
5. What happens in the ugly regime?

If you cannot answer those, you are not ready to present a research result—regardless of charts.

---

## Extended Practical Level

### Operator runbook (PLANNED)

When a research result involving **regularization** is submitted:

1. Schema validation of configs
2. Automatic checks for shuffle-CV forbidden patterns
3. Presence of baseline deltas
4. Presence of purge/embargo parameters when labels overlap
5. Archive write with immutable ids
6. Optional LLM narrative assist bound to archive fields only

### Human review prompts

- Where could leakage still hide?
- Is economic friction modeled or hand-waved?
- Are eras cherry-picked?
- Does the claim language match predictive vs causal reality?

This page (`docs/07-financial-machine-learning/regularization.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

### Concrete scenarios

**Scenario A — Calm markets:** Metrics look stable; researchers grow confident; drift monitors seem boring. Keep collecting—boredom is when process decays.

**Scenario B — Break week:** Scores collapse versus naive; the correct response is diagnosis (feature drift, label shift, feed fault), not silent hyperparameter thrash on the same wounded window.

**Scenario C — Narrative pressure:** Stakeholders want a sharper story. Language assists may draft, but numbers must remain injected from quant artifacts. Refuse fabricated precision.

---

## Extended Mathematical / Conceptual Level

Formally, research integrity is a property of a protocol Π producing artifacts A=Π(data, seed, config). Reproducibility requires (data version, config, seed) ↦ A to be recoverable. Validity requires Π to forbid illegal filtrations and undeclared search.

Let M be the set of models inspected. Any reported maximizer m★ = arg max_{m∈M} Ŝ(m) must be interpreted relative to |M|. Ignoring |M| converts noise into narrative.

For retrieval/context systems, replace "model" with "chunk/context pack" and require PIT filters: retrieve(d | asof ≤ t). For similarity search, require embargo gaps so adjacency is not mistaken for analogy.

---

## Cross-links for operators

- Philosophy: `../00-overview/philosophy.md` (resolve relative to this file’s depth)
- Methodology: `../00-overview/research-methodology.md`
- Walk-forward ADR: `../01-architecture/adr/ADR-010-walk-forward-validation.md`
- ML-as-forecast ADR: `../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`
- Floppydisk PIT: `../02-floppydisk/point-in-time-data.md`

---

## Worked micro-example (illustrative, not empirical claims)

Suppose two candidate systems issue daily probabilistic direction forecasts. System A is logistic with ridge; System B is a richer nonlinear model. Over 10 walk-forward blocks, record log loss and Brier for each, plus a naive base-rate forecaster. Only if B beats A *and* naive on the pre-registered primary score—with multiplicity accounting for other candidates tried—does B advance. A prettier equity curve constructed after the fact does not count.

No numeric leaderboard is asserted here; the example defines **shape of proof**, not a fabricated result.

---

## Robber Baron status block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Fake metrics / fake APIs | Forbidden in this doc set |
| Numeric authority | Quant pipelines + cited primaries—not LLMs |

---

*Write protocols you would trust when money and reputation are both on the line.*
