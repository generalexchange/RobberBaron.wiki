# Case Study: Straddle

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

When should research prefer a long (or short) straddle over directional structures given a volatility-centric view?

---

## DATA

- Implied vs forecast realized vol over horizon  
- Event calendar context (earnings, etc.) if used—must be PIT  
- Chain liquidity and strike granularity  
- Cost of entry (two premiums) and exit assumptions  

---

## HYPOTHESIS

A straddle is appropriate when the **dominant research claim** is about magnitude of move (or IV mispricing relative to forecast distribution), not sign.

---

## METHOD (PLANNED)

1. Separate directional edge from volatility edge in the forecast object  
2. Price structure under market IV; simulate under research dynamics  
3. Evaluate vega/theta pathways, not only terminal P&L  
4. Compare to strangle / wingy alternatives for cost efficiency  

---

## FAILURE MODES

- “IV is high” without a calibrated forecast of realized  
- Holding through events with undefined jump model  
- Short straddles sized on average days, blown up on tails  
- Treating Black–Scholes greeks as reality under jumps  

---

## EVIDENCE STANDARD

Show distribution of P&L under at least one jump/fat-tail sensitivity. Point estimates of “edge in vol points” are insufficient alone.

---

## CONCLUSION

Straddles encode **volatility hypotheses**. Robber Baron should route them through Monte Carlo and explicit vol models, not slogan-based “buy vol.” See [`../10-strategies/straddle.md`](../10-strategies/straddle.md).
