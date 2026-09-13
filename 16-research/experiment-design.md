# Experiment Design

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`hypothesis-development.md`](16-research/hypothesis-development), [`../15-model-validation/experiment-card-template.md`](../15-model-validation/experiment-card-template.md), [`../14-backtesting/walk-forward.md`](../14-backtesting/walk-forward.md)

---

## Simple View

**Experiment design** freezes the protocol: data, splits, metrics, costs, budgets, and stop rules—*before* confirmatory fishing begins.

---

## Practical View — Minimum protocol

- Dataset / snapshot ids (PIT)  
- Information-set / lag rules  
- Train–validation–test or walk-forward recipe  
- Purge / embargo  
- Primary & secondary metrics  
- Baselines  
- Cost & execution assumption ids  
- Model/strategy search space & trial budget  
- Compute budget & stop rules  
- Falsifier  

> **WARNING**
> Redesigning folds after seeing test metrics voids confirmatory status.

---

## Mathematical View

A design is a measurable protocol \(P\) inducing estimators \(\hat\Phi_P\). Changing \(P\) changes the estimand’s interpretation; lineage must fork.

---

## Robber Baron use case (PLANNED)

**Intent:** Protocol objects hashed into experiment ids; edits create children.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`deterministic-research.md`](16-research/deterministic-research)  
- [`../15-model-validation/baselines.md`](../15-model-validation/baselines.md)  

---

*Design is a contract with your future self.*
