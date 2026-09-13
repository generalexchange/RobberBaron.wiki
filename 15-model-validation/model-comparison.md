# Model Comparison

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`baselines.md`](15-model-validation/baselines), [`statistical-significance.md`](15-model-validation/statistical-significance), [`model-complexity.md`](15-model-validation/model-complexity)

---

## Simple View

**Model comparison** ranks or tests candidates under a shared protocol so differences reflect models—not hidden changes in data, costs, or metrics.

---

## Practical View

### Fair comparison rules

1. Same data snapshots and PIT rules  
2. Same loss / score orientation  
3. Same validation folds  
4. Account for multiplicity across candidates  
5. Prefer nested evaluation when selecting winners  
6. Report complexity alongside skill  

> **WARNING**
> Comparing a heavily tuned model to an untuned baseline is an unfair fight unless the tuning budget is part of the story.

### Outputs

- Pairwise skill deltas with uncertainty  
- Win-rate across folds  
- Complexity-adjusted rankings (policy versioned)  

---

## Mathematical View

Diebold–Mariano-type tests, reality check / SPA-style multiple model tests, and cross-validated score differences are candidate tools. Choice will be versioned in implementation—docs must not invent a single mandatory p-value cutoff as eternal truth.

---

## Robber Baron use case (PLANNED)

**Intent:** Comparison reports are first-class registry objects linking candidate model cards.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`../16-research/experiment-comparison.md`](../16-research/experiment-comparison.md)  
- [`verification.md`](15-model-validation/verification)  

---

*Same protocol, then compare—else you compare theater sets.*
