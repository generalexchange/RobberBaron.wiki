# Performance Benchmarking

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`performance-engineering.md`](16-research/performance-engineering), [`research-hardware.md`](16-research/research-hardware), [`../11-monte-carlo/monte-carlo-performance.md`](../11-monte-carlo/monte-carlo-performance.md)

---

## Simple View

**Performance benchmarking** measures wall time, throughput, memory, and scaling of research computations. It is engineering evidence—not scientific alpha evidence.

> **IMPORTANT**
> Do not invent fake speedup percentages in docs. Benchmark when code exists; until then, treat targets as qualitative.

---

## Practical View

### What to measure

- Paths/sec (MC)  
- Bars/sec (backtest)  
- Train time vs size  
- Inference latency  
- Cache hit rates  
- Cost per experiment (when metering exists)

### Method

- Fixed fixture sizes  
- Warm vs cold cache noted  
- Hardware class recorded  
- Statistical repeats for noisy timings  

---

## Mathematical View

Report \(\widehat{\mathrm{time}}\) with variability; asymptotic complexity \(O(\cdot)\) claims need empirical checks.

---

## Related pages

- [`../18-compute-economics/compute-pricing.md`](../18-compute-economics/compute-pricing.md)  
- [`local-compute.md`](16-research/local-compute)  

---

*Time the machine—don’t time the fantasy.*
