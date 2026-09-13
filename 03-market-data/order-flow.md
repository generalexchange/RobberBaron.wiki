# Order Flow

> **Domain status:** RESEARCH  
> **Ingestion status:** **PLANNED** (sensitive / licensed; not assumed present)  
> **Brand:** Robber Baron

---

## Purpose

**Order flow** loosely means the sequence and character of orders and trades — aggressor side, size, cancellation rates, and related analytics. It is informationally rich and epistemically treacherous.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | Who pressed the button, roughly |
| **L2** | Measurable flow features vs myths |
| **L3** | Interpretation hazards and leakage |

---

## 1. L1 — Intuition

Prices move when someone lifts offers or hits bids (and when liquidity is withdrawn). Order-flow features try to summarize that pressure. They are not mind-reading.

---

## 2. L2 — What might eventually be consumed

| Object | Notes |
|--------|-------|
| Trade aggressor flags | Often inferred, not gospel |
| Signed volume metrics | Needs methodology version |
| Book imbalance | Snapshot vs event definitions |
| Cancellation / replace rates | Message data dependent |
| Options/flow analogs | Even noisier across venues |

```mermaid
flowchart TB
  MSG[Market messages] --> INF[Inference / classification]
  INF --> FEAT[Flow features versioned]
  FEAT --> ML[Short-horizon models PLANNED]
  FEAT --> RISK[Liquidity risk sketches]
```

---

## 3. L3 — Interpretation hazards

| Hazard | Why |
|--------|-----|
| Aggressor misclassification | Wrong sign features |
| Retail/wholesale conflation | Different economics |
| Using future flow to explain past bars | Look-ahead |
| Confusing correlation with toxic flow | Regime-specific |
| Proprietary “flow scores” without clocks | Un-auditable |

> **Anti-pattern:** Treating vendor “unusual options activity” banners as calibrated probabilities.

---

## 4. Robber Baron stance (intent)

Order flow may inform **short-horizon forecasts** and **implementation risk**, always with methodology versions and PIT clocks. It does not replace underlyer distributional forecasts for longer-horizon strategy scoring.

---

## 5. Related

- [market-microstructure.md](03-market-data/market-microstructure)  
- [tick-data.md](03-market-data/tick-data)  
- [options.md](03-market-data/options)  
