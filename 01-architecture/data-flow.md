# Data Flow

> **Document status:** Architectural intent  
> **Implementation status:** All pipelines and services described are **PLANNED**.  
> **Brand:** Robber Baron

---

## Purpose

This document explains **how data moves** through Robber Baron: from Floppydisk origins, through canonicalization and features, into models and research artifacts, and finally toward General.exchange. Computation semantics (how numbers are calculated) live in [computation-flow.md](01-architecture/computation-flow); this page is about **movement, clocks, and contracts**.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Story of a fact traveling through the system |
| **L2** | Planned interfaces, envelopes, and join rules |
| **L3** | Leakage, revisions, and operational failure modes |

---

## 1. The one-sentence story

> A market fact is born in the world, curated by **Floppydisk**, ingested by **Robber Baron** with explicit clocks, canonicalized into a market state, transformed into features, consumed by ML and strategies, and exits as a **versioned research result** — never as an undocumented spreadsheet cell.

---

## 2. End-to-end data path

```mermaid
flowchart LR
  W[World / venues] --> V[Vendors / exchanges]
  V --> FD[Floppydisk curation PLANNED]
  FD --> PIT[PIT + provenance APIs]
  PIT --> ING[Robber Baron ingestion PLANNED]
  ING --> CAN[Canonical market state]
  CAN --> FE[Feature engine]
  FE --> FS[Feature store]
  FS --> ML[ML + forecasts]
  ML --> ART[Research artifacts]
  ART --> GEX[General.exchange]
  CTX[Context corpora RAG/CAG] --> FD
  FD --> CTX2[Context bundles]
  CTX2 --> ING
```

---

## 3. Clock model (non-negotiable)

Every market-relevant record Robber Baron accepts should carry at least:

| Field | Meaning |
|-------|---------|
| `event_time` / `as_of` | When the economic event occurred (or bar timestamp) |
| `available_at` | When the information could legitimately be known |
| `ingested_at` | When Robber Baron received it (**PLANNED** operational clock) |
| `source_revision` | Vendor/Floppydisk revision id |
| `content_hash` | Integrity fingerprint |

> **Invariant:** Training and inference joins use `available_at ≤ decision_time`, not merely `as_of ≤ decision_time`.

> **Anti-pattern:** Joining on symbol + date only, ignoring revision and availability.

### L1 intuition

`as_of` answers “about which moment?”  
`available_at` answers “could a fair researcher have known this then?”

### L3 implication

Economic series, fundamentals, and even some prices are **revised**. Consuming the final revision at the original print date is look-ahead bias dressed as diligence.

---

## 4. Stage-by-stage data movement

### 4.1 Floppydisk → Ingestion

**L1.** Floppydisk is the gate: raw chaos becomes curated datasets.

**L2 (PLANNED).** Robber Baron ingestion adapters request:

- point-in-time market snapshots / histories  
- corporate action tables with effective and announcement times  
- instrument master / symbology  
- quality flags and provenance blocks  
- optional context bundles (RAG/CAG excerpts with citations)

**L3.** If adapters bypass Floppydisk for “just this CSV,” provenance collapses and audits fail.

```mermaid
sequenceDiagram
  participant RB as Robber Baron Ingestion PLANNED
  participant FD as Floppydisk PLANNED
  RB->>FD: PIT query(universe, as_of, available_at, version)
  FD-->>RB: payload + provenance + quality
  RB->>RB: schema + clock validation
  alt invalid
    RB->>RB: dead-letter + alert
  else valid
    RB->>RB: persist envelope for canonicalization
  end
```

---

### 4.2 Ingestion → Canonical market state

**L1.** Many truths become one coherent state object.

**L2 (PLANNED).** Canonicalization reads typed envelopes and emits a **Canonical Market State (CMS)** keyed by:

```text
CMS_key = (universe_id, as_of, available_at, policy_version, floppydisk_version)
```

Data inside CMS may include (as available):

- tradable instruments and identifiers  
- price/yield/vol surfaces appropriate to asset class  
- corporate action-adjusted history per explicit policy  
- session calendars and auction flags  
- missingness masks (absence is data)

**L3.** Dropping missingness masks turns “no print” into “zero return.”

---

### 4.3 Canonical state → Feature engine → Feature store

**L1.** Features are derived facts with names and versions.

**L2 (PLANNED).**

1. Feature engine loads CMS (+ approved context features).  
2. Computes feature vectors / panels.  
3. Writes to feature store with:
   - `feature_set_version`
   - `definition_hash`
   - `cms_key`
   - row-level `as_of` / `available_at`

**L3.** Point-in-time joins in the feature store are the last line of defense before ML.

```mermaid
flowchart TB
  CMS[Canonical Market State]
  CTX[Context features labeled soft]
  FE[Feature Engine PLANNED]
  FS[(Feature Store PLANNED)]
  CMS --> FE
  CTX --> FE
  FE -->|PIT rows + lineage| FS
```

---

### 4.4 Feature store → ML → forecast objects

**L1.** Models read features; they write distributional forecasts, not tribal tips.

**L2 (PLANNED).** Datasets for training are constructed with walk-forward slices. Inference requests specify `decision_time` and receive only eligible rows.

**L3.** Any path that “downloads the full panel and filters later in pandas” without enforcement will eventually leak.

---

### 4.5 Forecasts → strategies → Monte Carlo → risk → validation → score

These stages still move **data objects**:

| Object | Produced by | Consumed by |
|--------|-------------|-------------|
| Forecast distribution | ML / forecast service | Strategy builder, MC |
| Strategy structure | Strategy builder | MC, risk |
| Simulation summary | Monte Carlo | Risk, scorer |
| Risk report | Risk engine | Scorer, publisher |
| Validation report | Validation harness | Scorer, publisher |
| Strategy score | Scorer | Research result |
| Research result | Publisher | General.exchange |

Details of transforms: [computation-flow.md](01-architecture/computation-flow).

---

### 4.6 Research result → General.exchange

**L1.** Data exits Robber Baron as an artifact, not a side-channel Slack message.

**L2 (PLANNED).** Artifact payload includes provenance: Floppydisk versions, feature hashes, model ids, MC seeds, score version, validation verdict.

**L3.** Downstream may store a denormalized view for UX, but the auditable blob remains the source of truth for disputes.

---

## 5. Context data flow (RAG / CAG)

Contextual intelligence is data too — softer, but still clocked.

```mermaid
flowchart LR
  CORP[Corpora] --> FD[Floppydisk context layer PLANNED]
  FD --> BUNDLE[Context bundle + citations + available_at]
  BUNDLE --> FEAT[Context feature adapters PLANNED]
  FEAT --> FS[Feature store]
  BUNDLE --> LLM[LLM assistive layer PLANNED]
  LLM -.->|narrative only| ART[Research artifact narrative]
```

> **Callout:** Context may influence features or narratives. It must not silently overwrite hard market facts (prices, multipliers, contract specs).

---

## 6. Batch vs stream (planned modes)

| Mode | Use | Risk |
|------|-----|------|
| Batch historical | Research, walk-forward | Easier reproducibility |
| Incremental / stream | Low-latency feature updates (**PLANNED**) | Clock ordering bugs |
| Hybrid | Batch truth + stream hints | Must reconcile to batch |

> **Invariant:** Stream paths are invalid if they cannot reconcile to a Floppydisk batch PIT snapshot for audit.

---

## 7. Failure and gap behavior

| Failure | Planned data behavior |
|---------|------------------------|
| Missing bar / gap | Explicit mask; do not invent prints |
| Late revision | New revision id; prior research pinned to old revision |
| Schema break | Reject envelope; alert |
| Partial universe | CMS records coverage ratio |
| Context timeout | Proceed with market-only features; flag soft-signal absence |

---

## 8. What must never flow where

| Forbidden flow | Why |
|----------------|-----|
| Broker fills → silent training labels without policy | Execution leakage / bias |
| LLM token probabilities → Monte Carlo fair values | Category error |
| Final revised fundamentals at print date | Look-ahead |
| Future corporate action terms before announcement `available_at` | Leakage |
| Unversioned notebook outputs → General.exchange | Non-auditable |

---

## 9. Related documents

- [architecture.md](01-architecture/architecture)  
- [computation-flow.md](01-architecture/computation-flow)  
- [../02-floppydisk/point-in-time-data.md](../02-floppydisk/point-in-time-data.md)  
- [../02-floppydisk/data-provenance.md](../02-floppydisk/data-provenance.md)  

---

*Data movement is a trust story. Robber Baron’s planned pipelines exist to keep that story honest.*
