# Case Study: ML Strategy

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

How does a machine-learning signal become a strategy hypothesis in Robber Baron without collapsing into “model says buy”?

---

## DATA

- ML forecast distributions / calibrated probabilities  
- Mapping layer to admissible structures  
- Cost model and risk budgets  
- Validation reports for the ML stage **and** the strategy stage  

---

## HYPOTHESIS

ML contributes upstream information; strategy logic and Monte Carlo evaluate decisions. Skipping the middle layers creates unfalsifiable trading bots.

---

## METHOD (PLANNED)

```text
Features → ML forecast distribution → strategy selection → Monte Carlo → risk → validation → ResearchResult
```

1. Freeze ML artifact with model card  
2. Translate outputs to \(\hat{F}\) objects the strategy engine understands  
3. Select structures under constraints  
4. Simulate and risk  
5. Attribute P&L variance to forecast error vs structure choice vs costs  

---

## FAILURE MODES

- Directly regressing future returns into position size  
- Retraining every day without embargo  
- Hiding discrete strategy choices inside a neural net action head without evaluation harness  
- Claiming RL “policies” without counterfactual discipline  

---

## EVIDENCE STANDARD

Both stages need metrics: forecast quality **and** strategy utility. Improving one while destroying the other is not success.

---

## CONCLUSION

“ML strategy” in Robber Baron means **composed research**, not a single opaque policy. Aligns with ADR-008 and [`../10-strategies/ml-to-strategy-selection.md`](../10-strategies/ml-to-strategy-selection.md).
