# Case Study: Options Pricing

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

What does it mean for Robber Baron to “price” an option—and how do we avoid confusing model values, market quotes, and research forecasts?

---

## DATA

- Market option quotes (bid/ask) as-of  
- Underlying, rates, dividends/borrow assumptions  
- Chosen model class (Black–Scholes, local vol, stochastic vol, etc.)  
- Calibration instruments and penalties  

---

## HYPOTHESIS

Model prices are **maps from assumptions to values**. Edge exists only relative to a research measure and costs—not because a formula outputs a number different from mid.

---

## METHOD (PLANNED)

1. Separate: market mid, model price under calibrated risk-neutral measure, and value under real-world research measure  
2. Document calibration set and residual errors across the surface  
3. Propagate parameter uncertainty via Monte Carlo / bootstrap  
4. Never mark research “alpha” as the gap between BS and mid alone  

---

## FAILURE MODES

- Fitting until every wing is perfect (overfit surface)  
- Using sticky-delta stories inconsistently with simulation dynamics  
- Ignoring American early exercise when it matters  
- Citing textbook Greeks as P&L predictors under jumps  

---

## EVIDENCE STANDARD

Pricing modules must state measure, assumptions, and calibration residuals. Cross-check against QuantLib-class references conceptually (license-aware integration later)—without copying proprietary implementations.

---

## CONCLUSION

Options pricing in Robber Baron is infrastructure for **strategy evaluation**, not a claim of arb. See [`../09-options/`](../09-options/) and literature summaries in [`../21-literature/options-literature.md`](../21-literature/options-literature.md).
