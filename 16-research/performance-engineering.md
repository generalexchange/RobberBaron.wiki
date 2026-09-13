# Performance Engineering

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`performance-benchmarking.md`](16-research/performance-benchmarking), [`../01-architecture/python-rust-coreml.md`](../01-architecture/python-rust-coreml.md), [`../01-architecture/adr/ADR-005-rust-for-performance-sim.md`](../01-architecture/adr/ADR-005-rust-for-performance-sim.md)

---

## Simple View

**Performance engineering** makes the planned stack fast enough for honest iteration—*without* sacrificing determinism, clarity, or validation gates.

Faster wrong answers are still wrong.

---

## Practical View — Levers (intent)

| Lever | Notes |
|-------|-------|
| Algorithmic | Better estimators, VR in MC |
| Language boundary | Python research, Rust hot loops (**PLANNED**) |
| Vectorization | Careful with timing semantics |
| Caching | See [`data-caching.md`](16-research/data-caching) |
| Parallelism | Seed strategy matters |
| Precision | f32/f64 tradeoffs documented |
| Local accel | Core ML / Apple Silicon candidates — [`research-hardware.md`](16-research/research-hardware) |

> **WARNING**
> Skipping purge/embargo to “go faster” is not performance engineering.

---

## Mathematical View

Minimize compute for target SE: e.g. choose path count \(K\) so MC SE \(\sigma/\sqrt{K} \le \varepsilon\)—don’t blindly max out hardware.

---

## Related pages

- [`../11-monte-carlo/variance-reduction.md`](../11-monte-carlo/variance-reduction.md)  
- [`deterministic-research.md`](16-research/deterministic-research)  

---

*Speed serves skepticism—not the other way around.*
