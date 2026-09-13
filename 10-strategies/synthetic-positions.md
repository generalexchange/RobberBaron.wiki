# Synthetic Positions

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

Using put–call parity relations to replicate exposures:

| Synthetic | European intuition |
|-----------|--------------------|
| Synthetic long stock | Long call + short put (same \(K\)) |
| Synthetic short stock | Short call + long put |
| Synthetic long call | Long stock + long put |
| Synthetic short put | etc. |

Borrow, dividends, and American early exercise break perfect parity—treat as approximate.

---

## Payoff / max / breakeven

Matches underlying-like payoff plus financing/premium nets—model dependent.

---

## Greeks / vol / theta

Synthetic long ≈ delta-one with residual optionality if strikes/expiries mismatch; vega can cancel for matched European pairs.

---

## Typical use (descriptive)

Express directional views when stock locate/borrow differs; convert positions.

---

## Failure modes

- Parity breakdown (Americans, discrete divs).  
- Assignment on short leg.  
- Financing mis-modeled.  
- Corporate actions.

---

## Liquidity / assignment / costs

Two option legs vs stock; pin and exercise risk.

---

## How Robber Baron might evaluate (PLANNED)

Enforce parity bounds QC; simulate financing; compare synthetic vs cash equity under costs. No arb claims without capacity and fees.

---

## Related

- [../09-options/calls-and-puts.md](../09-options/calls-and-puts.md) · [multi-leg-strategies.md](10-strategies/multi-leg-strategies)  
