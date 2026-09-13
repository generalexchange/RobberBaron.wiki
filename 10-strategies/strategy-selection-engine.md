# Strategy Selection Engine

> **Status:** PLANNED  
> **Brand:** Robber Baron

---

## Simple View

The **strategy selection engine** generates eligible candidates from templates + forecast + chain constraints, then ranks them with risk-aware scores. It is a search + filter + score pipeline—not an autonomous trader.

---

## Practical View

### Stages (PLANNED)

1. **Template expand:** verticals, condors, hedges, etc.  
2. **Liquidity filter:** width, OI, size rules.  
3. **Capital / margin filter.**  
4. **Greek / exposure caps** (optional).  
5. **MC evaluate** survivors.  
6. **Score + constrain**; emit ranked ResearchResult entries.

```mermaid
flowchart TB
  T[Templates] --> E[Expand on PIT chain]
  F[Forecast] --> E
  E --> Filt[Filters]
  Filt --> MC[MC evaluate]
  MC --> Rank[Score under Φ]
  Rank --> Out[Ranked candidates]
```

> **IMPORTANT**
> Generating many candidates multiplies multiple-testing risk. Selection protocols need penalties, holdouts, or pre-registration discipline.

---

## Mathematical View

\[
\mathcal{C}_0 = \mathrm{Expand}(\mathcal{T},\mathrm{Chain}_t),\quad
\mathcal{C}_1 = \{ \pi\in\mathcal{C}_0 : \mathrm{Feasible}(\pi)\},
\]

\[
s(\pi)=\Phi(\mathrm{MC}(\hat{F},\pi)),\quad
\mathcal{C}^\star = \mathrm{TopM}\{\pi\in\mathcal{C}_1: R(\pi)\in\mathcal{A}\}.
\]

---

## Related

- [strategy-engine.md](10-strategies/strategy-engine)  
- [objective-functions.md](10-strategies/objective-functions)  
- [ml-to-strategy-selection.md](10-strategies/ml-to-strategy-selection)  
