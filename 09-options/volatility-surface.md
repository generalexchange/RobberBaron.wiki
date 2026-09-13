# Volatility Surface

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

The **volatility surface** is implied volatility as a function of strike (or moneyness) and expiry:

\[
\sigma_{\mathrm{imp}}(K,T)\quad\text{or}\quad\sigma_{\mathrm{imp}}(k,T).
\]

It is the market’s compressed quote sheet. Robber Baron may use it for marking, interpolation, and scenario shocks—not as a crystal ball.

---

## Practical View

### Construction steps (lab)

1. Collect PIT option quotes for underlier \(U\) as-of \(t\).  
2. Clean: stale quotes, crossed markets, tiny sizes.  
3. Invert to IV with fixed conventions.  
4. Choose coordinates: \((K,T)\), \((k,T)\), or \((\Delta,T)\).  
5. Interpolate/extrapolate with arb-aware methods (**PLANNED**).  
6. Version the surface object with provenance.

```mermaid
flowchart TB
  Chain[PIT chain] --> Clean[Clean quotes]
  Clean --> IV[Invert to IV]
  IV --> Grid[Coordinate grid]
  Grid --> Fit[Fit / interpolate]
  Fit --> QC[Arb QC]
  QC --> Surf[Surface object]
```

### Failure modes

| Failure | Symptom |
|---------|---------|
| Calendar arb | Total variance decreases in \(T\) |
| Butterfly arb | Density negative / prices nonconvex in \(K\) |
| Leakage | Future listings used at \(t\) |
| Overfit spline | Wild wings, unstable Greeks |

> **WARNING**
> A beautiful surface fit can still be useless for strategy evaluation if bid/ask and borrow are ignored.

---

## Mathematical View

### Static no-arbitrage (European, sketch)

Let \(C(K,T)\) be undiscounted call price function (conventions vary). Roughly:

- **Butterfly:** \(\partial^2 C/\partial K^2 \ge 0\) (risk-neutral density \(\ge 0\)).  
- **Calendar:** suitable monotonicity of prices / total variance in \(T\).  
- **Vertical:** decreasing convex calls in \(K\).

Dupire local vol (under diffusion assumptions) relates the surface to a local volatility function \(\sigma_{\mathrm{loc}}(K,T)\):

\[
\sigma_{\mathrm{loc}}^2(K,T) = \frac{\partial_T C}{\tfrac{1}{2}K^2\partial_{KK}C}
\]

(up to dividend/rate adjustments). Local vol is a **representation**, not proof of the true dynamics.

### Robber Baron surface object (conceptual, PLANNED)

```text
Surface {
  asof, underlier, conventions,
  quotes[], fit_method, qc_flags,
  slices(T) -> Smile,
  shock(dSigma) -> Surface
}
```

> **IMPLEMENTATION NOTE**
> Persist fit residuals and QC flags beside the surface. Silent interpolation is how research lies to itself.

---

## Related

- [volatility-smile.md](09-options/volatility-smile)  
- [volatility-skew.md](09-options/volatility-skew)  
- [calibration.md](09-options/calibration)  
- [implied-volatility.md](09-options/implied-volatility)  
