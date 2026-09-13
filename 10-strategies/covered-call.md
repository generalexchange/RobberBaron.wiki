# Covered Call

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification of mechanics ≠ profitability.

---

## Structure

**Long** underlying shares (typically 100 per contract) **+ short** call (often OTM or ATM).

```mermaid
flowchart LR
  Stock[Long stock] --> CC[Covered call]
  ShortCall[Short call] --> CC
```

---

## Payoff (held to expiry, schematic)

At expiry, per share intuition: stock P&amp;L plus short call payoff \(-(S_T-K)^+\), net of premium received \(c\).

Upside capped near \(K\); downside still roughly that of long stock, cushioned only by premium.

---

## Max profit / max loss / breakeven

| Quantity | Textbook (European-style intuition) |
|----------|-------------------------------------|
| Max profit | \((K - S_0) + c\) if \(S_0 < K\) (approx; state entry price) |
| Max loss | Large (stock → 0), reduced by \(c\) |
| Breakeven | Roughly \(S_0 - c\) |

> **WARNING**
> Early assignment, dividends, and gaps break tidy textbook maxima.

---

## Greeks (qualitative)

| Greek | Typical net |
|-------|-------------|
| Delta | Long, less than 100 shares equivalent |
| Gamma | Short |
| Theta | Often positive (short option) |
| Vega | Short |

---

## Vol / theta exposure

Benefits if realized/IV fall and stock stays below \(K\); hurt by rallies through \(K\) (opportunity cost) and by crashes (stock loss >> premium).

---

## Typical use (descriptive)

Described in industry as income overlay on long equity—**not** endorsed here.

---

## Failure modes

- Meltdown in underlying.  
- Strong rally → capped upside / assignment.  
- IV crush already priced; little premium left.  
- Dividend-driven early assignment.

---

## Liquidity / assignment / costs

Prefer liquid strikes; short calls can be assigned anytime (American). Costs: stock + option spreads, borrow if using synthetics, commissions.

---

## How Robber Baron might evaluate (PLANNED)

1. Bind forecast distribution over \(S\) (and optional divs).  
2. MC paths with assignment policy + dividend calendar.  
3. Compare vs long stock baseline.  
4. Score ES, drawdown, opportunity cost of capping—not “yield %” alone.  

**Never claim profitability from a green backtest.**

---

## Related

- [protective-put.md](10-strategies/protective-put) · [collars.md](10-strategies/collars) · [../09-options/early-exercise.md](../09-options/early-exercise.md)  
