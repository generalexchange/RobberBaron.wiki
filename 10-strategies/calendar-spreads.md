# Calendar Spreads

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

Same strike, **different expiries**: typically **short** near-term option + **long** longer-term option (horizontal spread). Call or put calendars.

```mermaid
flowchart LR
  Near[Short near expiry] --> Cal[Calendar]
  Far[Long far expiry] --> Cal
```

---

## Payoff / max / loss / breakeven

Payoff is **not** a simple expiry diagram in one \(T\)—depends on residual value of the long leg when the short expires. Textbook “max profit if spot near strike at near expiry” is a heuristic, path- and vol-dependent.

Max loss often near net debit paid (if structured as debit calendar)—still model/assumption dependent when managing early.

---

## Greeks / vol / theta

Often long vega (far leg) and position theta that depends on calendar; short near-term theta may dominate short-term decay narratives. Spot delta near zero if strikes aligned—fragile.

---

## Typical use (descriptive)

Views on term structure of vol / quiet near-term realized move.

---

## Failure modes

- Large spot move → both legs lose structure value.  
- Term-structure shift against the position.  
- Earnings in the wrong window.  
- Liquidity mismatch across expiries.

---

## Liquidity / assignment / costs

Short near leg: assignment risk (American). Rolling costs high. Bid/ask on two expiries.

---

## How Robber Baron might evaluate (PLANNED)

Simulate joint path of spot **and** surface (or at least near/far IV); mark long leg at near expiry under scenario surfaces; do not use single static payoff cartoon as truth.

---

## Related

- [diagonal-spreads.md](10-strategies/diagonal-spreads) · [../09-options/volatility-surface.md](../09-options/volatility-surface.md)  
