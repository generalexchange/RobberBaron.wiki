# Point-in-Time Data

> **Status:** Foundational discipline (concept) + **PLANNED** enforcement in Robber Baron / Floppydisk contracts  
> **Brand:** Robber Baron  
> **Audience:** Every researcher, engineer, and reviewer who will touch labels, features, or backtests

---

## Why this chapter is long

Point-in-time (PIT) discipline is not a database nicety. It is the difference between **measuring an idea** and **accidentally reading tomorrow’s newspaper**. Most “amazing” backtests that die in live trading failed here—not in model architecture.

This document is intentionally strong. If you skim one Floppydisk page, skim this one twice.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | What PIT means in human terms |
| **L2** | Clocks, joins, revisions, and planned contracts |
| **L3** | Look-ahead, leakage, survivorship, and how false alpha is born |

---

## 1. L1 — Intuition

At decision time \(t\), Robber Baron may only use information a fair agent could have known at \(t\).

That sounds obvious. It is violated constantly by:

- joining fundamentals on `report_period_end` instead of `release_available_at`  
- using final revised CPI at the original print date  
- training on today’s liquid universe as if it existed in 2014  
- adjusting prices with split factors learned from the future announcement  
- reading option settlement values before the auction completed  
- feeding RAG context documents that were published after \(t\)  

> **Invariant:** `knowable(t) = { facts | available_at ≤ t }` (plus explicit embargoes).

> **Anti-pattern:** “We’ll be careful in the notebook.” Carefulness that is not enforced by joins will fail on the third refactor.

---

## 2. Two clocks (minimum)

| Clock | Question it answers | Typical mistakes |
|-------|---------------------|------------------|
| **`as_of` / `event_time`** | What moment is this about? | Using bar close time as if it were when you knew the close |
| **`available_at`** | When could you legitimately act on it? | Omitting it entirely |

### Example — earnings

- Fiscal quarter ends: `as_of = 2024-03-31`  
- Numbers hit the wire: `available_at = 2024-04-15T16:05:00Z` (illustrative)  
- Later restatement: new revision with later `available_at`  

A model predicting post-earnings drift that “knows” the EPS on March 31 is time-traveling.

### Example — corporate action

- Board announces split: availability at announcement timestamp  
- Split effective date: separate event for adjustment application  
- Using the post-split price series before announcement availability is leakage if your policy assumes adjusted history was always known

```mermaid
flowchart LR
  E[Event occurs] --> A[as_of]
  E --> P[Public/vendor release]
  P --> V[available_at]
  V --> R[Eligible for decision_time ≥ available_at]
```

---

## 3. L2 — PIT joins (planned contract)

Robber Baron feature construction (**PLANNED**) must join roughly as:

```text
for each decision_time t:
  take rows where
    entity matches
    AND available_at <= t
    AND (optional) as_of satisfies feature window rules
    AND revision = latest eligible revision at t
```

“Latest eligible revision at \(t\)” means: among revisions with `available_at ≤ t`, pick the one Floppydisk marks as current *as of t* — **not** the last revision that ever existed in the warehouse.

> **Callout — Floppydisk role:** Floppydisk should expose PIT-safe retrieval so researchers are not reinventing revision calculus in every notebook ([data-layer.md](02-floppydisk/data-layer)).

---

## 4. Look-ahead bias

**Definition (working):** Any systematic use of information not knowable at the claimed decision time.

### Common look-ahead species

| Species | Mechanism | Symptom |
|---------|-----------|---------|
| Label leakage | Features include transformations of future returns | Unreal sharpes, vanishing live |
| Release timing | Economic/financial prints aligned to period end | Macro models that “predict” the past |
| Restatement look-ahead | Final values at first-print dates | Fake fundamental quality signals |
| Corporate-action look-ahead | Future split/div terms in past adjustments without policy clocks | Smooth series that nobody traded |
| Universe look-ahead | Membership from future index composition | Liquidity and quality bias |
| Vendor analytic look-ahead | Precomputed factors with undocumented timing | Irreproducible magic |
| Context look-ahead | News/RAG docs after \(t\) | Narrative alpha that is really chronology |

```mermaid
flowchart TB
  subgraph Bad["Look-ahead paths"]
    FUT[Future revision] -->|joined on date only| FEAT[Feature at t]
    FUT2[Future membership] --> UNI[Universe at t]
    FUT3[Future document] --> CTX[Context at t]
  end
  FEAT --> MODEL[Model]
  UNI --> MODEL
  CTX --> MODEL
  MODEL --> FAKE[False research result]
```

---

## 5. Leakage (broader than look-ahead)

Leakage includes look-ahead but also:

- **Train/test contamination** via random splits on time series  
- **Hyperparameter leakage** from tuning on the full sample  
- **Embargo failures** when labels depend on forward windows overlapping test  
- **Shared preprocessing** fit on the full panel (scalers, PCA, target encoding)  
- **Execution leakage** using fill prices / micro alpha as if available at signal time  

> **Invariant:** Validation designs must purge and embargo according to label horizon ([ADR-010](../01-architecture/adr/ADR-010-walk-forward-validation.md)).

---

## 6. Revisions — the quiet assassin

Many datasets are **living documents**:

- Economic indicators revise  
- Fundamentals restate  
- Corrections land for bad ticks  
- Vendor mapping tables change historically  

### PIT-correct behavior

1. Retain revision history (do not overwrite in place without lineage).  
2. Query “as known at \(t\).”  
3. Pin research runs to Floppydisk versions so later revisions do not rewrite yesterday’s paper.

### PIT-incorrect behavior

- `UPDATE fundamentals SET value=final`  
- “We only keep the latest file; history doesn’t matter”  
- Backfilling corrections into old available_at timestamps  

> **Anti-pattern:** Treating vendor “as-reported” vs “restated” columns as interchangeable without clocks.

---

## 7. Survivorship bias

**Survivorship** is PIT’s cousin: pretending the present population was the past opportunity set.

| Survivorship sin | Effect |
|------------------|--------|
| Drop delisted names | Inflates long-only equity studies |
| Keep only names with full option history | Selects for continuous listing / liquidity |
| Crypto “top coins today” backtest | Erases dead coins and venue failures |
| Futures continuous contracts without roll rules | Phantom trends + survivor of contract design |

**PIT universe membership** answers: which instruments were eligible *then*, under a stated rule (listed, not halted, min price, etc.), using only information available then.

```mermaid
flowchart LR
  TODAY[Today's liquid names] -->|wrong| BACK[Backtest 2010-2020]
  PITU[PIT membership each date] -->|right| BACK2[Honest backtest]
```

---

## 8. Adjusted prices — necessary and dangerous

Adjusted history is essential for returns and catastrophic for naïveté.

| Need | Danger |
|------|--------|
| Comparable returns across splits | Assuming traders saw adjusted prints historically |
| Chart continuity | Mixing adjustment policies across train/serve |
| Dividend handling | Total return adjustments leaking future dividend knowledge if mis-clocked |

**Robber Baron intent:** adjustments are **policy-versioned** transforms of PIT-eligible events, not a mysterious vendor column accepted on faith. See [canonical-market-state.md](02-floppydisk/canonical-market-state) and [../03-market-data/corporate-actions.md](../03-market-data/corporate-actions.md).

---

## 9. Derivatives and microstructure specifics

### Options

- Chains evolve; strikes appear/disappear  
- Quotes may be wide/stale; “mid” is not truth  
- Corporate actions change deliverables — using post-action specs early is leakage  

### Futures

- Continuous series = research invention; roll dates must be policy  
- Using back-adjusted continuous prices without documenting roll = hidden look-ahead/smoothing  

### Tick / order flow

- Timestamp precision and exchange vs vendor clocks differ  
- Aggregating future ticks into a bar labeled earlier is classic look-ahead  
- Using stop-loss fills at path extremes without latency models is fantasy  

---

## 10. Context / RAG / CAG — soft signals, hard clocks

Contextual intelligence must carry `available_at` (document publish time, index time, or conservative bound).

| Allowed | Forbidden |
|---------|-----------|
| Retrieve docs with `available_at ≤ t` | “Top semantic matches” from an undated corpus |
| Cite passages in narratives | Let LLM invent a filing date |
| Mark context features as soft | Overwrite prices with narrative claims |

---

## 11. Testing for PIT failures (planned discipline)

Researchers should treat leakage hunting as part of the craft:

1. **Shift test:** push all features forward/back by one day; huge metric changes may indicate boundary bugs.  
2. **Future-only ablation:** replace features with pure future returns; if validation still “works,” harness is broken.  
3. **Revision downgrade:** re-run with first-print only vs final; huge gaps imply restatement dependence.  
4. **Universe freeze:** compare PIT membership vs terminal universe.  
5. **Document cutoff:** null out post-\(t\) context; metrics should not collapse if you claimed market-only alpha.

> **Callout:** A validation harness that cannot fail these tests is not a validation harness.

---

## 12. L3 — Organizational implications

| Pressure | PIT response |
|----------|--------------|
| “Ship a signal by Friday” | Incomplete artifact &gt; leaked artifact |
| “Vendor file is clean” | Demand clocks and revision semantics |
| “Just use adjusted close” | Record policy_version |
| “LLM can fill missing fundamentals” | No — fabrication is not availability |

PIT is also an **ethics of claiming skill**. Robber Baron’s brand promise to General.exchange is not omniscience; it is **honest uncertainty under honest clocks**.

---

## 13. Checklist before any research result publishes

- [ ] Feature join uses `available_at ≤ decision_time`  
- [ ] Labels embargoed / purged for horizon  
- [ ] Universe is PIT membership  
- [ ] Revisions pinned / versioned via Floppydisk  
- [ ] Adjustment policy version recorded  
- [ ] Context docs clocked  
- [ ] Walk-forward report attached  
- [ ] No broker fill leakage in training labels unless designed and disclosed  

---

## 14. Related

- [ADR-009](../01-architecture/adr/ADR-009-point-in-time-data.md)  
- [data-provenance.md](02-floppydisk/data-provenance)  
- [data-versioning.md](02-floppydisk/data-versioning)  
- [historical-data.md](02-floppydisk/historical-data)  
- [../01-architecture/data-flow.md](../01-architecture/data-flow.md)  

---

*If the clocks are wrong, the mathematics is fiction. Robber Baron would rather publish a failed validation than a time-traveling success.*
