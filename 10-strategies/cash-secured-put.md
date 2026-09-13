# Cash-Secured Put

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

**Short put** + cash reserved to buy the stock at strike if assigned (\(\approx 100\times K\) per contract, rules vary).

```mermaid
flowchart LR
  Cash[Cash collateral] --> CSP[Cash-secured put]
  SP[Short put] --> CSP
```

---

## Payoff

Premium \(p\) received; if \(S_T < K\), obligation to buy at \(K\) (economic loss \(K-S_T\) net of premium). If \(S_T \ge K\), keep premium (European expiry view).

---

## Max profit / max loss / breakeven

| Quantity | Textbook |
|----------|----------|
| Max profit | Premium \(p\) |
| Max loss | \(\approx K - p\) (stock to 0) |
| Breakeven | \(K - p\) |

---

## Greeks / vol / theta

Short delta (negative), short gamma, short vega, often long theta. Quiet markets + stable/rising underlying favor the short put **pathwise in many samples**—not a guarantee.

---

## Typical use (descriptive)

Framed as “get paid to potentially buy” at a net effective price—descriptive industry language only.

---

## Failure modes

- Crash / gap through strike.  
- IV spike marks.  
- Forced assignment into unwanted stock.  
- Collateral opportunity cost / rates.

---

## Liquidity / assignment / costs

Assignment risk elevated when deep ITM. Spreads on OTM puts can be wide. Cash drag matters in research cost models.

---

## How Robber Baron might evaluate (PLANNED)

MC under fat-tailed \(\hat{F}\); track assignment events; compare to outright long stock at \(K-p\); report tail ES and collateral utilization. No profit claims.

---

## Related

- [covered-call.md](10-strategies/covered-call) · [vertical-spreads.md](10-strategies/vertical-spreads) · [long-put.md](10-strategies/long-put)  
