# Testing (PLANNED — No Tests Yet)

> **STATUS: No automated tests exist in this repository yet.**  
> **As of:** documentation pass 2026-09  
>
> There is no `tests/` tree, no CI workflow running pytest/cargo test, and no golden-file fixtures for the engine. This page defines **planned test categories** so future scaffolding is intentional.

---

## Current reality

| Layer | Present? |
|-------|----------|
| Unit tests | No |
| Integration tests | No |
| Property / fuzz tests | No |
| Parity tests (Python ↔ Rust / Core ML) | No |
| Load / performance tests | No |
| UI / end-to-end product tests | Out of scope for this engine repo |

---

## Planned test categories

### 1. Unit tests

- Pure functions: payoffs, greeks helpers, feature transforms, risk reductions  
- Fast, deterministic, no network  

### 2. Property-based tests

- Invariants: put-call parity under stated assumptions, probability bounds in [0, 1], monotonicities where theoretically required  
- Libraries like Hypothesis (Python) when introduced  

### 3. Golden-vector / snapshot tests

- Fixed seeds → fixed outputs within epsilon  
- Protects against silent numerical regressions  

### 4. Leakage / point-in-time tests

- Join logic must fail or drop when future data is requested as-of past time  
- Survivorship filters behave as documented  

### 5. Parity tests

- Python reference vs Rust kernels  
- Python reference vs Core ML conversions  
- Document tolerances; never “close enough” without numbers  

### 6. Integration tests (contract-level)

- Floppydisk adapter fakes / recorded fixtures (EXTERNAL boundary)  
- API handlers once APIs exist  
- No dependency on live vendor credentials in default CI  

### 7. Validation methodology tests

- Walk-forward splitters, purge/embargo helpers  
- Ensure “perfect backtest” failure modes are detectable in fixtures (see case studies)  

### 8. Performance smoke (not fake benchmarks)

- Track wall-clock on fixed workloads in CI as **smoke**, not marketing numbers  
- Publish benchmarks only with methodology, hardware, and commit hash  

---

## Fixture principles (PLANNED)

| Principle | Why |
|-----------|-----|
| Tiny synthetic markets | Fast, license-clean |
| Explicit calendars | Avoid holiday surprises |
| Documented generator seeds | Reproducibility |
| No customer production dumps in git | Privacy / legal |

---

## Definition of done for a numerical PR (future)

1. Tests added or updated for the change  
2. Reference docstring states assumptions  
3. If acceleration path touched: parity green  
4. No new secret material  
5. Docs status labels updated if behavior changes intent  

---

## Related docs

- [quality-gates.md](19-developer/quality-gates)  
- [performance.md](19-developer/performance)  
- [`../20-case-studies/the-perfect-backtest.md`](../20-case-studies/the-perfect-backtest.md)  
- [`../15-model-validation/`](../15-model-validation/)  

---

*Planned test taxonomy. The suite itself does not exist yet.*
