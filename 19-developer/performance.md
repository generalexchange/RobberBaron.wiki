# Performance Discipline (PLANNED)

> **Status:** PLANNED methodology  
> **As of:** documentation pass 2026-09  
>
> **No fake benchmarks.** This repository publishes **zero** engine timing claims as facts, because there is no engine to time. When measurements appear later, they must include hardware, commit, workload, and methodology.

---

## Principles

1. **Correctness before speed**  
2. **Profile before rewrite**  
3. **Measure on representative workloads**  
4. **Report variance, not only best-case**  
5. **Never market unverifiable numbers**  

---

## Planned performance workflow

```text
Identify slow research path
  → measure baseline (Python)
  → optimize algorithm / vectorization
  → re-measure
  → if still hot and stable: consider Rust
  → parity + measure again
```

---

## What to measure (when code exists)

| Workload class | Examples |
|----------------|----------|
| Feature build | Rolling stats over N symbols × T bars |
| Model inference | Batch forecast distributions |
| Monte Carlo | K paths × M steps × strategy payoff |
| Risk reduction | VaR/ES over ensembles |
| End-to-end research job | Features → validation artifact |

---

## Reporting template (mandatory later)

When publishing any benchmark:

- Commit SHA  
- Machine model, CPU/GPU, RAM, OS  
- Dependency lock hash  
- Workload parameters (paths, symbols, horizon)  
- Warmup policy  
- Statistical summary (median, p95), not a single lucky run  
- Comparison baseline  

Until those fields exist, prefer silence over invented speedups.

---

## Optimization levers (conceptual)

| Lever | Notes |
|-------|-------|
| Algorithmic complexity | Often beats micro-opts |
| Vectorization (NumPy) | First line in Python |
| Memory layout | Cache-friendly arrays for MC |
| Parallelism | Explicit; watch RNG streams |
| Rust kernels | After profiling evidence |
| GPU | Only when mapping is natural; fidelity first |

---

## Anti-patterns

- “10× faster” without methodology  
- Comparing different workloads as if identical  
- Optimizing unused code paths  
- Trading away reproducibility for noisy speed  

---

## Related docs

- [rust.md](19-developer/rust), [python.md](19-developer/python)  
- [`../11-monte-carlo/monte-carlo-performance.md`](../11-monte-carlo/monte-carlo-performance.md)  
- [`../18-compute-economics/`](../18-compute-economics/)  

---

*Performance policy for a codebase that does not yet exist to measure.*
