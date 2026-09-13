# Deep Learning Literature

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Foundations

**Goodfellow, Bengio & Courville — *Deep Learning*** (TEXTBOOK) covers backprop, CNNs, RNNs, regularization, and optimization basics.

Sequence modeling lineage: LSTM (Hochreiter & Schmidhuber, 1997), attention / **Transformers** (Vaswani et al., 2017, “Attention Is All You Need”) — PRIMARY / PEER-REVIEWED for the transformer paper.

---

## Time-series & foundation models

Emerging PEER-REVIEWED and WORKING-PAPER literature on temporal fusion, patching, and time-series foundation models evolves quickly. Robber Baron docs should date-check claims (**as of documentation pass 2026-09**) and demand financial validation—not ImageNet transfer myths.

---

## Finance-specific caution

Deep models increase capacity and leakage surface area. Without purged splits and baselines, they are overfitting engines. Prefer:

1. Strong classical baselines  
2. Calibration of probabilistic heads  
3. Drift monitoring  
4. Compute-economics awareness  

---

## RL literature (pointer)

Sutton & Barto TEXTBOOK underpins RL vocabulary. Financial RL faces nonstationarity and counterfactual evaluation hard problems—see financial-ml RL notes; do not equate sim rewards with deployable policies.

---

## Cross-links

- [`../06-machine-learning/transformers.md`](../06-machine-learning/transformers.md)  
- [`../06-machine-learning/neural-networks.md`](../06-machine-learning/neural-networks.md)  
- [`../07-financial-machine-learning/reinforcement-learning.md`](../07-financial-machine-learning/reinforcement-learning.md)  
