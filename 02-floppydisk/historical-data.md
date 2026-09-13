# Historical Data

> **Status:** Domain concept + Floppydisk ownership; Robber Baron consumption **PLANNED**  
> **Brand:** Robber Baron

---

## Purpose

Historical data is the longitudinal record Robber Baron uses to train, validate, and stress ideas. This chapter covers what “history” must contain to be research-grade.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | History as a laboratory, not a highlight reel |
| **L2** | Planned dimensions Floppydisk should preserve |
| **L3** | Survivorship, revisions, and convenience datasets |

---

## 1. L1 — Intuition

A useful history is not “prices that went up for names we still like.” It is the **full drama**: listings, delistings, halts, revisions, rolls, bankruptcies, and boring flat days. Robber Baron’s edge claims die in the boring and the ugly as often as in the exciting.

---

## 2. L2 — Dimensions of research-grade history

| Dimension | Requirement |
|-----------|-------------|
| Coverage | Universe definition through time, not only today’s members |
| Clocks | Event time + availability time |
| Revisions | Prior values retained, not overwritten without lineage |
| Corporate actions | Announcement vs effective; adjustment policy inputs |
| Continuity | Roll logic for futures; chain evolution for options |
| Microstructure (optional) | Tick/L2 retention policies when in scope |
| Context | Timestamped corpora, not undated PDFs |

```mermaid
flowchart TB
  U[Universe through time] --> H[Historical store Floppydisk]
  P[Prices / curves / chains] --> H
  CA[Corporate actions] --> H
  REV[Revisions] --> H
  H --> PIT[PIT queries]
  PIT --> RB[Robber Baron research PLANNED]
```

---

## 3. Convenience history vs research history

| Convenience extract | Research history |
|---------------------|------------------|
| Current universe only | Point-in-time membership |
| Last vendor revision only | Revision timeline |
| Split-adjusted close only | Raw + policy-adjusted with metadata |
| “Clean” gaps filled | Gaps flagged |

> **Anti-pattern:** Training on a vendor’s “analytics-ready” file without understanding what was dropped to make it pretty.

---

## 4. L3 — Implications

- Survivorship bias inflates apparent momentum and mean-reversion studies alike.  
- Options history without corporate-action-aware deliverables misstates risk.  
- Futures history without roll metadata invents phantom trends.  

Deep treatment of leakage: [point-in-time-data.md](02-floppydisk/point-in-time-data).

---

## 5. Related

- [data-versioning.md](02-floppydisk/data-versioning)  
- [data-quality.md](02-floppydisk/data-quality)  
- [../03-market-data/](../03-market-data/)  
