# Exotic Options

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron

---

## Simple View

**Exotics** are options beyond vanilla calls/puts: path-dependent, multi-asset, or with nonstandard exercise/payoff rules. They are useful as **payoff vocabulary** for research. Robber Baron does not need to “trade exotics” to use exotic-like payoff functionals in simulation.

---

## Practical View

### Zoo (non-exhaustive)

| Family | Examples |
|--------|----------|
| Path-dependent | Asian, lookback, barrier, cliquet |
| Multi-asset | Basket, rainbow, best-of/worst-of |
| Digitals | Cash-or-nothing, asset-or-nothing |
| Hybrids | Autocallables, variance-linked (structured) |

```mermaid
flowchart TB
  Vanilla[Vanillas] --> Combos[Multi-leg vanillas]
  Vanilla --> Exotics[Exotics]
  Combos --> Strat[Listed strategies]
  Exotics --> MC[Usually MC / PDE]
```

> **IMPORTANT**
> Many “exotic” risks appear inside ordinary short-premium books as **gap**, **pin**, and **liquidity** risk. Naming an exotic is optional; modeling the discontinuity is not.

### Robber Baron (PLANNED)

Prefer representing strategies as compositions of listed vanillas when that matches the investable set. Use exotic payoffs when the research question truly requires them—and mark model risk loudly.

---

## Mathematical View

Generic discounted expectation:

\[
V_t = B_t\mathbb{E}^{\mathbb{Q}}\!\left[\frac{g(S_{[0,T]},\mathbf{Z})}{B_T}\mid\mathcal{F}_t\right],
\]

where \(\mathbf{Z}\) may include other risk factors. Identification and hedging in incomplete markets are open research problems, not solved by a README.

---

## Related

- [barrier-options.md](09-options/barrier-options)  
- [payoff-functions.md](09-options/payoff-functions)  
- [../10-strategies/multi-leg-strategies.md](../10-strategies/multi-leg-strategies.md)  
