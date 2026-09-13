# Straddle

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

**Call + put** same strike (often ATM) same expiry. Long straddle = long both; short straddle = short both.

---

## Payoff / max / breakeven

Long: profit if \(|S_T - K| >\) total premium; max loss = premium; upside theoretically unlimited. Short: max profit = premium; risk large/unlimited (call side).

---

## Greeks / vol / theta

Long: long gamma, long vega, negative theta, delta ~0 if ATM. Short: opposite. Classic vol view expressed in vanillas.

---

## Typical use (descriptive)

Long: expect large move / IV rise. Short: expect containment / IV fall—with large risk.

---

## Failure modes

Long: IV crush after event; small move. Short: jump / trend; naked risk.

---

## Liquidity / assignment / costs

ATM usually liquid; short legs assignment risk; margin heavy on shorts.

---

## How Robber Baron might evaluate (PLANNED)

Compare forecast total variation / density outside breakevens vs implied move from premium; MC with event jumps; never equate “IV high” with “short straddle.”

---

## Related

- [strangle.md](10-strategies/strangle) · [iron-butterfly.md](10-strategies/iron-butterfly) · [../09-options/implied-volatility.md](../09-options/implied-volatility.md)  
