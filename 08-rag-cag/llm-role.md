# LLM Role in Robber Baron

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**. Binding product intent even before code exists.
>
> Brand: **Robber Baron**. Companions: [`rag.md`](08-rag-cag/rag), [`cag.md`](08-rag-cag/cag), [`financial-context.md`](08-rag-cag/financial-context), [`research-context.md`](08-rag-cag/research-context), [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md), [`../00-overview/philosophy.md`](../00-overview/philosophy.md).

---

## Simple View

Large language models are **assistive instruments**: they help retrieve, summarize, draft, and critique under citation constraints. They are **not** numerical oracles. They do not authoritatively price securities, invent Sharpes, or issue trade instructions that bypass quantitative validation.

> **IMPORTANT**
> If a number matters, it must come from a quantitative pipeline (forecast, Monte Carlo, risk, accounting identities)—or be quoted from a retrieved primary source with citation. LLMs must not freestyle market mathematics.

---

## Practical View — Allowed roles (PLANNED)

| Role | OK? | Notes |
|------|-----|-------|
| Summarize retrieved filings | Yes | With citations |
| Draft research narratives from archived metrics | Yes | Metrics injected, not invented |
| Explain a model card in plain language | Yes | Bound to card fields |
| Suggest hypotheses | Yes | Marked speculative |
| Retrieve similar past incidents | Yes | Via RAG/similarity |
| Invent forecasts / Greeks / P&L | **No** | |
| Override risk limits in prose | **No** | |
| Claim causal proof from vibes | **No** | |

### UX copy rules

- Label assists as assists  
- Show citations  
- Block responses that contain unsupported numeric market claims (heuristic detectors **PLANNED**)  
- Separate “quant output” panels from “language assist” panels  

---

## Practical View — Failure modes

1. Hallucinated citations  
2. Quiet numeric fabrication  
3. Prompt injection via malicious documents  
4. User trust transfer (“the AI said buy”)  
5. Training leakage of confidential research into prompts without policy  

---

## Mathematical View

An LLM defines a conditional distribution over tokens \(p_\psi(\cdot\mid \text{prompt})\). This is not a calibrated physical measure over returns. Mapping token probabilities to \(P(R_{t+1}>0\mid\mathcal{I}_t)\) without a dedicated probabilistic forecast model is category error.

---

## Robber Baron use case (PLANNED)

**Intent:** LLM layer wraps RAG/CAG for humans and for narrative fields in research archives; quant engines remain authoritative for numbers; ADR-008 preserved.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`retrieval-evaluation.md`](08-rag-cag/retrieval-evaluation)  
- [`../07-financial-machine-learning/causality-vs-prediction.md`](../07-financial-machine-learning/causality-vs-prediction.md)  

---

*Language assists. Numbers compute. Authority stays with validation.*

<!-- SUBSTANTIVE_EXPANSION -->

---

## Extended Simple Level

llm role is easy to underestimate because it sounds like process rather than math. In Robber Baron it is load-bearing: without this discipline, every fancy model becomes a story generator.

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

When a research result involving **llm role** is submitted:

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

This page (`docs/08-rag-cag/llm-role.md`) should be treated as binding RESEARCH intent for future Robber Baron software gates.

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
