# Collars

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

**Long stock + long put + short call** (often put financed partly by call). Zero-cost collar is a special case when premiums offset—**not** guaranteed available or “free insurance.”

```mermaid
flowchart LR
  Stock[Long stock] --> Collar[Collar]
  Put[Long put] --> Collar
  Call[Short call] --> Collar
```

---

## Payoff / max / breakeven

Downside floored near put strike; upside capped near call strike; net premium shifts levels.

---

## Greeks / vol / theta

Delta reduced vs stock; put adds long vega/gamma; short call subtracts. Net often less volatile than naked stock—with capped upside.

---

## Typical use (descriptive)

Hedge a holding while limiting upside.

---

## Failure modes

- Rally far through short call (opportunity cost / assignment).  
- Put too far OTM.  
- Roll costs destroy economics.  
- “Zero cost” that embeds awful call strike.

---

## Liquidity / assignment / costs

Short call assignment; three instruments of friction.

---

## How Robber Baron might evaluate (PLANNED)

Efficient frontier of floor vs cap under \(\hat{F}\); compare protective put alone vs collar; track assignment. Research scores only.

---

## Related

- [protective-put.md](10-strategies/protective-put) · [covered-call.md](10-strategies/covered-call)  
