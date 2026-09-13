# Case Study: Strategy Selection

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

Given a forecast distribution and constraints, how should Robber Baron select among candidate option/equity structures?

---

## DATA

- Forecast object \(\hat{F}\) (and optional vol/context)  
- Universe of admissible structures (calls, puts, verticals, condors, …)  
- Objective function (e.g., expected shortfall-constrained expected utility)  
- Cost and liquidity filters  

---

## HYPOTHESIS

Strategy selection is an **optimization under uncertainty**, not a hard-coded map from “bullish” → “long call.”

---

## METHOD (PLANNED)

1. Enumerate or search structures under constraints  
2. Evaluate each under Monte Carlo paths from \(\hat{F}\) / joint dynamics  
3. Rank by objective; expose second-best and risk diagnostics  
4. Require baseline structures in the candidate set  
5. Emit explanation artifacts: which features of \(\hat{F}\) drove the choice  

---

## FAILURE MODES

- One-hot mapping from categorical sentiment to a favorite trade  
- Optimizing expected premium without tails  
- Ignoring liquidity—selecting fantasy wing strikes  
- Changing objectives after seeing winners (p-hacking structures)  

---

## EVIDENCE STANDARD

Selection engines must be tested on synthetic forecast shapes (strong bull, fat left tail, high vol) to verify intuitive mappings before claiming research value.

---

## CONCLUSION

Strategy selection sits after forecasts and before risk reporting in the pipeline. See [`../10-strategies/strategy-selection-engine.md`](../10-strategies/strategy-selection-engine.md).
