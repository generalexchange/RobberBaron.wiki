# Canonical Market State

> **Status:** Concept + **PLANNED** construction inside Robber Baron atop Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

A **Canonical Market State (CMS)** is a coherent, policy-versioned answer to:

> “What did the market look like for this universe at this time, as knowable then?”

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Why canonicalization exists |
| **L2** | Planned contents and keys |
| **L3** | Ambiguity and policy hazards |

---

## 1. L1 — Intuition

Raw data is a bag of facts from disagreeing sources. Strategies and models need a **single stage** on which to act: identifiers resolved, calendars applied, adjustment policy chosen, missingness explicit. That stage is the CMS.

> **Callout:** Canonical does not mean “true forever.” It means “true under an explicit policy and Floppydisk version.”

---

## 2. L2 — CMS key and payload (PLANNED)

```text
CMS_key = (
  universe_id,
  as_of,
  available_at,
  policy_version,
  floppydisk_version
)
```

### Planned payload families

| Family | Examples |
|--------|----------|
| Identity | Resolved instruments, underlyer links, share classes |
| Prices / quotes | OHLCV, mid/microprice summaries, official prints |
| Derivatives | Option chains, futures term structure snapshots |
| Curves | Rates, FX, commodity forwards (when in scope) |
| Events | Dividends, splits, cash M&A terms as knowable |
| Masks | Missing bars, halted names, delisting flags |
| Context hooks | Handles to context bundles (not unchecked free text) |

```mermaid
flowchart LR
  FD[Floppydisk PIT payload] --> POL[Apply policy_version]
  POL --> RES[Entity resolution]
  RES --> CAL[Calendar / session normalize]
  CAL --> ADJ[Corporate action policy]
  ADJ --> CMS[Canonical Market State]
  CMS --> FE[Feature engine]
```

---

## 3. Policies are part of the state

Two CMS objects with the same timestamps but different `policy_version` are **different states**. Examples of policy choices:

- Total-return vs price-return adjustment  
- How to treat special dividends  
- Which session is “the” daily bar in multi-session names  
- How to handle restatements already known at `available_at`  

> **Invariant:** Features must record which CMS_key they were built from.

---

## 4. L3 — Implications

| Hazard | Why it hurts |
|--------|--------------|
| Fuzzy symbol match | History attributed to wrong entity |
| Silent adjustment | Train/serve disagreement on returns |
| Dropping masks | Gaps become zeros |
| Mixing available_at across fields | Partial look-ahead inside one “snapshot” |

---

## 5. Related

- [data-layer.md](02-floppydisk/data-layer)  
- [point-in-time-data.md](02-floppydisk/point-in-time-data)  
- [../03-market-data/corporate-actions.md](../03-market-data/corporate-actions.md)  
