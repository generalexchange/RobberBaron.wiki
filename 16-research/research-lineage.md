# Research Lineage

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`experiment-registry.md`](16-research/experiment-registry), [`computational-provenance.md`](16-research/computational-provenance)

---

## Simple View

**Lineage** is the parent/child graph of questions, hypotheses, protocols, and runs. It answers: *what did this idea come from, and what did we try along the way?*

---

## Practical View

### Edge types (intent)

- `refines_hypothesis`  
- `forks_protocol`  
- `rerun_with`  
- `ablates`  
- `supersedes`  
- `rejects`

Silent overwrites are forbidden for confirmatory artifacts.

> **RESEARCH NOTE**
> Lineage makes multiplicity visible—uncomfortable and necessary.

---

## Mathematical View

Lineage is a DAG \(G=(V,E)\) with nodes as immutable artifact ids. Tier policies may inspect ancestry depth and trial counts along paths.

---

## Related pages

- [`experiment-tracking.md`](16-research/experiment-tracking)  
- [`../15-model-validation/research-integrity.md`](../15-model-validation/research-integrity.md)  

---

*No orphan wins—show the family tree.*
