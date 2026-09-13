# Core ML Conventions (PLANNED)

> **Status:** PLANNED / proposed local-deploy path (ADR-006)  
> **As of:** documentation pass 2026-09  
> **Implementation:** No Core ML models, conversion scripts, or Apple-target CI exist in-repo yet.

---

## Role of Core ML

Core ML is a **deployment target** for selected trained models that need local/on-device inference—not the training system of record and not the Monte Carlo / risk engine.

Training and research remain Python-centered. Conversion happens only when:

1. Product need for local inference is real  
2. Model graph is Core ML–compatible (or can be made so)  
3. Fidelity gates against the Python reference pass  

---

## What belongs on-device vs server

| Candidate | On-device (Core ML)? | Rationale |
|-----------|---------------------|-----------|
| Compact forecast heads | Maybe | Latency / privacy / offline demos |
| Large foundation models | Usually no | Size, ops, update cadence |
| Full Monte Carlo ensembles | No | Compute shape; keep server/Rust |
| Portfolio risk aggregation | Rarely | Path volume and data gravity |
| Feature builders needing full history | Usually no | Data dependencies |

---

## Planned conversion workflow

```mermaid
flowchart LR
  TR[Train in Python] --> EXP[Export intermediate]
  EXP --> CV[Convert to Core ML]
  CV --> FID[Fidelity suite]
  FID -->|pass| SHIP[Versioned .mlmodel / .mlpackage]
  FID -->|fail| FIX[Fix graph / ops / calibration]
```

Illustrative artifact names only—**no** conversion pipeline exists yet.

---

## Fidelity gates (PLANNED)

| Gate | Intent |
|------|--------|
| Shape parity | Inputs/outputs match contract |
| Numeric parity | Agreement within documented tolerances on golden batches |
| Calibration check | Probabilistic outputs remain usable after conversion |
| Performance smoke | Runs on target hardware without claiming fake benchmarks |
| Provenance | Link model card → training run → data as-of |

---

## Anti-patterns

- Converting “because Apple Silicon” without a product path  
- Skipping parity tests  
- Treating Core ML export as a substitute for validation discipline  
- Shipping models trained with leakage just because conversion succeeded  

---

## Related docs

- [`../01-architecture/adr/ADR-006-coreml-local-deploy.md`](../01-architecture/adr/ADR-006-coreml-local-deploy.md)  
- [python.md](19-developer/python), [quality-gates.md](19-developer/quality-gates)  
- [`../07-financial-machine-learning/`](../07-financial-machine-learning/)  

---

*Planned Core ML conventions for Robber Baron local inference.*
