# Protective Put

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

**Long stock + long put** (married put). Floor near \(K\), upside retained minus premium.

```mermaid
flowchart LR
  Stock[Long stock] --> PP[Protective put]
  Put[Long put] --> PP
```

---

## Payoff / max / breakeven

| Item | Intuition |
|------|-----------|
| Floor | Roughly \(K - p\) effective vs stock purchase basis (state basis) |
| Max profit | Unlimited minus premium drag |
| Max loss | Limited vs unprotected stock |
| Breakeven | Stock basis \(+ p\) (schematic) |

---

## Greeks / vol / theta

Delta between 0 and 1; long gamma/vega from put; negative theta from put. Insurance has a carry cost in many regimes—measure it, don’t narrate it away.

---

## Typical use (descriptive)

Downside insurance on a long holding.

---

## Failure modes

- Death by a thousand premia (repeated rolls).  
- Put too far OTM → useless in moderate selloffs.  
- IV rich at entry.

---

## Liquidity / assignment / costs

Costs stack: stock + put. Rolling puts needs protocol. Assignment not the main issue on the long put leg.

---

## How Robber Baron might evaluate (PLANNED)

Compare P&amp;L distributions: naked stock vs protective put vs collar; cost of ES reduction; roll policies under \(\hat{F}\). No claim that insurance “pays for itself.”

---

## Related

- [collars.md](10-strategies/collars) · [covered-call.md](10-strategies/covered-call) · [long-put.md](10-strategies/long-put)  
