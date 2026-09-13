# Portfolio Construction

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Portfolio construction** turns a set of scored strategy candidates into a feasible book: sizes, diversification, and constraints. It is where multiple-testing and concentration sins become visible.

---

## Practical View

### Steps (lab)

1. Start from ranked candidates under \(\Phi\).  
2. Apply hard constraints (liquidity, capital, issuer).  
3. Size with conservative rules (equal risk, inverse vol, fractional Kelly research—**not** recommendations).  
4. Check factor / sector concentrations.  
5. Re-run joint MC on the combined book (interactions matter!).

```mermaid
flowchart TB
  Rank[Ranked π] --> Size[Sizing]
  Size --> Constr[Constraints]
  Constr --> Joint[Joint MC]
  Joint --> Accept[Accept / revise]
```

> **IMPORTANT**
> Sum of individually “good” strategies can be a terrible portfolio (hidden correlation).

---

## Mathematical View

\[
\max_{w}\,\Phi(w)\quad\mathrm{s.t.}\quad
\mathbf{A}w \le b,\quad
\|w\|_1 \le G,\quad
w\in\mathcal{W}.
\]

Integer contract constraints make this a mixed-integer problem—heuristics acceptable if disclosed.

---

## Related

- [optimization.md](13-portfolio/optimization)  
- [../12-risk/portfolio-risk.md](../12-risk/portfolio-risk.md)  
