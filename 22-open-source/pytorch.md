# PyTorch

> **As of:** documentation pass 2026-09  
> **Status:** RESEARCH / dependency survey  
> **License:** BSD-style — **verify before vendoring**  
> **Stack position:** Optional deep learning / autodiff runtime (beside classical sklearn)

---

## Simple View

PyTorch is a **tensor computation and deep learning** framework with dynamic graphs, strong GPU support, and a dominant research culture (transformers, sequence models, representation learning).

Robber Baron may use PyTorch when classical models are insufficient for representation-heavy forecasts—never as a magic trade button.

> **IMPORTANT**
> Deep models multiply capacity *and* overfitting surface area. Without walk-forward discipline, a larger net is a larger narrative engine.

---

## Purpose

PyTorch (Paszke et al., 2019, NeurIPS systems track lineage; Meta/Linux Foundation governance evolution—verify current stewardship when citing) provides:

- `torch.Tensor` with autograd
- `nn.Module` composition
- Optimizers, data loaders, GPU/accelerator backends
- Ecosystem for transformers, forecasting nets, and research prototypes

Role in RB: optional DL path feeding **forecast distributions**, not order routers.

---

## Strength

| Strength | Robber Baron angle |
|----------|-------------------|
| Research velocity | Rapid prototyping of sequence / attention models |
| Autograd | Custom losses (pinball, CRPS-style, utility proxies) |
| GPU | Feasible training for larger nets |
| Ecosystem | Hugging Face / TS libraries often speak PyTorch |
| Debugging | Eager execution friendlier than pure graph modes |

---

## Weakness

| Weakness | Risk |
|----------|------|
| Complexity tax | Harder reproducibility; more knobs to fish |
| Ops burden | CUDA drivers, device drift, nondeterminism |
| Data leakage still possible | Fancy model ≠ clean \(\mathcal{I}_t\) |
| Overkill | Many panels need linear/boosting baselines first |
| Not QuantLib | Does not price American options correctly by itself |

> **WARNING**
> Reporting a single lucky seed’s Sharpe from a transformer study is anecdote, not evidence. Prefer multi-seed, nested validation, and pre-registered metrics.

---

## License (careful)

- **Commonly cited:** BSD-style (PyTorch license family)—**verify** the exact LICENSE for the version you pin.
- Retain notices; track third-party CUDA/cuDNN terms separately when distributing binaries.
- See [license-analysis.md](22-open-source/license-analysis).

---

## Three levels of use

### Level 1 — Simple

Use PyTorch only after sklearn/boosting baselines exist; train a small MLP on standardized features with time-based splits.

### Level 2 — Practical

- Log architecture hashes, seeds, data versions (MLflow-class tracking).
- Prefer probabilistic heads (quantiles, mixtures) aligned to RB forecast objects (**PLANNED**).
- Freeze preprocessing outside the net when possible to reduce silent train/serve skew.

### Level 3 — Deep

- Sequence models with strict causal masking; audit lookback windows against PIT.
- Distillation / CoreML export paths if local deploy ADR-006 becomes real—treat as separate engineering program.
- Uncertainty: ensembles, MC dropout (interpret carefully), or explicit distributional outputs—not vibes.

---

## Architecture lessons

1. **DL is a module, not the identity of Robber Baron.**
2. **Export boundaries matter:** research PyTorch → validated forecast artifact → strategy layer.
3. **Determinism settings** are part of the protocol when claiming reproducibility.
4. **JAX vs PyTorch:** pick one primary DL stack for the team unless there is a clear split (see [jax.md](22-open-source/jax)).

---

## Robber Baron integration potential

| Area | Potential |
|------|-----------|
| Representation / sequence forecasts | Optional high |
| Utility-custom losses | Optional high |
| Mandatory core depend | No — justify |
| Execution | None (General.exchange — EXTERNAL) |

---

## What NOT to duplicate

- Autograd engines
- GPU tensor runtimes
- Yet another “financeTransformer” repo without validation hooks

---

## Relevance

**Medium–high optional.** Central if deep forecasting becomes a research pillar; otherwise keep classical stack primary.

Related: [jax.md](22-open-source/jax), [scikit-learn.md](22-open-source/scikit-learn), [`../06-machine-learning/transformers.md`](../06-machine-learning/transformers.md), ADR-006 / ADR-008.

---

## References (pointers)

- Paszke, A., et al. (2019). PyTorch: An Imperative Style, High-Performance Deep Learning Library. *NeurIPS*.
- Vaswani, A., et al. (2017). Attention Is All You Need.
- Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning*.
