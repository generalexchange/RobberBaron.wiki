# Binomial Trees

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

A **binomial tree** approximates the underlying’s evolution by discrete up/down moves. Working **backward** from expiry, you compute option values by discounted risk-neutral expectation—and for American options, by taking the max with intrinsic at each node.

Trees are a classic lab tool for early exercise and for building intuition before continuous limits.

---

## Practical View

### CRR-style construction (lab)

1. Choose steps \(N\), \(\Delta t=\tau/N\).  
2. Set \(u=e^{\sigma\sqrt{\Delta t}}\), \(d=1/u\) (Cox–Ross–Rubinstein).  
3. Risk-neutral probability \(p^\star=(e^{(r-q)\Delta t}-d)/(u-d)\).  
4. Roll back: \(V=\mathrm{disc}\,(p^\star V_u+(1-p^\star)V_d)\); American: \(\max(\text{intrinsic},V)\).

```mermaid
flowchart TB
  S0[S] --> Su[Su]
  S0 --> Sd[Sd]
  Su --> Suu[Suu]
  Su --> Sud[Sud]
  Sd --> Sdu[Sdu]
  Sd --> Sdd[Sdd]
```

### Strengths / weaknesses

| Strength | Weakness |
|----------|----------|
| American exercise natural | Slow convergence for some exotics |
| Pedagogically clear | Oscillations / smile fitting awkward |
| Dividends can be grafted carefully | High \(N\) needed near barriers |

> **IMPLEMENTATION NOTE**
> A future Robber Baron tree engine should expose \(N\), day-count, dividend schedule, and convergence diagnostics (**PLANNED**).

---

## Mathematical View

### One-step price

\[
V = e^{-r\Delta t}\big(p^\star V_u + (1-p^\star)V_d\big).
\]

### American step

\[
V_n(S) = \max\big(g(S),\, e^{-r\Delta t}\mathbb{E}^{\mathbb{Q}}[V_{n+1}\mid S]\big).
\]

### Continuum limit

Under suitable scaling, CRR converges to BS for European claims. Rate of convergence is a numerical-analysis topic; Richardson extrapolation is sometimes used in labs.

> **RESEARCH NOTE**
> Trees price under \(\mathbb{Q}\). Using tree prices as strategy edge without a forecast measure is still just marking, not alpha.

---

## Related

- [american-options.md](09-options/american-options)  
- [early-exercise.md](09-options/early-exercise)  
- [black-scholes.md](09-options/black-scholes)  
- [monte-carlo-options.md](09-options/monte-carlo-options)  
