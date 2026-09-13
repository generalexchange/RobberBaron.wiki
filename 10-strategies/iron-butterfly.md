# Iron Butterfly

> **Status:** RESEARCH / PLANNED — evaluation template, **not** a recommendation  
> **Brand:** Robber Baron  
> **Disclaimer:** Verification ≠ profitability.

---

## Structure

Same expiry: **short ATM call + short ATM put** (short straddle) **+ long OTM call + long OTM put** (wings). Defined-risk short straddle.

---

## Payoff / max / breakeven

Max profit if \(S_T\) pinned near short strike; max loss at wings minus net credit; breakevens roughly short strike \(\pm\) credit.

---

## Greeks / vol / theta

Short gamma/vega concentrated ATM; long theta; delta near zero if centered. More premium than condor typically; more local risk.

---

## Typical use (descriptive)

Stronger “pin / low realized” hypothesis with wings.

---

## Failure modes

- Any sizable move.  
- IV crush already done before entry.  
- Assignment on short ATM American options.

---

## Liquidity / assignment / costs

ATM shorts liquid but assignment risk higher; four-leg costs.

---

## How Robber Baron might evaluate (PLANNED)

Density of \(\hat{F}\) near ATM vs wings; MC pin vs jump mixtures; compare condor on same wing budget. Research ranking only.

---

## Related

- [iron-condor.md](10-strategies/iron-condor) · [butterfly.md](10-strategies/butterfly) · [straddle.md](10-strategies/straddle)  
