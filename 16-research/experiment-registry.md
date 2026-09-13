# Experiment Registry

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`experiment-tracking.md`](16-research/experiment-tracking), [`research-lineage.md`](16-research/research-lineage), [`../15-model-validation/research-output.md`](../15-model-validation/research-output.md)

---

## Simple View

The **experiment registry** is the system of record for experiments, cards, verdicts, and tiers. If it isn’t in the registry, it isn’t a Robber Baron research result.

---

## Practical View — Responsibilities

| Responsibility | Notes |
|----------------|-------|
| Identity | Mint immutable ids |
| Storage | Cards + pointers to artifacts |
| Indexing | Query by model, strategy, data, tier |
| Policy | Gate promotions |
| Audit | Access & holdout peeks |
| Export | Downstream ResearchResult packages |

> **IMPORTANT**
> Registry presence ≠ VERIFIED. Tier is separate.

### Include nulls

Rejected and null experiments remain queryable for integrity and multiplicity accounting.

---

## Mathematical View

Registry approximates the set \(\{(e_i, E_i, T_i)\}\) with integrity constraints on updates (append-only metadata; corrections via superseding nodes).

---

## Related pages

- [`../17-strategy-marketplace/model-registry.md`](../17-strategy-marketplace/model-registry.md)  
- [`../15-model-validation/verification.md`](../15-model-validation/verification.md)  

---

*The registry is memory—protect it from amnesia.*
