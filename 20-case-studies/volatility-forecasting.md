# Case Study: Volatility Forecasting

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

How should vol forecasts enter Robber Baron—as primary research objects, as Monte Carlo inputs, or as both—and how do we evaluate them honestly?

---

## DATA

- Realized vol estimators (and their pitfalls)  
- Implied vol time series / surfaces  
- HAR/GARCH/ML candidates under PIT features  
- Event calendars if used  

---

## HYPOTHESIS

Volatility is partially predictable at short horizons in a statistical sense, but forecast skill must be measured with proper scores and downstream utility—not with storytelling about a single crush/spike.

---

## METHOD (PLANNED)

1. Baseline: EWMA / GARCH-family / HAR  
2. ML candidates only with walk-forward  
3. Evaluate QLIKE / MSE on realized proxies carefully  
4. Feed forecasts into strategy MC; measure utility  
5. Monitor drift of vol models across regimes  

---

## FAILURE MODES

- Optimizing for levels while missing spikes  
- Mixing IV and RV without stating the target  
- Using future realized vol constructors incorrectly  
- Claiming trading edge from a tiny R²  

---

## EVIDENCE STANDARD

Pre-register the realized proxy and horizon. Show baselines. Separate statistical skill from monetizable skill after costs.

---

## CONCLUSION

Vol forecasting is central plumbing for options research. It remains a forecast—ADR-008 applies. See [`../05-time-series/garch.md`](../05-time-series/garch.md) and [`../09-options/volatility.md`](../09-options/volatility.md).
