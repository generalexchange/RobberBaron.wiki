# Higher-Order Greeks

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Covers:** vanna, volga, charm, color, speed, zomma

---

## Simple View

First-order Greeks are incomplete when moves are large or when multiple inputs move together. **Higher-order Greeks** describe curvature and cross-effects. They are especially relevant for exotic books and for explaining P&amp;L under sticky-delta / sticky-strike regimes.

> **IMPORTANT**
> Naming a Greek does not mean Robber Baron will compute it soon. Status remains **PLANNED**. Prefer MC for large shocks.

---

## Practical View

| Greek | Sensitivity | Practical role |
|-------|-------------|----------------|
| **Vanna** | \(\partial\Delta/\partial\sigma\) or \(\partial\mathcal{V}/\partial S\) | Spot–vol cross; barrier/digital behavior |
| **Volga** (vomma) | \(\partial\mathcal{V}/\partial\sigma\) | Convexity in vol; wing risk |
| **Charm** | \(-\partial\Delta/\partial\tau\) (sign conventions vary) | Delta bleed with time |
| **Color** | \(\partial\Gamma/\partial\tau\) | Gamma decay |
| **Speed** | \(\partial\Gamma/\partial S\) | Gamma profile convexity |
| **Zomma** | \(\partial\Gamma/\partial\sigma\) | Gamma’s vol sensitivity |

```mermaid
flowchart TB
  V[V] --> D[Δ / ν / Θ]
  D --> HO[Vanna Volga Charm Color Speed Zomma]
  HO --> Explain[P&L explain / limits]
  Shock[Large joint shocks] --> MC[Monte Carlo preferred]
```

### Lab guidance

1. Document definition (analytic vs bumped) and units.  
2. For barriers, bump Greeks may need smoothing.  
3. Use higher-order maps as **diagnostics**; stress with joint \((dS,d\sigma)\) scenarios.

---

## Mathematical View

\[
\begin{aligned}
\mathrm{Vanna} &= \frac{\partial^2 V}{\partial S\,\partial\sigma},\\
\mathrm{Volga} &= \frac{\partial^2 V}{\partial \sigma^2},\\
\mathrm{Charm} &= \frac{\partial^2 V}{\partial S\,\partial t},\\
\mathrm{Color} &= \frac{\partial^2 V}{\partial S^2\,\partial t},\\
\mathrm{Speed} &= \frac{\partial^3 V}{\partial S^3},\\
\mathrm{Zomma} &= \frac{\partial^3 V}{\partial S^2\,\partial\sigma}.
\end{aligned}
\]

Second-order P&amp;L sketch including cross terms:

\[
dV \approx \cdots + \mathrm{Vanna}\,dS\,d\sigma + \tfrac{1}{2}\mathrm{Volga}\,(d\sigma)^2 + \cdots
\]

BS closed forms exist for vanillas; they are still **model-bound**.

> **RESEARCH NOTE**
> Volga/vanna hedging is a dealer technique under incomplete markets—not a Robber Baron product promise. Document as research literature context only.

---

## Related

- [greeks.md](09-options/greeks) · [vega.md](09-options/vega) · [gamma.md](09-options/gamma) · [barrier-options.md](09-options/barrier-options)  
