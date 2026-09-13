# Machine Learning Literature

> **Status:** RESEARCH survey  
> **As of:** documentation pass 2026-09

---

## Classical supervised learning

**Hastie, Tibshirani & Friedman — *Elements of Statistical Learning*** (TEXTBOOK) covers linear methods, trees, boosting, SVM, model selection, and the bias–variance tradeoff that Robber Baron baselines rely on.

**Bishop — *PRML*** (TEXTBOOK) emphasizes probabilistic models and graphical model intuition useful for calibration talk.

Key algorithmic PRIMARY/PEER-REVIEWED roots (cite specifically when implementing):

- Ridge / Tikhonov regularization lineage  
- Lasso (Tibshirani, 1996)  
- Random forests (Breiman, 2001)  
- Gradient boosting (Friedman, 2001) → practical XGBoost/LightGBM engineering papers  

---

## Model selection & generalization

Cross-validation theory and stability literature caution that i.i.d. CV ≠ financial CV. Robber Baron defers specializations to financial-ml literature while keeping ESL-style discipline on overfitting.

---

## Unsupervised & representation

Clustering, PCA, and manifold methods appear as feature tools—not alpha engines by themselves. Evaluate downstream utility.

---

## What to avoid when citing ML papers

- Equating ImageNet wins with market edge  
- Dropping architecture names without validation design  
- Reproducing paper abstract walls of text into docs  

---

## Cross-links

- [`../06-machine-learning/`](../06-machine-learning/)  
- [`financial-ml-literature.md`](21-literature/financial-ml-literature)  
- [`deep-learning-literature.md`](21-literature/deep-learning-literature)  
