# Gamma

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Gamma** (\(\Gamma\)) measures how fast **delta** changes as the underlying moves. High gamma means the delta hedge must be adjusted aggressively. Long vanilla options are typically long gamma; short vanillas are short gamma.

---

## Practical View

| Long gamma | Short gamma |
|------------|-------------|
| Benefits from large realized moves (if hedged / marked consistently) | Benefits from quiet markets + collected premium |
| Pays theta (often) | Earns theta (often) |
| Hedging buys high / sells low in trendless whipsaws? — path dependent | Hedging can amplify losses in trends |

> **WARNING**
> “Long gamma = print money in volatility” is folklore. Discrete hedging, spreads, and gaps break the slogan.

```mermaid
flowchart LR
  Move[Large spot move] --> Gamma[Γ exposure]
  Gamma --> Rehedge[Rehedge need]
  Rehedge --> Costs[Trading costs + slip]
```

### Lab metrics (PLANNED)

- Gamma profile vs \(S\) and \(\tau\).  
- Dollar gamma \(\tfrac{1}{2}\Gamma S^2\).  
- MC distribution of hedge error under forecast dynamics.

---

## Mathematical View

\[
\Gamma = \frac{\partial^2 V}{\partial S^2} = \frac{\partial \Delta}{\partial S}.
\]

BS European call/put share:

\[
\Gamma = e^{-q\tau}\frac{n(d_1)}{S\sigma\sqrt{\tau}},
\]

where \(n\) is the standard normal density. Gamma → 0 for deep ITM/OTM; peaks near ATM as \(\tau\) shrinks (with care at \(\tau=0\)).

Cash-gamma / “gamma P&amp;L” sketch over \(dt\):

\[
\frac{1}{2}\Gamma S^2 \sigma_{\mathrm{realized}}^2 dt
\]

versus what was “paid for” via implied—again, an approximation under assumptions.

---

## Related

- [delta.md](09-options/delta) · [theta.md](09-options/theta) · [vega.md](09-options/vega)  
