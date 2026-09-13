# Kelly Criterion

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Kelly sizing is a theoretical growth criterion under known odds. Misestimated edges make “Kelly” a fast way to overbet fiction.

---

## Simple View

The **Kelly criterion** chooses bet fractions that maximize expected logarithmic wealth growth in repeated favorable gambles. In cartoons with known probabilities, it is elegant. In markets with estimated edges, uncertain odds, and fat tails, full Kelly is often too aggressive—and the “edge” may not exist.

Robber Baron may study Kelly-like objectives as **research baselines**, never as automatic live sizers from unverified forecasts.

> **IMPORTANT**
> Garbage edge in → aggressive Kelly out. Estimation error dominates.

---

## Practical View

### Practical cousins

| Variant | Idea |
|---------|------|
| Full Kelly | Max \(\mathbb{E}[\log W]\) |
| Fractional Kelly | Scale by \(f<1\) for estimation error |
| Drawdown-aware | Constrain path risk |
| Constrained Kelly | Leverage / concentration caps |

```mermaid
flowchart LR
  Edge[Estimated edge] --> Kelly[Kelly fraction]
  Unc[Uncertainty] --> Frac[Fractionalize]
  Kelly --> Frac
  Frac --> Size[Research size proposal]
```

### Lab notes (PLANNED)

1. Only discuss Kelly atop validated probabilistic forecasts—not point accuracy myths.  
2. Stress edge misspecification (true \(p\) lower than estimate).  
3. Compare growth criteria vs ES-constrained sizing.  
4. No docs claiming Robber Baron “uses Kelly to print wealth.”  
5. Simulation of wealth paths under wrong odds is the educational tool.

> **WARNING**
> Continuous-time Kelly lore under GBM assumptions can suggest leverage that dies under jumps.

> **RESEARCH NOTE**
> For options, “edge” must be a statement about distributions of \(\Pi\), not vibes about IV rank.

---

## Mathematical View

Binary edge: win \(b\) net odds with probability \(p\), lose stake otherwise. Kelly fraction:

\[
f^\star=\frac{bp-(1-p)}{b}.
\]

More generally, maximize \(\mathbb{E}[\log(1+f X)]\) over admissible \(f\) for return relative \(X\). Multidimensional Kelly uses optimal growth portfolios under known laws.

With estimated \(\hat p\), the realized growth can be catastrophic—hence fractional Kelly and Bayesian treatments.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Fantastical edge | Overbet |
| Ignoring tails | Ruin paths |
| Full Kelly + leverage | Volatility drag / wipeout |
| Nonstationarity | Yesterday’s \(p\) |
| Confusing research sim with advice | Governance failure |

---

## How Robber Baron Might Use This (PLANNED)

- Optional research module comparing sizing rules under \(\hat{F}\).  
- Prefer risk-constrained objectives in strategy \(\Phi\) over raw Kelly.  
- Educational case studies on estimation error.  
- Never emit live sizing advice from this doc.

Kelly mathematics ≠ profitability.

---

## Related

- [performance-ratios.md](12-risk/performance-ratios)  
- [drawdown.md](12-risk/drawdown)  
- [expected-shortfall.md](12-risk/expected-shortfall)  
- [../10-strategies/objective-functions.md](../10-strategies/objective-functions.md)  
- [risk-overview.md](12-risk/risk-overview)  
