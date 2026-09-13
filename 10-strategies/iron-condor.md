# Iron Condor

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

Four legs, same expiry: **short OTM put** + **long further OTM put** + **short OTM call** + **long further OTM call** (put credit spread + call credit spread).

```mermaid
flowchart LR
  Pw[Long put wing] --> IC[Iron condor]
  Ps[Short put] --> IC
  Cs[Short call] --> IC
  Cw[Long call wing] --> IC
```

---

## Payoff / max / breakeven

| Item | Textbook |
|------|----------|
| Max profit | Net credit |
| Max loss | Wing width − credit (on the side that breaks) |
| Breakevens | Short strikes ± credit (schematic) |

Profitable if \(S_T\) between short strikes (expiry view).

---

## Greeks / vol / theta

Near flat delta if symmetric; **short gamma**, **short vega**, **long theta** typically. A bet on containment / IV decline—not a “collect rent” law of nature.

---

## Typical use (descriptive)

Range-bound short-premium structure with defined risk.

---

## Failure modes

- Trend or jump through a short strike.  
- IV spike.  
- Managing one side into a naked-ish book.  
- Pin risk.

---

## Liquidity / assignment / costs

Four legs of spread cost; assignment on shorts; wings must be liquid enough to actually define risk.

---

## How Robber Baron might evaluate (PLANNED)

Place shorts at forecast quantiles; stress jumps and vol shocks; compare to iron butterfly / strangle; report probability of max loss **under \(\hat{F}\)**—not as a promise. No profitability claims.

---

## Related

- [iron-butterfly.md](10-strategies/iron-butterfly) · [strangle.md](10-strategies/strangle) · [vertical-spreads.md](10-strategies/vertical-spreads)  
