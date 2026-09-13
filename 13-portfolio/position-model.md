# Position Model

> **Status:** PLANNED  
> **Brand:** Robber Baron

---

## Simple View

A **position** is a quantified holding in an instrument (or strategy package) with economics: quantity, side, average price, multiplier, and risk tags. Without a clean position model, Greeks and MC P&amp;L lie.

---

## Practical View

### Conceptual fields (ILLUSTRATIVE)

```text
Position {
  id,
  instrument_ref,     # PIT identity
  qty,                # signed
  unit,               # shares, contracts
  cost_basis,
  opened_at,
  strategy_ref?,      # optional parent package
  greeks_cache?,      # model-tagged, expireable
  metadata
}
```

```mermaid
flowchart LR
  Instr[Instrument] --> Pos[Position]
  Pos --> Book[Portfolio book]
  Book --> Agg[Aggregations]
```

> **WARNING**
> Netting calls and puts into “stock equivalent” without documenting the mapping destroys auditability.

---

## Mathematical View

Holdings vector \(q\in\mathbb{Z}^n\) (or \(\mathbb{R}^n\) for fractional research). Value \(V=\sum_i q_i P_i\); P&amp;L from marks and cashflows including exercise.

---

## Related

- [portfolio-engine.md](13-portfolio/portfolio-engine)  
- [../10-strategies/multi-leg-strategies.md](../10-strategies/multi-leg-strategies.md)  
