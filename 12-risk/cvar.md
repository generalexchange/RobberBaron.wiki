# Conditional Value-at-Risk (CVaR)

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** CVaR/ES averages tail losses under a model. It does not bound live disasters.

---

## Simple View

**CVaR** (often used interchangeably with **Expected Shortfall** in practice—see [expected-shortfall.md](12-risk/expected-shortfall)) looks beyond the VaR gate: given that you are in the bad \(\alpha\)-tail, what is the average loss?

If VaR is the fence at the cliff’s edge, CVaR asks how deep the ravine is on average once you fall past the fence.

> **IMPORTANT**
> Naming varies across vendors (“CVaR”, “ES”, “AVaR”, “TCE”). Robber Baron docs should define the exact functional used in code.

---

## Practical View

### Why CVaR in strategy research

| Property | Research relevance |
|----------|-------------------|
| Tail sensitivity | Short-premium strategies |
| Often coherent | Cleaner aggregation stories than VaR |
| Optimization-friendly | Rockafellar–Uryasev representations |
| Needs more data/paths | Don’t estimate on \(K=500\) casually |

```mermaid
flowchart LR
  Dist[Loss law] --> VaR[VaR gate]
  Dist --> Tail[Tail conditional]
  Tail --> CVaR[CVaR / ES]
```

### Lab notes (PLANNED)

1. Align definition with ES module to avoid double implementations.  
2. Use MC or bootstrap; report \(K\) and \(\alpha\).  
3. Compare CVaR across strategies under the **same** \(\hat{F}\).  
4. Stress jumps/vol; CVaR moves when the ravine deepens.

> **WARNING**
> Optimizing CVaR in-sample without purge/embargo is still overfitting—coherence doesn’t block data snooping.

> **RESEARCH NOTE**
> Historical CVaR on quiet decades understates crash regimes. Pair with [stress-testing.md](12-risk/stress-testing).

---

## Mathematical View

For continuous losses, commonly

\[
\mathrm{CVaR}_{\alpha}(L)=\mathbb{E}[L\mid L\ge\mathrm{VaR}_{\alpha}(L)].
\]

More careful definitions use tail integrals to handle atoms:

\[
\mathrm{ES}_{\alpha}(L)=\frac{1}{\alpha}\int_{0}^{\alpha}\mathrm{VaR}_{u}(L)\,du
\]

(with conventions on the dummy variable—match your code). Rockafellar–Uryasev:

\[
\mathrm{CVaR}_{\alpha}(L)=\min_{z\in\mathbb{R}}\Big\{z+\frac{1}{\alpha}\mathbb{E}[(L-z)^+]\Big\}.
\]

Useful for portfolio optimization research under linear scenarios.

---

## Failure Modes

| Failure | Issue |
|---------|-------|
| Tiny tail sample | Noisy CVaR |
| Conflating names | Wrong comparisons |
| Only historical calm | False comfort |
| Optimizing vs reporting sample | Leakage |
| Ignoring liquidity | Unachievable exits in the tail |

---

## How Robber Baron Might Use This (PLANNED)

- Primary tail score for ranking strategy hypotheses under forecast ensembles.  
- Share implementation with [expected-shortfall.md](12-risk/expected-shortfall) explicitly.  
- Combine with drawdown and scenario breaches.  
- No profitability claims from low CVaR tables.

Low model CVaR ≠ profitability.

---

## Related

- [expected-shortfall.md](12-risk/expected-shortfall)  
- [var.md](12-risk/var)  
- [tail-risk.md](12-risk/tail-risk)  
- [../11-monte-carlo/importance-sampling.md](../11-monte-carlo/importance-sampling.md)  
- [risk-overview.md](12-risk/risk-overview)  
