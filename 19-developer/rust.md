# Rust Conventions (PLANNED)

> **Status:** PLANNED engineering conventions  
> **As of:** documentation pass 2026-09  
> **Implementation:** No `Cargo.toml`, crates, or Rust source exist in-repo yet.

---

## Role of Rust

Rust is reserved for **performance-sensitive simulation and tight numerical loops** after profiling shows Python is the bottleneck (ADR-005).

Rust is **not** a badge of seriousness. Do not rewrite exploratory research solely to claim a systems language.

---

## Planned crate boundaries (illustrative)

Paths below are **intent** and do **not** exist yet.

```text
crates/
  rb_monte_carlo/       # path generation, variance reduction kernels
  rb_options_numeric/   # pricing kernels needing speed
  rb_risk_agg/          # pathwise risk reductions
  rb_pyo3_bridge/       # Python bindings (if chosen)
```

Exact crate names will be decided at first scaffolding. Prefer small crates with clear contracts over a monolith.

---

## When to introduce Rust

Introduce a Rust module only when **all** hold:

1. A Python reference exists and is trusted for correctness  
2. Profiling identifies a hot path with meaningful wall-clock impact  
3. The algorithm is stable enough that dual maintenance is justified  
4. A parity test plan is defined (tolerances, seeds, fixtures)  

If any item is missing, keep Python.

---

## FFI / bindings (PLANNED options)

| Approach | Use when |
|----------|----------|
| PyO3 / maturin | Research notebooks and Python services need native speed |
| Pure CLI / service | Batch simulation workers with explicit IPC |
| Shared library | Narrow numeric kernels called from multiple hosts |

Document the chosen binding strategy in an ADR when first implemented.

---

## Safety and numerics

| Topic | Convention |
|-------|------------|
| Panic policy | Prefer `Result` at API boundaries; document panic conditions |
| Float policy | Match Python reference dtype unless justified |
| Parallelism | Explicit; deterministic reduction order where reproducibility matters |
| SIMD / GPU | Opt-in after baseline correctness; no fake speed claims |
| Logging | Structured logs; no secrets |

---

## Parity discipline

```text
Python reference  →  golden vectors  →  Rust implementation  →  parity tests
```

Fail the build (when CI exists) if parity drifts beyond documented epsilon without an ADR explaining intentional change.

---

## What Rust must not own

- Floppydisk data lake / vendor ingest (EXTERNAL)  
- Product UX for General.exchange (EXTERNAL)  
- Primary ML training loops (stay in Python/PyTorch/etc. unless a rare measured exception arises)  
- Secret management UX  

---

## Related docs

- [`../01-architecture/adr/ADR-005-rust-for-performance-sim.md`](../01-architecture/adr/ADR-005-rust-for-performance-sim.md)  
- [performance.md](19-developer/performance), [testing.md](19-developer/testing)  
- [`../11-monte-carlo/`](../11-monte-carlo/)  

---

*Planned Rust conventions for Robber Baron simulation kernels.*
