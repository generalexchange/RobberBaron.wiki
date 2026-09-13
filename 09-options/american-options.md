# American Options

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

An **American** option may be exercised **any time** on or before expiry (subject to exchange rules). That early-exercise right can be valuable—especially for puts on non-dividend underliers, or calls ahead of discrete dividends.

Most US equity listed options are American-style; indexes are often European—**check the contract**.

---

## Practical View

| Topic | Lab note |
|-------|----------|
| Pricing | Trees, PDE with free boundary, LS Monte Carlo |
| Exercise | Optimal policy depends on rates, dividends, vol |
| Assignment | Short American options can be assigned early |
| Research risk | Treating Americans as Europeans biases values |

```mermaid
flowchart LR
  Node[Node value] --> Cont[Continuation]
  Node --> Intr[Intrinsic]
  Cont --> Max[max]
  Intr --> Max
  Max --> V[American value]
```

> **WARNING**
> Early assignment risk on short calls around ex-dividend and on deep ITM shorts is a first-class failure mode for multi-leg structures.

### Robber Baron (PLANNED)

Strategy evaluation must include assignment/exercise policies—optimistic “held to expiry” is a disclosed assumption, not a default truth.

---

## Mathematical View

\[
V_t = \operatorname*{ess\,sup}_{\tau\in\mathcal{T}_{[t,T]}}
\mathbb{E}^{\mathbb{Q}}\!\left[ e^{-r(\tau-t)} g(S_\tau) \,\big|\,\mathcal{F}_t\right]
\]

(for constant \(r\); generalize with numeraires as needed). The **exercise region** \(\mathcal{E}\) and **continuation region** \(\mathcal{C}\) partition the state space.

---

## Related

- [early-exercise.md](09-options/early-exercise)  
- [european-options.md](09-options/european-options)  
- [binomial-trees.md](09-options/binomial-trees)  
