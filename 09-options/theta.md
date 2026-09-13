# Theta

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Theta** (\(\Theta\)) measures the sensitivity of option value to the passage of calendar/model time. Holding other inputs fixed, many long premium positions **decay**. Short premium positions often show positive theta—accompanied by negative gamma/tail risk.

---

## Practical View

| Topic | Lab note |
|-------|----------|
| Units | Per day vs per year—label it |
| Weekend theta | Markets closed; models still age \(\tau\) |
| Dividend / events | Theta interacts with known jumps in \(S\) or vol |
| Calendar spreads | Structure theta vs vol term structure |

```mermaid
flowchart LR
  Time[Clock advances] --> Theta[Θ]
  Theta --> Decay[Premium decay]
  Vol[Vol change] --> Vega[ν]
  Spot[Spot change] --> DeltaGamma[Δ / Γ]
```

> **IMPORTANT**
> Positive theta is not free money. It is usually compensation for bearing convexity / jump / gap risk.

### Robber Baron (PLANNED)

Evaluate short-premium strategies with path ensembles that include jumps and vol shocks—not theta tables alone.

---

## Mathematical View

\[
\Theta = \frac{\partial V}{\partial t}.
\]

In BS, the PDE ties \(\Theta\) to gamma and carry:

\[
\Theta + (r-q)S\Delta + \tfrac{1}{2}\sigma^2 S^2\Gamma - rV = 0
\]

(European BS form). Thus high gamma near expiry often pairs with large negative theta for long options.

---

## Related

- [gamma.md](09-options/gamma) · [expiration.md](09-options/expiration) · [greeks.md](09-options/greeks)  
