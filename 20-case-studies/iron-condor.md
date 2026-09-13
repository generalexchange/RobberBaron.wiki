# Case Study: Iron Condor

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

Under what forecast and risk conditions is a short iron condor a coherent structure—and when is it merely picking up pennies in front of a regime shift?

---

## DATA

- Underlying price history and option chain as-of entry  
- Implied vol surface / skew context  
- Forecast distribution for underlying over holding horizon  
- Margin / buying-power constraints (conceptual)  
- Transaction cost assumptions for four legs  

---

## HYPOTHESIS

If the research forecast implies high probability of remaining inside a range, a short iron condor’s payoff matches the view **better than** a point call on direction—provided tails and gap risk are priced in simulation.

---

## METHOD (PLANNED)

1. Produce forecast distribution \(\hat{F}_{t+h}\)  
2. Map to condor strikes via objective function (yield vs shortfall)  
3. Monte Carlo paths through expiry/exit rule  
4. Aggregate P&L, max loss scenarios, margin paths  
5. Stress: vol crush vs vol spike; gap beyond wings  

---

## FAILURE MODES

- Using only expected move from ATM IV without distribution shape  
- Ignoring early assignment / pin risk approximations when relevant  
- Backtesting with mid fills on wide wing spreads  
- Selecting strikes by hindsight realized range  

---

## EVIDENCE STANDARD

A condor research result should report:

- Probability of max loss under the model  
- Sensitivity to vol surface mis-specification  
- Comparison to doing nothing / defined-risk alternatives  

---

## CONCLUSION

Iron condors are a **mapping from range-bound probabilistic views to structure**, not an income product by slogan. See [`../10-strategies/iron-condor.md`](../10-strategies/iron-condor.md) and [`../11-monte-carlo/`](../11-monte-carlo/).
