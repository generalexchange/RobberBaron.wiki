# Equities

> **Domain status:** RESEARCH knowledge Robber Baron must eventually consume  
> **Ingestion status:** **PLANNED** via Floppydisk  
> **Brand:** Robber Baron

---

## Purpose

Equities are ownership claims traded as shares (and related instruments). For Robber Baron, equities are often the underlyer for options strategies and a primary laboratory for forecast distributions — but only if corporate actions, universe membership, and sessions are handled honestly.

### Three levels

| Level | Focus |
|-------|-------|
| **L1** | What an equity market state contains |
| **L2** | Data elements Floppydisk should eventually provide |
| **L3** | Research pitfalls specific to equities |

---

## 1. L1 — Intuition

A stock print is not just a number. It sits inside a **session**, a **share class**, a **corporate-action timeline**, and a **liquidity regime**. Robber Baron features that ignore those contexts confuse price mechanics with alpha.

---

## 2. L2 — Planned consumption surface

| Element | Why it matters |
|---------|----------------|
| Identifiers | Ticker ≠ permanent entity; need durable ids |
| Trades / bars / auctions | Return construction |
| Bid/ask when available | Implementation realism |
| Shares outstanding / float sketches | Sizing & crowding proxies |
| Halt / LULD flags | Gap interpretation |
| Listing venue / primary exchange | Calendar & auction rules |
| Index membership PIT | Universe definitions |
| Borrow / hard-to-borrow hints (if licensed) | Short strategy feasibility |

```mermaid
flowchart TB
  FD[Floppydisk equities datasets PLANNED] --> CMS[Canonical equity state]
  CMS --> RET[Returns under CA policy]
  CMS --> LIQ[Liquidity features]
  CMS --> REL[Relative value vs peers]
  RET --> ML[ML forecasts PLANNED]
```

---

## 3. Sessions and calendars

Equities are calendar creatures: regular hours, pre/post, half-days, holiday schedules, auction prints. A “daily close” must declare **which close**. Cross-listed names multiply clocks.

> **Invariant (intent):** CMS equity bars carry session semantics, not ambiguous timestamps.

---

## 4. L3 — Pitfalls

| Pitfall | Effect |
|---------|--------|
| Survivorship | Inflated long-only studies |
| Split-adjusted-only history | Misunderstand traded prices |
| Ignoring dividends | Wrong total return |
| ADR vs ordinary confusion | Currency and entitlement errors |
| Using last tick as “close” in thin names | Microstructure noise as signal |

Corporate actions deep dive: [corporate-actions.md](03-market-data/corporate-actions).  
PIT: [../02-floppydisk/point-in-time-data.md](../02-floppydisk/point-in-time-data.md).

---

## 5. Role in Robber Baron pipeline

Equities feed canonical state → features (returns, vol, cross-sectional ranks) → forecast distributions → equity or options strategies → MC/risk/validation.

---

## 6. Related

- [options.md](03-market-data/options)  
- [bars.md](03-market-data/bars)  
- [corporate-actions.md](03-market-data/corporate-actions)  
