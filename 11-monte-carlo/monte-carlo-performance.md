# Monte Carlo Performance

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Faster simulation shortens the lab loop. It does not shorten the distance to a real edge.

---

## Simple View

**Monte Carlo performance** is the engineering of getting enough trustworthy samples per watt, second, and researcher-hour. It spans algorithm choice (variance reduction, QMC), discretization, parallel/GPU execution, memory layout, and avoiding accidental \(O(K^2)\) reductions.

Robber Baron cares because sluggish ensembles tempt people to undersample tails—the exact place strategy risk lives.

> **IMPORTANT**
> Optimize for **work-normalized error** on the metrics you report (including ES), not for path-count vanity on means alone.

---

## Practical View

### Bottleneck checklist

| Bottleneck | Symptoms | Levers |
|------------|----------|--------|
| RNG + transforms | Hot profiles in Gaussian gen | Counter RNG, batch transforms |
| SDE stepping | Dominates for fine grids | Exact schemes, coarser justified grids |
| Payoff / greeks bumps | Many reval per path | Adjoint / pathwise where valid |
| Reductions | Sync stalls | Fused kernels, sketch structures |
| Host-device chatter | GPU idle | Batch on-device |

```mermaid
flowchart LR
  Algo[Algorithmic VR / QMC] --> LessK[Fewer paths for target SE]
  Impl[Parallel / GPU / memory] --> MoreThru[More paths per second]
  LessK --> Eff[Lower error per joule]
  MoreThru --> Eff
```

### Lab performance policy (PLANNED)

1. Profile before rewriting.  
2. Fix statistical efficiency first (VR targeting the functional).  
3. Then parallelize with deterministic streams.  
4. Benchmark with fixed seeds and reported metrics (paths/s, SE, ESS).  
5. Never sacrifice reproducibility for a microbenchmark win in research mode.

> **RESEARCH NOTE**
> Multilevel Monte Carlo (MLMC) can beat single-level grids on weak error vs cost for SDE expectations—candidate research backlog item.

> **WARNING**
> Caching “representative paths” and reusing them across incompatible parameter changes creates silent wrong answers faster.

---

## Mathematical View

Efficiency \(\propto 1/(\mathrm{Var}\times\mathrm{Cost})\). Variance reduction that halves variance at \(<2\times\) cost wins; GPU that \(10\times\) throughput at same variance wins; both together compound.

For bias \(\mathrm{Bias}(\Delta t)\) and MC variance \(V/K\), total MSE \(\approx B(\Delta t)^2+V/K\). Optimal allocation of compute across refining \(\Delta t\) and increasing \(K\) beats naively maximizing \(K\) on a coarse grid when bias dominates.

---

## Failure Modes

| Failure | Cost |
|---------|------|
| Tuning only mean SE | Terrible ES performance |
| Nondeterministic “fast” mode | Irreproducible papers |
| Over-fine \(\Delta t\), tiny \(K\) | Bias theater |
| Premature GPU | Complexity without gain |
| Ignoring memory | Thrashing kills throughput |

---

## How Robber Baron Might Use This (PLANNED)

- Performance budgets on research hardware documented in experiment cards.  
- Shared benchmarks: GBM call, barrier, strategy ES—compare backends.  
- Integrate [parallel-simulation.md](11-monte-carlo/parallel-simulation), [gpu-simulation.md](11-monte-carlo/gpu-simulation), [variance-reduction.md](11-monte-carlo/variance-reduction).  
- Treat speed as enabling deeper validation, not as a product claim.

High paths/sec ≠ profitability.

---

## Related

- [parallel-simulation.md](11-monte-carlo/parallel-simulation)  
- [gpu-simulation.md](11-monte-carlo/gpu-simulation)  
- [variance-reduction.md](11-monte-carlo/variance-reduction)  
- [convergence.md](11-monte-carlo/convergence)  
- [../16-research/performance-engineering.md](../16-research/performance-engineering.md)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
