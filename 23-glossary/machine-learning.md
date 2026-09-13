# Glossary: Machine Learning

> **As of:** documentation pass 2026-09

**Accuracy** — Fraction correct in classification; often insufficient for finance decisions.

**AUC / ROC** — Ranking metrics for scorers; not PnL.

**Baseline** — Simple model that complex models must beat under the same protocol.

**Bias–variance trade-off** — Error decomposition intuition for model capacity.

**Calibration (ML)** — Alignment between predicted probabilities and observed frequencies.

**Cross-validation (CV)** — Resampling evaluation; finance often needs purged/embargoed variants.

**Dropout** — Regularization in neural nets.

**Embedding** — Vector representation of entities or documents (also RAG).

**Ensemble** — Combination of models (bagging, boosting, stacking).

**Feature** — Input variable; must be PIT-safe in Robber Baron.

**Feature drift** — Change in input distribution over time.

**Gradient boosting** — Additive tree ensembles trained on residuals/gradients.

**Hyperparameter** — Config controlling training, not learned as primary weights.

**IID** — Independent and identically distributed; returns usually are not.

**Label** — Training target; choice dominates outcomes in financial ML.

**Leakage** — Illegal information flow from future (or test) into training/features.

**Loss function** — Training objective; should reflect probabilistic goals when possible.

**Meta-labeling** — Secondary model on whether a primary signal’s bets succeed (AFML culture).

**Model drift** — Predictive relationship changes over time.

**Overfitting** — Fitting noise or non-repeatable structure; endemic in backtests.

**Pipeline** — Composed transforms + estimator with joint fit semantics.

**Regularization** — Penalty or constraint reducing effective capacity (L1/L2, early stopping, …).

**Representation learning** — Models that learn features rather than using only handcrafted ones.

**Supervised / unsupervised / RL** — Learning paradigms; RL-for-trading is high caution.

**Train/validation/test** — Splits; in time series, ordering and purge matter.

**Transformer** — Attention-based architecture (Vaswani et al. lineage).

**Walk-forward** — Sequential train/test advancing through time (ADR-010).
