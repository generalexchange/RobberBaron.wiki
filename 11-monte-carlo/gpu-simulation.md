# GPU Simulation

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** GPUs accelerate arithmetic. They do not accelerate wisdom about markets.

---

## Simple View

Graphics processors shine when thousands of alike operations run together. Monte Carlo path generation and payoff evaluation often fit that pattern: **GPU simulation** maps path indices to threads, generates noise, steps SDEs, and reduces metrics on-device or via staged transfers.

Robber Baron may use GPUs for large \(K\) ensembles and grid sweeps—always with the same scientific caveats as CPU MC.

> **IMPORTANT**
> Floating-point associativity and vendor RNG differ across devices. Reproducibility policies must state device, dtype, and library versions.

---

## Practical View

### Good fits

| Workload | Why GPU helps |
|----------|---------------|
| Huge \(K\), simple SDE | Throughput bound |
| Grid of parameters × paths | Batch parallelism |
| Smooth payoff maps | Vectorized eval |
| RQMC large designs | Bandwidth-friendly |

### Awkward fits

- Highly divergent branching (complex early-exercise trees per path).  
- Tiny \(K\) (kernel launch overhead).  
- Host-side Python logic per step without batching.

```mermaid
flowchart LR
  Host[Host experiment] --> Batch[Batch params + seeds]
  Batch --> GPU[GPU kernels]
  GPU --> Red[Reduce / transfer]
  Red --> Host
```

> **RESEARCH NOTE**
> Prefer generating noise on-device with counter-based RNGs (Philox, etc.) for statistically independent streams keyed by `(seed, path_id, t)`.

> **WARNING**
> Silent `float32` accumulation for ES can skew tails. Know your dtype for risk metrics.

---

## Mathematical View

Same estimators as CPU MC; only the execution graph changes. Numerical error analysis adds:

- Reduced precision rounding.  
- Non-associative parallel reductions (non-bitwise identical sums).  
- Potential warp divergence bias if poorly written conditionals change effective algorithms.

Validation: compare GPU vs CPU on identical streams for low \(K\), then scale.

---

## Failure Modes

| Failure | Risk |
|---------|------|
| Unspecified device/dtype | Irreproducible papers |
| Host-device sync thrash | Slower than CPU |
| Wrong reduction for quantiles | Incorrect risk |
| Assuming CUDA ≡ Metal results | Portability illusion |
| VRAM overflow hacks dropping paths | Bias |

---

## How Robber Baron Might Use This (PLANNED)

- Optional GPU backend for Monte Carlo and large scenario grids (see ADR-005/006 spirit for performance stacks).  
- Deterministic counter-based RNG keyed by experiment.  
- Parity tests vs CPU reference.  
- Document hardware in ResearchResult.

GPU throughput ≠ profitability.

---

## Related

- [parallel-simulation.md](11-monte-carlo/parallel-simulation)  
- [monte-carlo-performance.md](11-monte-carlo/monte-carlo-performance)  
- [pseudo-random-numbers.md](11-monte-carlo/pseudo-random-numbers)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [../16-research/performance-engineering.md](../16-research/performance-engineering.md)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
