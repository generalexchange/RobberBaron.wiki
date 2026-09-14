# Data Lineage

> **Attribution:** Robber Baron research implementations; Institutional methodologies  
> **Status:** PLANNED  
> **Brand:** Robber Baron  
> **Cross-links:** [`temporal-correctness.md`](temporal-correctness), [`../02-floppydisk/data-layer.md`](02-floppydisk/data-layer), [`../16-research/research-lineage.md`](16-research/research-lineage)

---

## Executive Summary

**Data lineage** records the **directed graph** from raw Floppydisk inputs through features, models, forecasts, simulations, and research outputs. Lineage enables **reproducibility**, **audit**, **debugging**, and **model risk** governance—required for institutional-grade quant research.

> **PLANNED**  
> No lineage graph database exists in-repo. This specifies **required metadata**.

---

## Why It Matters

When a backtest looks too good, lineage answers:

1. **Which dataset version** was used?
2. **Which code revision** transformed it?
3. **Which joins** introduced leakage?
4. **Which model parameters** produced the forecast?

Without lineage, research is **non-auditable narrative**.

---

## Historical Context

| Domain | Lineage practice |
|--------|------------------|
| Banking (BCBS 239) | Risk data aggregation governance |
| ML (MLflow, W&B) | Experiment tracking — **EXTERNAL REFERENCE** |
| Data engineering | OpenLineage, Apache Atlas |

Robber Baron adapts principles without claiming regulatory compliance.

---

## Mathematical Foundation

### Lineage as DAG

$$
G = (V, E)
$$

- Vertices \(V\): datasets, transforms, models, artifacts.
- Edges \(E\): `derived_from` with metadata.

### Provenance identity

Each artifact \(a\) has:

$$
\mathrm{id}(a) = \hash(\mathrm{inputs}, \mathrm{spec}, \mathrm{code\_rev}, \mathrm{asof})
$$

(Cryptographic hash is **PLANNED** convention — exact scheme TBD.)

---

## Variable Definitions

| Field | Meaning |
|-------|---------|
| `source_id` | Floppydisk dataset version |
| `transform_id` | Feature/model step |
| `asof` | Temporal query timestamp |
| `code_rev` | Git commit (General Exchange authored) |
| `parent_ids` | Upstream artifact IDs |

---

## Assumptions

1. Floppydisk emits **immutable versioned** blobs for raw snapshots (**PLANNED**).
2. Robber Baron transforms are **pure functions** of inputs + spec + `asof`.
3. Research artifacts are **immutable** once published.

---

## Intuition

```mermaid
flowchart BT
  RAW[Floppydisk raw v3 EXTERNAL]
  CLEAN[Cleaned prices transform]
  FEAT[Feature matrix f1]
  MODEL[BL posterior model]
  FC[Forecast mu_BL]
  MC[MC paths run 42]
  RR[Research result artifact]

  RAW --> CLEAN --> FEAT --> MODEL --> FC
  FC --> MC --> RR
  MODEL --> RR
```

Clicking **RR** walks backward to **RAW** versions and **code_rev**.

---

## Numerical Implementation

> **PLANNED**

| Component | Role |
|-----------|------|
| Lineage store | Append-only graph |
| Manifest | JSON sidecar per research run |
| CLI | `robber-baron lineage show <artifact_id>` (**PLANNED** name) |

Minimum manifest fields:

```yaml
artifact_id: sha256:...
asof: 2024-06-15T16:00:00Z
parents:
  - id: sha256:...
    relation: derived_from
code_rev: abc123
spec: portfolio/bl_v1.yaml
status: PLANNED
```

---

## Calibration

N/A — lineage is structural, not statistical.

---

## Data Requirements

All levels ([`quantitative-stack.md`](quantitative-stack)) emit lineage nodes.

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Research result `RR-2024-001`:

| Parent | Type |
|--------|------|
| `fd-equity-daily-v12` | Floppydisk dataset |
| `feat-momentum-30d-v3` | Feature transform |
| `model-bl-tau025-v1` | Black-Litterman ([`black-litterman.md`](black-litterman)) |
| `mc-seed-42-v1` | Monte Carlo run |

Changing `fd-equity-daily-v12` → `v13` creates **new** artifact ID; old result remains reproducible on `v12`.

---

## Applications

- Reproduce published research results
- Debug lookahead ([`temporal-correctness.md`](temporal-correctness))
- Model risk audit ([`../15-model-validation/`](15-model-validation/))
- General.exchange display of provenance (**EXTERNAL**)

---

## Robber Baron Integration (PLANNED)

| Hook | Behavior |
|------|----------|
| Every transform | Log inputs + spec |
| Every model fit | Log hyperparameters + data slice |
| Every MC run | Log seed + path count |
| Publish gate | Block if lineage incomplete |

Link [`../16-research/research-lineage.md`](16-research/research-lineage).

---

## Floppydisk Inputs

Floppydisk provides (**PLANNED**):

- `dataset_id`, `version`, `checksum`
- Ingestion audit log
- Provenance to vendor source

---

## Validation

| Check | Pass |
|-------|------|
| Replay | Same parents + code → same output |
| Completeness | No orphan artifacts in publish set |
| Cycle detection | DAG acyclic |
| Hash stability | Spec canonicalization |

---

## Failure Modes

| Failure | Impact |
|---------|--------|
| Missing parent | Non-reproducible |
| Mutable datasets | Hash drift |
| Manual overrides | Broken audit trail |
| Secret leakage in manifest | Security incident |

See [`../26-policies/security-and-secrets.md`](26-policies/security-and-secrets).

---

## Model Risk

- **False lineage** (cosmetic JSON) worse than none — audits trust it.
- **Overhead** without tooling → developers skip logging.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Lineage store | **PLANNED** |
| Publish gate | **PLANNED** |

---

## Related Models

| Doc | Link |
|-----|------|
| Temporal correctness | [`temporal-correctness.md`](temporal-correctness) |
| Research lineage | [`../16-research/research-lineage.md`](16-research/research-lineage) |
| Reproducibility | [`../15-model-validation/reproducibility.md`](15-model-validation/reproducibility) |

---

## References

- BCBS 239 — Principles for effective risk data aggregation (regulatory context, **EXTERNAL REFERENCE**).
- W3C PROV-DM — provenance data model (conceptual reference).
- Robber Baron: [`../02-floppydisk/data-layer.md`](02-floppydisk/data-layer)
