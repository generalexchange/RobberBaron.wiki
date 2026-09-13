# Causality vs Prediction

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED** (guidance & claim labeling—not a full causal engine).
>
> Brand: **Robber Baron**. Companions: [`../04-statistics/conditional-probability.md`](../04-statistics/conditional-probability.md), [`../04-statistics/regression.md`](../04-statistics/regression.md), [`features.md`](07-financial-machine-learning/features), [`../00-overview/philosophy.md`](../00-overview/philosophy.md).

---

## Simple View

**Prediction** asks: given what I see, what should I expect next?  
**Causation** asks: if I *intervene*, what happens?

Most trading systems need good predictions under the world’s natural measure. Policy claims (“raising inventory *causes* spreads to fall”) need causal identification. Confusing the two births wrong actions when your trade *is* the intervention.

---

## Practical View

| Claim type | Needs |
|------------|-------|
| Forecast skill | Walk-forward predictive scores |
| Hedging association | Predictive/associational \(\beta\) + stability |
| “This feature causes returns” | Design / instruments / natural experiments—rare |
| Execution impact | Causal / structural microstructure models |

> **WARNING**
> Feature importance rankings are not causal discoveries ([`feature-importance.md`](07-financial-machine-learning/feature-importance)).

Pearl-style DAGs and potential outcomes (Imbens/Rubin name-level) are RESEARCH tools when interventions matter—not required decorations on every forecast model.

---

## Mathematical View

Associational: \(P(Y\mid X)\). Causal: \(P(Y\mid do(X))\). Equal only under special conditions (no confounding, etc.). Prediction can succeed using confounded proxies; interventions that change the proxy break the predictor.

---

## Robber Baron use case (PLANNED)

**Intent:** Research result schema forces `claim_type: predictive | causal | descriptive`. Causal claims require separate evidence section; default is predictive.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`reinforcement-learning.md`](07-financial-machine-learning/reinforcement-learning)  
- [`../08-rag-cag/llm-role.md`](../08-rag-cag/llm-role.md)  

---

*Predict the world you inhabit. Intervene only with causal warrant.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

causality vs prediction is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **causality vs prediction** is submitted:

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

This page (`docs/07-financial-machine-learning/causality-vs-prediction.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
