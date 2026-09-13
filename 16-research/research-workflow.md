# Research Workflow

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../00-overview/research-methodology.md`](../00-overview/research-methodology.md), [`hypothesis-development.md`](16-research/hypothesis-development), [`experiment-registry.md`](16-research/experiment-registry)

---

## Simple View

Robber Baron’s research workflow maps **OBSERVE → LEARN → SIMULATE → EVALUATE** onto durable artifacts: questions, hypotheses, protocols, runs, validations, and ResearchResults.

```mermaid
flowchart LR
  Q[Question] --> H[Hypothesis]
  H --> D[Design]
  D --> B[Baselines]
  B --> X[Execute]
  X --> V[Validate]
  V --> A[Archive]
  A --> Dec[Decide]
  Dec -->|revise| H
```

> **IMPORTANT**
> Skipping Design and Baselines produces tinkering logs, not research results.

---

## Practical View

| Stage | Primary artifact |
|-------|------------------|
| Question | Entry in [`research-questions.md`](16-research/research-questions) style |
| Hypothesis | Hypothesis block on experiment card |
| Design | Protocol hash |
| Execute | Run records + provenance |
| Validate | Verdict + tier proposal |
| Archive | Immutable bundle |
| Decide | accept / reject / park / revise |

Operational details: tracking ([`experiment-tracking.md`](16-research/experiment-tracking)), notebooks ([`research-notebooks.md`](16-research/research-notebooks)), lineage ([`research-lineage.md`](16-research/research-lineage)).

---

## Mathematical View

Workflow is a state machine over claims \(C_t\) with transitions gated by predicates \(g_j\) from the validation framework. Illegal transitions (e.g., promote without OOS) are rejected by policy \(\mathcal{P}_v\).

---

## Robber Baron use case (PLANNED)

**Intent:** Orchestrator enforces stage gates; humans can still explore in sandbox with UNVERIFIED tier.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../15-model-validation/validation-framework.md`](../15-model-validation/validation-framework.md)  
- [`research-disclaimer.md`](16-research/research-disclaimer)  

---

*Stage-gate the claim—don’t stage-gate curiosity.*
