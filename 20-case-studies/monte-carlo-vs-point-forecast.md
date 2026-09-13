# Case Study: Monte Carlo vs Point Forecast

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

Why does Robber Baron insist on Monte Carlo / distributional forecasts instead of optimizing strategies against a single predicted price?

---

## DATA

- Any forecast task with nontrivial uncertainty  
- Strategy with nonlinear payoffs (options especially)  
- Risk constraints (drawdown, ES, margin)  

---

## HYPOTHESIS

For nonlinear payoffs, the **expectation of payoff under a distribution** is not the payoff of the expected path. Point forecasts systematically mis-rank structures.

---

## METHOD (PLANNED)

1. Take a point forecast \(p_{t+h}\) and a distributional forecast \(\hat{F}_{t+h}\)  
2. Evaluate the same option strategy under (a) payoff(\(p\)) and (b) average payoff over samples from \(\hat{F}\) / MC paths  
3. Show rank reversals  
4. Add risk constraints; show point-based “optimal” structures violating tail budgets  

---

## FAILURE MODES

- Confusing Monte Carlo theater (pretty fans) with calibrated distributions  
- Using MC with too few paths for tail metrics without error bars  
- Double-counting risk by mixing risk-neutral and real-world measures carelessly  

---

## EVIDENCE STANDARD

Demonstrate at least one concrete structure ranking that flips when moving from point to distribution. No need for live alpha claims.

---

## CONCLUSION

ADR-007 stands: Monte Carlo is the **uncertainty engine**. Point forecasts may exist as summaries, not as strategy oracles. See [`../11-monte-carlo/monte-carlo-overview.md`](../11-monte-carlo/monte-carlo-overview.md).
