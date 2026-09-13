# Portfolio Engine

> **Status:** PLANNED  
> **Brand:** Robber Baron  
> **Code:** None. Conceptual design only.

---

## Simple View

The **portfolio engine** aggregates positions, applies construction/optimization rules, and hands joint exposures to Monte Carlo and risk. It is a research computation layer—not a brokerage account.

> **IMPORTANT**
> Proposed design may eventually distinguish evaluation contexts, but this doc does **not** invent shipping LIVE/DEMO/RESEARCH product modes. If modes appear later, label them as proposed design and keep research integrity identical across them.

---

## Practical View

### Planned responsibilities

| Responsibility | Notes |
|----------------|-------|
| Position book | Canonical holdings + pending intents |
| Construction | Map scored strategies → target book |
| Constraints | Capital, gross/net, factors, liquidity |
| Joint simulation | Dependence across names |
| Output | Portfolio ResearchResult artifacts |

```mermaid
flowchart TB
  Cand[Scored strategy candidates] --> Cons[Construction rules]
  Cons --> Book[Target portfolio]
  Book --> MC[Joint Monte Carlo]
  MC --> Risk[Portfolio risk]
  Risk --> Result[ResearchResult]
```

### Proposed design note (optional future)

A future product might expose separate **evaluation profiles** (e.g., stricter costs, different capital). That is **proposed design**, not implemented—and must not weaken validation requirements.

---

## Mathematical View

Book \(w\in\mathcal{W}\) feasible set. Objective \(\Phi\) on the law of \(\Pi(w)\) under \(\hat{\mathbb{P}}\):

\[
w^\star \in \arg\max_{w\in\mathcal{W}} \Phi\big(\mathcal{L}(\Pi(w))\big).
\]

---

## Related

- [position-model.md](13-portfolio/position-model)  
- [portfolio-construction.md](13-portfolio/portfolio-construction)  
- [../10-strategies/strategy-engine.md](../10-strategies/strategy-engine.md)  
