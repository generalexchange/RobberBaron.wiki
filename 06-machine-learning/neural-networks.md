# Neural Networks

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.
>
> Brand: **Robber Baron**. Companions: [`transformers.md`](06-machine-learning/transformers), [`gradient-boosting.md`](06-machine-learning/gradient-boosting), [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md), [`../07-financial-machine-learning/regularization.md`](../07-financial-machine-learning/regularization.md), [`../01-architecture/python-rust-coreml.md`](../01-architecture/python-rust-coreml.md).

---

## What it is

**Neural networks** compose parameterized nonlinear maps (layers) trained by gradient-based optimization on a loss. MLPs, CNNs, RNNs/LSTMs, temporal convnets, and deeper sequence models all sit under this umbrella; transformers get their own page.

---

## Math intuition & core equations

MLP sketch:

\[
f(x)=W_L\sigma(W_{L-1}\sigma(\cdots\sigma(W_1 x)\cdots))
\]

Train \(\min_\theta \sum_i \ell(f_\theta(x_i),y_i)+\Omega(\theta)\) via SGD/Adam on minibatches. Universal approximation theorems say wide nets can approximate continuous functions on compacts—**existence ≠ learnability on noisy nonstationary finance data**.

---

## Simple / Practical

Nets are flexible function approximators. On small tabular financial datasets, they frequently lose to well-regularized GBM/linear models. They become interesting for representation learning across many series, multimodal inputs (prices + text embeddings), or when sequence structure is rich—*still* requiring classical baselines.

> **WARNING**
> “We used deep learning” is not an edge. Walk-forward deltas vs ridge/GBM/ARIMA are the edge claim—if any.

---

## Strengths

- Flexible architectures  
- Representation learning / transfer potential  
- Multimodal fusion  
- Probabilistic heads (MDN, quantile heads) possible  

## Weaknesses

- Data hungry relative to SNR  
- Many knobs; easy overfit  
- Opaque  
- Compute & ops complexity  
- Nonconvex training variability  

## Financial applications

- Sequence models for returns/vol (vs classical)  
- Learned embeddings of market states  
- Combining numeric + context vectors from RAG  
- Local deployment research (Core ML path—ADR intent)  

## Failure modes

- Architecture shopping on one test decade  
- Batch norm / dropout masking leakage bugs  
- Train/val contamination via random splits  
- Ignoring costs when thresholding outputs  

## Feature requirements

Normalized inputs; careful sequence windows without peeking; PIT feature tensors.

## Training considerations

Early stopping on time val; weight decay; learning-rate schedules; multiple seeds; smaller models first; monitor calibration.

## Validation

Walk-forward; seed robustness; baseline zoo; regime-stratified scores.

## Interpretation

Limited—saliency/Integrated Gradients are hypotheses, not proofs. Prefer simpler challengers for explainability SLAs.

## Computational cost

High vs trees/linear; GPU often needed for large nets; inference cost matters for production plans.

## Robber Baron use case (PLANNED)

**Intent:** Optional deep models when baselines fail by pre-registered margins; artifacts include architecture cards and seed ensembles.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`transformers.md`](06-machine-learning/transformers)  
- [`time-series-foundation-models.md`](06-machine-learning/time-series-foundation-models)  
- [`../01-architecture/adr/ADR-006-coreml-local-deploy.md`](../01-architecture/adr/ADR-006-coreml-local-deploy.md)  

---

*Depth is capacity. Capacity without protocol is theater.*
