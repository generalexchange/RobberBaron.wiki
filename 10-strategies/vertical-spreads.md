# Vertical Spreads

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

Same expiry, two strikes, same type (call vertical or put vertical). **Debit** (long closer ITM / nearer) or **credit** (short nearer, long wing).

Examples: bull call debit, bear call credit, bull put credit, bear put debit.

```mermaid
flowchart LR
  K1[Strike K1] --> Vert[Vertical]
  K2[Strike K2] --> Vert
```

---

## Payoff / max / breakeven

Defined risk: max loss and max gain bounded by strike width and net premium (textbook European hold-to-expiry).

| Type | Max profit | Max loss |
|------|------------|----------|
| Debit spread | Width − debit | Debit |
| Credit spread | Credit | Width − credit |

Breakevens: between strikes, shifted by net premium.

---

## Greeks / vol / theta

Net Greeks are differences of legs—often smaller than naked options. Credit spreads: typically short gamma/vega, long theta. Debit spreads: opposite tendency, still limited.

---

## Typical use (descriptive)

Directional view with capped risk/reward; credit spreads often marketed as “income”—treat as short convexity in a range.

---

## Failure modes

- Gap through short strike.  
- Pin risk near short strike.  
- Wing too thin / illiquid.  
- Early assignment on short American leg.

---

## Liquidity / assignment / costs

Two spreads to pay; defined-risk may have better margin than naked short. Assignment on short leg can temporarily break the “defined” picture until long leg is exercised/closed.

---

## How Robber Baron might evaluate (PLANNED)

Enumerate strikes from forecast quantiles; MC with jumps; compare debit vs credit expressions of same directional view; include early assignment scenarios. Rank under \(\Phi\) without profit claims.

---

## Related

- [iron-condor.md](10-strategies/iron-condor) · [butterfly.md](10-strategies/butterfly) · [multi-leg-strategies.md](10-strategies/multi-leg-strategies)  
