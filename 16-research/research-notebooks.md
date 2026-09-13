# Research Notebooks

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`research-workflow.md`](16-research/research-workflow), [`deterministic-research.md`](16-research/deterministic-research), [`../14-backtesting/vectorized-backtesting.md`](../14-backtesting/vectorized-backtesting.md)

---

## Simple View

Notebooks are for **exploration and exposition**. Confirmatory claims require exported protocols and registry runs—not a lone `.ipynb` with ambient state.

---

## Practical View — Norms

| Do | Don’t |
|----|-------|
| Clear top-to-bottom restart | Rely on out-of-order cells |
| Pin data snapshot ids | Pull “latest” silently |
| Export configs to files | Hide params in markdown only |
| Label exploratory vs confirmatory | Paste vault results back into tuning |
| Show cost assumptions | Present gross curves as final |

> **WARNING**
> A notebook screenshot is not a ResearchResult.

Promotion path: notebook → scripted experiment → validation → card.

---

## Mathematical View

Notebook execution defines an unordered (often) operator composition; confirmatory research requires a linearized, hashed DAG of transforms.

---

## Related pages

- [`../15-model-validation/experiment-card-template.md`](../15-model-validation/experiment-card-template.md)  
- [`local-compute.md`](16-research/local-compute)  

---

*Explore in notebooks; decide in the registry.*
