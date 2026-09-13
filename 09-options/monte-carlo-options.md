# Monte Carlo for Options

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Companion:** [../11-monte-carlo/](../11-monte-carlo/) for the general simulation stack.

---

## Simple View

**Monte Carlo (MC)** prices or evaluates options by simulating many underlying paths, computing the payoff on each path, and averaging (with discounting under \(\mathbb{Q}\) for pricing). It shines for **path-dependent** and **multi-asset** claims where trees/PDEs struggle.

In Robber Baron, MC is also the bridge from **forecast distributions** to **strategy P&amp;L ensembles**—a related but distinct use from risk-neutral pricing.

---

## Practical View

### Pricing sketch (lab)

1. Specify dynamics under \(\mathbb{Q}\) (GBM, Heston, jumps, …).  
2. Simulate \(K\) paths \(\{S^{(k)}_{t_j}\}\).  
3. Compute payoff \(g^{(k)}\); discount; average.  
4. Report standard error, not just the mean.  
5. Apply variance reduction when justified (see [../11-monte-carlo/variance-reduction.md](../11-monte-carlo/variance-reduction.md)).

```mermaid
flowchart LR
  Dyn[Dynamics] --> Paths[Simulate paths]
  Paths --> Pay[Payoff g]
  Pay --> Avg[Discounted average]
  Avg --> SE[Std error / CI]
```

### American options caveat

Naive MC does **not** handle early exercise well. Longstaff–Schwartz regression MC and related methods are research topics (**PLANNED** if pursued). Trees/PDE may be preferable for vanilla Americans.

### Strategy evaluation vs pricing

| Mode | Measure | Output |
|------|---------|--------|
| Pricing | \(\mathbb{Q}\) | Model value / Greeks |
| Strategy research | Forecast \(\hat{\mathbb{P}}\) | P&amp;L distribution, risk scores |

> **IMPORTANT**
> Mixing undiscounted \(\mathbb{P}\)-payoffs with \(\mathbb{Q}\)-prices in one “edge” number without a coherent mapping is invalid research.

---

## Mathematical View

### European estimator

\[
\hat{V}_K = \frac{1}{K}\sum_{k=1}^{K} e^{-r\tau} g\!\left(S^{(k)}_{[0,T]}\right),
\]

with \(\mathrm{SE}=\widehat{\mathrm{std}}/\sqrt{K}\) under IID sampling.

### Pathwise / likelihood-ratio Greeks

Differentiating under the path measure yields delta/vega estimators; discontinuous payoffs need smoothing or LR methods.

### Convergence

MC error typically \(O(K^{-1/2})\) (plain MC). Quasi-MC can improve effective rates for suitable integrands ([../11-monte-carlo/quasi-monte-carlo.md](../11-monte-carlo/quasi-monte-carlo.md)).

> **RESEARCH NOTE**
> Verification that an MC pricer matches BS for a European call is a **unit test**, not evidence of profitability.

---

## Related

- [../11-monte-carlo/monte-carlo-overview.md](../11-monte-carlo/monte-carlo-overview.md)  
- [../11-monte-carlo/ml-monte-carlo.md](../11-monte-carlo/ml-monte-carlo.md)  
- [barrier-options.md](09-options/barrier-options)  
- [american-options.md](09-options/american-options)  
