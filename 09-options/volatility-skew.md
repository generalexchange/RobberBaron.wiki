# Volatility Skew

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Skew** refers to **asymmetric** implied vols across strikes—commonly, equity index markets where downside (low \(K\)) IV exceeds upside IV. Skew is often summarized by a slope metric between two deltas or two moneyness points.

Skew is a market state variable for research; it is not a directive to “always buy puts.”

---

## Practical View

### Common skew metrics

| Metric | Idea |
|--------|------|
| 25Δ risk reversal | IV(25Δ put) − IV(25Δ call) (sign conventions vary) |
| 90–110 skew | \(\sigma(K=0.9F)-\sigma(K=1.1F)\) |
| ATM slope | \(\partial\sigma/\partial k\) at \(k=0\) |

```mermaid
flowchart LR
  PutWing[Put wing IV] --> Skew[Skew metric]
  CallWing[Call wing IV] --> Skew
  Skew --> Stress[Scenario shocks PLANNED]
```

### Lab uses in Robber Baron (PLANNED)

- Feature candidate for vol-regime models (with leakage controls).  
- Scenario axis: steepen/flatten skew, reprice structures.  
- Diagnostic: does a candidate dynamics produce realistic skew?

> **WARNING**
> Historical “skew mean reversion” backtests are famous for overfitting and for ignoring hedging costs. Treat as hypotheses under validation discipline.

---

## Mathematical View

### Local slope

\[
\mathrm{skew}(T) := \left.\frac{\partial \sigma_{\mathrm{imp}}(k,T)}{\partial k}\right|_{k=0}.
\]

### Sticky-strike vs sticky-delta

When spot moves, how the surface moves is a modeling choice:

- **Sticky strike:** \(\sigma(K)\) fixed as \(S\) moves.  
- **Sticky delta:** \(\sigma(\Delta)\) fixed as \(S\) moves.

Greek P&amp;L attribution depends on the sticky rule. Robber Baron risk reports must state the rule (**PLANNED**).

### Skew and risk-neutral skewness

A negatively skewed risk-neutral density tends to lift OTM put IVs relative to OTM calls. The mapping is model-dependent; do not equate one RR quote with a unique skewness number without assumptions.

> **RESEARCH NOTE**
> Distinguishing **risk-neutral skew** (from options) and **real-world return skew** (from historical/\(\hat{\mathbb{P}}\)) is mandatory in writeups.

---

## Related

- [volatility-smile.md](09-options/volatility-smile)  
- [volatility-surface.md](09-options/volatility-surface)  
- [risk-neutral-vs-real-world.md](09-options/risk-neutral-vs-real-world)  
