# Parallel Simulation

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Disclaimer:** Faster clouds are still clouds under your model. Throughput is not alpha.

---

## Simple View

Monte Carlo embarks embarrassingly parallel: many paths, little coupling. **Parallel simulation** splits path budgets across threads, processes, or machines, then reduces statistics. The engineering challenge is not the idea—it is **reproducibility**, RNG streams, load balance, and correct aggregation of risk functionals.

> **IMPORTANT**
> Parallelism that silently reseeds from the clock makes ResearchResults unreproducible. Robber Baron prefers deterministic stream splitting.

---

## Practical View

### Patterns

| Pattern | Notes |
|---------|-------|
| Thread pool over path chunks | Shared memory; careful RNG |
| Multiprocess workers | Isolate GIL / crashes; serialize params |
| Distributed map-reduce | Chunk paths; reduce moments / histograms |
| Nested parallelism | Outer scenarios × inner paths—avoid oversubscription |

### RNG discipline

- One global seed → leapfrog or tabulated independent streams per worker.  
- Never share a non-thread-safe PRNG without locks (prefer lock-free streams).  
- Log `(seed, stream_id, K_chunk)` per shard.  
- Bitwise reproducibility may require fixed reduction order.

```mermaid
flowchart TB
  Seed[Master seed] --> Streams[Per-worker streams]
  Streams --> W1[Worker 1 paths]
  Streams --> W2[Worker 2 paths]
  W1 --> Red[Reduce statistics]
  W2 --> Red
```

> **RESEARCH NOTE**
> Quantiles and ES need either full sample materialization, histogram sketches, or correct distributed quantile algorithms—averaging local VaRs is wrong.

> **WARNING**
> Averaging per-worker means weighted by completed paths when workers die unevenly without documenting incompleteness biases results.

---

## Mathematical View

If path contributions are IID, the pooled mean is the same as sequential MC. Variance formulas use total \(K=\sum K_w\).

For U-statistics, order statistics, and IS weights, reduction must respect the functional’s definition on the pooled sample (or use asymptotically valid sketches).

Nested estimators \(\mathbb{E}[\phi(\mathbb{E}[g\mid\theta])]\) need careful parallel allocation between outer \(\theta\) and inner paths—see multilevel MC literature for efficiency.

---

## Failure Modes

| Failure | Symptom |
|---------|---------|
| Correlated streams | Understated SE |
| Naive quantile merge | Wrong VaR/ES |
| Nondeterministic reduce | Flaky tests |
| Oversubscription | Slower than serial |
| Silent worker failure | Biased pool |

---

## How Robber Baron Might Use This (PLANNED)

- Parallel path engine on local research hardware and optional remote workers.  
- Deterministic stream assignment tied to experiment IDs.  
- Correct distributed reducers for mean, variance, histograms, ES.  
- Pair with [gpu-simulation.md](11-monte-carlo/gpu-simulation) and [monte-carlo-performance.md](11-monte-carlo/monte-carlo-performance).

Parallel speedups ≠ profitability.

---

## Related

- [gpu-simulation.md](11-monte-carlo/gpu-simulation)  
- [pseudo-random-numbers.md](11-monte-carlo/pseudo-random-numbers)  
- [monte-carlo-performance.md](11-monte-carlo/monte-carlo-performance)  
- [path-generation.md](11-monte-carlo/path-generation)  
- [confidence-intervals.md](11-monte-carlo/confidence-intervals)  
- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
