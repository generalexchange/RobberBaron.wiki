# Delta

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Delta** (\(\Delta\)) measures how much the option value changes when the underlying moves a little. A call delta near \(1\) behaves almost like long stock; near \(0\), almost inert to tiny moves. Puts have negative delta when long.

---

## Practical View

| Topic | Notes |
|-------|-------|
| Hedge ratio | Short \(\Delta\) shares per long option (model-dependent) |
| Spot vs forward delta | FX often uses premium-adjusted / forward deltas |
| Discrete hedging | Real hedges are not continuous → residual risk |
| Pin / expiry | Delta swings violently near ATM as \(\tau\to 0\) |

```mermaid
flowchart LR
  S[Spot shock dS] --> dV[dV ≈ Δ dS]
  Model[Model] --> Delta[Δ]
  Delta --> Hedge[Hedge inventory]
```

> **IMPORTANT**
> “Delta-neutral” is model- and sticky-rule-dependent. It is not riskless.

### Robber Baron evaluation (PLANNED)

Report book \(\Delta\) under stated model **and** run Monte Carlo with unhedged / periodically hedged variants. Do not equate delta-neutrality with flat P&amp;L distributions.

---

## Mathematical View

\[
\Delta = \frac{\partial V}{\partial S}.
\]

Black–Scholes call/put (dividend yield \(q\)):

\[
\Delta_{\mathrm{call}} = e^{-q\tau}N(d_1),\qquad
\Delta_{\mathrm{put}} = e^{-q\tau}\big(N(d_1)-1\big).
\]

Dual delta / strike derivatives appear in density extraction: \(\partial C/\partial K = -e^{-r\tau}N(d_2)\) (European BS).

> **RESEARCH NOTE**
> Digital and barrier contracts have discontinuous deltas; bump Greeks can be unstable—prefer careful smoothing or pathwise/LR methods in MC.

---

## Related

- [gamma.md](09-options/gamma) · [greeks.md](09-options/greeks) · [black-scholes.md](09-options/black-scholes)  
