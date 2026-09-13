# Case Study: ML vs Simple Model

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

When does a machine-learning forecast deserve to replace (or sit beside) a simple statistical baseline in Robber Baron research?

---

## DATA

- Same PIT feature matrix for both models  
- Identical walk-forward folds  
- Identical evaluation metrics (calibration, distributional scores, downstream strategy utility—not only accuracy)  

---

## HYPOTHESIS

**Common claim:** More flexible ML will dominate linear/simple models.  
**Working hypothesis for Robber Baron:** ML wins only if it improves **validated** forecast distributions or downstream risk-adjusted research metrics after costs—not if it wins a leaky leaderboard.

---

## METHOD (PLANNED)

1. Define a simple baseline (e.g., historical vol, EWMA, sparse linear model)  
2. Train ML candidate under purged CV / walk-forward  
3. Compare probabilistic scores and calibration  
4. Feed both forecasts into the same strategy + Monte Carlo + risk harness  
5. Prefer the simpler model on ties (Occam as operational policy)  

---

## FAILURE MODES

- Different feature sets secretly favoring ML  
- Tuning ML for many hours while baselines get defaults  
- Reporting classification accuracy irrelevant to PnL utility  
- Ignoring regime shifts where both fail  

---

## EVIDENCE STANDARD

ML is preferred only with:

- Pre-registered metrics  
- Nested validation or strict walk-forward  
- Stable gains across multiple periods  
- Honest cost of complexity (ops, drift, interpretability)  

---

## CONCLUSION

Robber Baron’s ADR-008 stance stands: ML is a **forecast tool**, not a trade oracle. Complexity must pay rent in validation. Cross-link: [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md).
