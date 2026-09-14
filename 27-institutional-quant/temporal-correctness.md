# Temporal Correctness

> **Attribution:** Robber Baron research implementations; Institutional methodologies  
> **Status:** PLANNED policy + CONCEPTUAL framework  
> **Brand:** Robber Baron  
> **Cross-links:** [`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data), [`../14-backtesting/lookahead-bias.md`](14-backtesting/lookahead-bias), [`data-lineage.md`](data-lineage)

---

## Executive Summary

**Temporal correctness** ensures every Robber Baron computation uses only information **knowable at the decision timestamp**. Four clocks matter: **event time**, **ingestion time**, **availability time**, and **revision time**. Confusing them creates **lookahead bias**, **survivorship bias**, and **phantom alpha**.

> **PLANNED**  
> Enforcement mechanisms (query APIs, lint rules) are not implemented. This document defines **required semantics**.

---

## Why It Matters

Institutional backtests fail most often on **time**, not math:

1. Fundamentals **revised** after filing date used at original timestamp.
2. Index constituents **announced** before effective date mishandled.
3. News **published** UTC vs **available** to model lag ignored.
4. Option chains include **stale** or **future** listings.

Robber Baron must treat temporal correctness as **Level 2** of the stack ([`quantitative-stack.md`](quantitative-stack)).

---

## Historical Context

| Practice | Problem addressed |
|----------|-------------------|
| Point-in-time (PIT) databases | Restatement leakage |
| ASOF joins | Irregular time alignment |
| Event studies | Event vs availability confusion |
| BCBS model risk | Data lineage governance |

Floppydisk (**EXTERNAL**) owns ingestion; Robber Baron owns **consumption discipline**.

---

## Mathematical Foundation

### Four timestamps

For observation \(o\):

| Clock | Symbol | Meaning |
|-------|--------|---------|
| Event time | \(t_e\) | When the economic event occurred |
| Ingestion time | \(t_i\) | When Floppydisk first recorded \(o\) |
| Availability time | \(t_a\) | When research user may query \(o\) at \(t\) |
| Revision time | \(t_r\) | When value \(v\) was superseded |

**Correct query at decision time \(T\):**

$$
v^*(T) = v \text{ such that } t_a \le T \text{ and } t_r > T \text{ (or current revision chain)}
$$

### ASOF join

For series \(A, B\), align each \(a_t\) to latest \(b_s\) where \(s \le t\) under availability constraints.

---

## Formula

**PIT eligibility predicate:**

$$
\mathrm{Eligible}(o, T) \iff t_a(o) \le T \land \neg\mathrm{Superseded}(o, T)
$$

**Revision chain:**

$$
v^{(k)} \text{ at } t_r^{(k)}, \quad k = 0,1,2,\ldots
$$

Query returns max \(k\) with \(t_r^{(k)} > T\) unavailable — i.e., latest version knowable at \(T\).

---

## Variable Definitions

| Term | Description |
|------|-------------|
| \(T\) | Research `asof` / decision timestamp |
| PIT | Point-in-time correct view |
| Restatement | Revision decreasing/increasing reported fundamentals |
| Effective date | When corporate action applies to prices |

---

## Assumptions

1. Floppydisk provides **availability** and **revision** metadata (**PLANNED** contract).
2. All joins specify **which clock** governs eligibility.
3. **UTC normalization** with explicit session calendars for equities.

---

## Intuition

```mermaid
flowchart LR
  EVT[Event t_e] --> ING[Ingest t_i]
  ING --> AVAIL[Available t_a]
  AVAIL --> DEC[Decision at T]
  REV[Revision t_r] -.->|if before T wrong view| DEC
```

**Event in the past** ≠ **available in the past**.

Example: Earnings after close \(t_e\) may have \(t_a\) next morning.

---

## Numerical Implementation

> **PLANNED**

| Mechanism | Purpose |
|-----------|---------|
| `asof(T)` API | Single entry for PIT queries |
| Join linter | Fail joins on wrong clock |
| Revision tables | SCD Type 2 for fundamentals |
| Backtest clock | Simulated \(T\) marches forward |

---

## Calibration

- **Embargo** periods after events (research convention — document per study)
- **Publication lag** distributions for macro series
- Vendor **correction policies**

---

## Data Requirements

Every dataset must ship:

```text
entity_id, value, t_e, t_i, t_a, t_r, source_id, schema_version
```

See [`data-lineage.md`](data-lineage).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

| Field | Value |
|-------|-------|
| EPS restated | Q1 EPS revised from 1.00 to 0.80 |
| \(t_e\) | 2024-04-15 (original filing) |
| \(t_r\) | 2024-06-01 (restatement) |
| Query \(T\) | 2024-05-01 |

**Correct PIT value at \(T\):** 1.00 (revision not yet available).  
**Wrong:** 0.80 (used revision early → lookahead relative to May research).

---

## Applications

- All backtests ([`../14-backtesting/`](14-backtesting/))
- Black-Litterman cap weights ([`black-litterman.md`](black-litterman))
- Vol surface construction ([`../09-options/volatility-surface.md`](09-options/volatility-surface))
- Causal event studies ([`causal-inference.md`](causal-inference))

---

## Robber Baron Integration (PLANNED)

| Component | Behavior |
|-----------|----------|
| Query layer | Requires `asof` on every pull |
| Feature store | Stores `t_a` per feature |
| Validation | Automated lookahead tests |
| Research artifacts | Log `asof` in manifest |

---

## Floppydisk Inputs

Floppydisk must expose (**PLANNED**):

- Availability timestamps per record
- Revision history
- Dataset version IDs

Docs: [`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data)

---

## Validation

| Test | Description |
|------|-------------|
| Revision replay | Query at dates before/after \(t_r\) |
| Constituent effective dates | Index membership |
| Random `asof` audit | Spot checks vs vendor PIT |
| Join graph review | [`data-lineage.md`](data-lineage) |

---

## Failure Modes

| Failure | Symptom |
|---------|---------|
| Lookahead | Too-good backtest |
| Stale data | Random underperformance |
| Timezone bugs | Session misalignment |
| Ignoring revisions | Fundamental drift |
| Future symbology | Delisted names vanish incorrectly |

---

## Model Risk

- **Vendor PIT claims** unverified → false confidence.
- **Mixed clocks** in one feature vector → subtle leakage.
- **Intraday `asof`** without quote timestamps → microstructure errors.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| PIT query engine | **PLANNED** |
| Temporal lint | **PLANNED** |

---

## Related Models

| Doc | Link |
|-----|------|
| Lookahead bias | [`../14-backtesting/lookahead-bias.md`](14-backtesting/lookahead-bias) |
| Data lineage | [`data-lineage.md`](data-lineage) |
| Quant stack L2 | [`quantitative-stack.md`](quantitative-stack) |

---

## References

- Loughran & McDonald — data issues in empirical asset pricing (survey context).
- Robber Baron: [`../02-floppydisk/data-quality.md`](02-floppydisk/data-quality)
