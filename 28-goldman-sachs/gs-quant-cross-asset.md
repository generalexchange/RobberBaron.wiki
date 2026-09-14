# GS Quant — Cross-Asset Coverage (Study)

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron:** [`../03-market-data/`](03-market-data/) — knowledge base **PLANNED** in engine.

---

## Simple View

Institutional quant platforms typically span **equities, rates, FX, credit, and commodities** with unified symbology and cross-asset risk aggregation. Public GS Quant reflects that breadth in its **instrument grammar** and examples.

Robber Baron will not replicate full sell-side cross-asset coverage on day one. This page maps **what GS Quant teaches about unifying asset classes** versus **what Robber Baron should defer** until forecast and validation cores exist.

---

## Practical View

### Asset class map

```mermaid
flowchart TB
  subgraph eq [Equities]
    STK[Cash equities]
    OPT[Listed options]
    IDX[Indices ETFs]
  end
  subgraph fi [Rates]
    GOV[Government bonds]
    SWP[Interest rate swaps]
    SWPT[Swaptions]
  end
  subgraph fx [FX]
    SPOT[Spot FX]
    FWD[Forwards]
    FXO[FX options]
  end
  subgraph cr [Credit]
    CDS[CDS indices]
  end
  subgraph cm [Commodities]
    FUT[Futures]
    OPTC[Commodity options]
  end
  ROOT[Cross-asset context object]
  eq --> ROOT
  fi --> ROOT
  fx --> ROOT
  cr --> ROOT
  cm --> ROOT
```

### Robber Baron phasing (**PLANNED**)

| Phase | Asset focus | Rationale |
|-------|-------------|-----------|
| P0 | Equities + vanilla options | ML data abundance; teach MC |
| P1 | Rates basics | Curve context for discounting |
| P2 | FX translation | Multi-currency portfolios |
| P3 | Credit / comms | Specialist data contracts |

GS Quant breadth is a **north star**, not a **sprint backlog**.

### Cross-asset identifiers

| Concept | Purpose | RB source |
|---------|---------|-----------|
| Ticker / FIGI | Instrument identity | Floppydisk (**EXTERNAL**) |
| Currency | Denomination | Instrument field |
| Calendar | Business days | Convention tables |
| Settlement | Lag rules | [`../03-market-data/corporate-actions.md`](03-market-data/corporate-actions) |

Unified identifier layer prevents **silent mapping bugs** when joining datasets.

### Market data contracts per class

| Class | Key surfaces/curves | RB doc |
|-------|---------------------|--------|
| Equities | Spot, div yield, borrow | [`../03-market-data/equities.md`](03-market-data/equities) |
| Rates | Discount, forward curves | [`../03-market-data/fixed-income.md`](03-market-data/fixed-income) |
| FX | Spot, cross rates | RESEARCH |
| Commodities | Forward curves | [`../03-market-data/futures.md`](03-market-data/futures) |

### Cross-asset risk aggregation

Challenges when combining books:

| Challenge | Study note |
|-----------|------------|
| FX conversion | Consistent base currency |
| Correlation across classes | Block correlation matrices |
| Different risk horizons | Harmonize holding periods |
| Nonlinear books | Options on multi-asset underliers |

See [gs-quant-risk.md](gs-quant-risk) and [gs-quant-scenarios.md](gs-quant-scenarios).

### Funding and collateral (institutional reality)

Full cross-asset systems model **funding curves, CSA discounts, and collateral posting**. GS internal systems depth ≠ OSS completeness.

Robber Baron early docs may **omit** funding unless strategy research requires it—label **PLANNED/RESEARCH** when added.

---

## Deep View

### Discounting across currencies

FX-forward no-arbitrage links interest differentials:

\[
F = S \cdot e^{(r_d - r_f) T}
\]

Cross-asset consistency requires **aligned curve dates** and **common as-of**—Floppydisk PIT invariant.

### Quanto and correlation hybrids

Quanto options introduce **FX-equity correlation** model risk. Public toolkit examples may illustrate structures; RB should treat as **advanced RESEARCH** with explicit model cards.

### Credit-equity linkage

Structural models link equity value to credit spreads (Merton-style narratives). Not mandatory for RB P0; document literature in [`../21-literature/`](21-literature/) if pursued.

### Data entitlements reality

Cross-asset research often hits **licensing walls** before math walls:

| Data type | Typical constraint |
|-----------|-------------------|
| Listed equities | Vendor agreements |
| OTC derivatives | Counterparty terms |
| Indices | Redistribution limits |

Robber Baron uses Floppydisk contracts—**no smuggled GS platform datasets**.

### Adapter pattern for asset classes (**PLANNED**)

```mermaid
flowchart LR
  FD[Floppydisk snapshot]
  ADP[Asset class adapter]
  INST[RB instrument model]
  FD --> ADP --> INST
```

Optional GS Quant adapter sits **beside** native adapters—not replacing Floppydisk.

---

## What GS cross-asset breadth teaches RB architects

| Lesson | Application |
|--------|-------------|
| Shared context object | One as-of to rule them all |
| Instrument inheritance trees | Extend without dict soup |
| Measure requests asset-agnostic | Same ES pipeline |
| Explicit convention tables | No magic constants |

---

## Failure modes

| Failure | Symptom |
|---------|---------|
| Apples-oranges correlation | Spurious diversification |
| Wrong FX side | P&amp;L doubled/halved |
| Mixed calendars | Lookahead via holidays |
| Coverage cosplay | RB claims rates desk parity |

---

## See also

- [gs-quant-derivatives.md](gs-quant-derivatives)  
- [gs-quant-architecture.md](gs-quant-architecture)  
- [`../03-market-data/README.md`](03-market-data/README)  
- [`../02-floppydisk/data-layer.md`](02-floppydisk/data-layer)  
- [gs-quant-integration-strategy.md](gs-quant-integration-strategy)
