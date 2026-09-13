# Labels

> **Status:** RESEARCH / PLANNED label builders. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`features.md`](07-financial-machine-learning/features), [`leakage.md`](07-financial-machine-learning/leakage), [`purged-cv.md`](07-financial-machine-learning/purged-cv), [`../06-machine-learning/classification.md`](../06-machine-learning/classification.md), [`../03-market-data/bars.md`](../03-market-data/bars.md).
>
> **Citation note:** Triple-barrier and meta-labeling ideas are associated with López de Prado (2018) and related talks/papers. Below is an **original conceptual explanation** for Robber Baron researchers—not a reproduction of book prose, figures, or code.

---

## Simple View

A **label** is the answer key for supervised learning. In markets, the answer key is a rule applied to the future path: did price hit a profit target before a stop? Did the next week’s residual return exceed a threshold? Labels are design choices with economic meaning—not neutral facts.

> **IMPORTANT**
> Bad labels make perfect models of nonsense. Spend as much design energy on labels as on models.

---

## Practical View

### Fixed-horizon returns

\[
y_t = \frac{P_{t+h}-P_t}{P_t}\quad\text{or}\quad \log P_{t+h}-\log P_t
\]

Simple, overlapping if \(h>1\) bar, sensitive to volatility scale. Often standardize by ex-ante vol.

### Triple-barrier labeling (conceptual)

Imagine three barriers on the future path starting at \(t\):

1. **Upper** profit take  
2. **Lower** stop  
3. **Vertical** time limit  

The label records *which barrier is touched first* (and optionally path statistics). This aligns labels with path-dependent trading outcomes better than a raw sign of close-to-close return—still requiring honest fills/costs later.

**Robber Baron requirements (PLANNED):** barrier widths versioned; clock defined; corporate actions handled; no quiet use of future vol estimated with future data unless tagged as oracle research.

### Meta-labeling (conceptual)

Primary model proposes a side (or trade candidate). A secondary model predicts whether the primary’s bet should be *taken*—filtering false positives. Meta-labels are labels on the primary’s bets, not a license to skip economic validation of the primary.

> **WARNING**
> Meta-labeling can launder a weak primary if you only report the filtered subset’s returns without the skipped mass and without costs.

### Other label families

- Quantile / ordinal labels  
- Realized volatility targets  
- Event outcomes (earnings surprise)—timestamped  
- Survival / time-to-barrier continuous labels  

---

## Mathematical View

Labels are maps \(L: \text{paths}\times\text{config}\to \mathcal{Y}\). Overlap: if \(L_t\) and \(L_{t+1}\) share future path segments, \(\mathrm{Cov}(L_t,L_{t+1})\neq 0\) strongly—hence purged CV ([`purged-cv.md`](07-financial-machine-learning/purged-cv)).

Sample weights may downweight overlapping or trivial barriers—weighting schemes are RESEARCH choices to pre-register.

---

## Failure modes

1. Barriers estimated using future realized vol without causal tag  
2. Labels on adjusted prices with inconsistent feature adjustments  
3. Ignoring halted periods / gaps  
4. Meta-label reported without primary baseline  

## Feature alignment

Features at \(t\) must not encode barrier outcomes. Vertical barrier end time known only as horizon config—not as path.

## Validation

Label base rates stable enough? Era shifts? Barrier touch frequencies by regime?

## Robber Baron use case (PLANNED)

**Intent:** Declarative label configs (horizon, barriers, meta rules) producing versioned label matrices with overlap graphs for purge scheduling.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`embargo.md`](07-financial-machine-learning/embargo)  
- [`probability-forecasting.md`](07-financial-machine-learning/probability-forecasting)  
- [`../05-time-series/mean-reversion.md`](../05-time-series/mean-reversion.md)  

---

*Label the path you intend to trade—then validate as if you will.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

labels is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **labels** is submitted:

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

This page (`docs/07-financial-machine-learning/labels.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
