# Barrier Options

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Barrier options** activate or extinguish when the underlying crosses a barrier level \(B\). Common flavors: knock-out, knock-in, up/down, with or without rebates. They are path-dependent and far more sensitive to vol dynamics and monitoring frequency than vanillas.

---

## Practical View

| Flavor | Idea |
|--------|------|
| Up-and-out | Dies if \(S\) crosses above \(B\) |
| Down-and-in | Born if \(S\) crosses below \(B\) |
| Discrete monitoring | Daily fixes ≠ continuous barrier |

```mermaid
flowchart TB
  Path[Path of S] --> Hit{Barrier hit?}
  Hit -->|yes| KO[Knock out / in per contract]
  Hit -->|no| Vanilla[Terminal vanilla-like payoff]
```

### Lab pitfalls

- Continuous formula vs discrete monitoring bias.  
- Hedge instability near the barrier (delta/gamma spikes).  
- Model risk: local vol vs stochastic vol vs jumps change barrier values dramatically.

> **WARNING**
> Barrier prices are a stress test for model risk. Matching vanillas does not imply matching barriers.

### Robber Baron (PLANNED)

Evaluate barrier-like strategy constraints (stop levels, knock logic) with MC under forecast dynamics; do not rely on BS barrier closed forms as strategy truth.

---

## Mathematical View

Example: up-and-out call payoff

\[
g = (S_T-K)^+ \mathbf{1}_{\{\sup_{0\le t\le T} S_t < B\}}.
\]

Closed forms exist under GBM for some continuous barriers; generally use MC, PDE with boundary conditions, or specialized methods.

---

## Related

- [exotic-options.md](09-options/exotic-options)  
- [monte-carlo-options.md](09-options/monte-carlo-options)  
- [higher-order-greeks.md](09-options/higher-order-greeks)  
