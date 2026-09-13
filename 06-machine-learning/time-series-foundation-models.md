# Time-Series Foundation Models

> **Status:** RESEARCH / PLANNED evaluation track. Implementation status: **PLANNED**. No weights, APIs, or benchmark numbers are claimed as running inside this repository.
>
> Brand: **Robber Baron**. Companions: [`transformers.md`](06-machine-learning/transformers), [`neural-networks.md`](06-machine-learning/neural-networks), [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md), [`../05-time-series/arma.md`](../05-time-series/arma.md), [`../05-time-series/garch.md`](../05-time-series/garch.md), [`../05-time-series/stationarity.md`](../05-time-series/stationarity.md), [`../07-financial-machine-learning/walk-forward-validation.md`](../07-financial-machine-learning/walk-forward-validation.md).

---

## What it is

**Time-series foundation models (TSFMs)** are large pretrained models intended to generalize across many series and domains, often via transformer-style architectures, patching, or hierarchical stacks. They promise zero-/few-shot forecasting analogous to large language models—**promises that must be tested against classical baselines under financial non-stationarity**.

> **IMPORTANT**
> Robber Baron policy: foundation models do **not** automatically beat ARIMA, ETS-style naive methods, GARCH (for vol), or strong tabular ML. Any RESEARCH claim requires head-to-head walk-forward evaluation on *our* PIT tasks. Public leaderboard wins on curated corpuses are not market edge.

---

## Simple View

A foundation model learns generic temporal patterns from vast collections of series, then adapts to a new series with little or no fine-tuning. Markets, however, change rules: regimes shift, microstructure evolves, relationships break. A pretrained prior can help—or can smuggle irrelevant seasonalities from electricity and traffic into equities.

Think of TSFMs as **strong, expensive hypotheses**, not oracles.

---

## Practical View — Evaluation protocol (PLANNED)

### Mandatory baselines

For each target/horizon/universe:

1. Naive (last value / seasonal naive as applicable)  
2. Historical mean / expanding mean  
3. ARIMA/ARMA family ([`../05-time-series/arima.md`](../05-time-series/arima.md))  
4. GARCH family when forecasting volatility ([`../05-time-series/garch.md`](../05-time-series/garch.md))  
5. Ridge / linear on lagged features  
6. Optional: GBM on tabular lags  

### Metrics

Point: MAE, RMSE, MASE. Probabilistic (when available): CRPS, log score, interval coverage. Stratify by vol regime and by era.

### Protocol hazards

- Leakage via series identity / future scaling stats  
- Contamination if pretraining corpus includes the evaluation assets’ future (license & chronology audits)  
- Multiple TSFM variants searched without multiplicity control  
- Fine-tuning windows that overlap test labels  

> **WARNING**
> If a TSFM only wins in calm low-vol years and collapses in breaks, the honest report says so. Do not average away the break.

---

## Model tour (conceptual, name-level)

The following sketches are **original summaries for RESEARCH literacy**, not reproductions of papers’ text. Always consult primary sources for claims and hyperparameters.

### TimesFM

Google’s TimesFM line explores decoder-style pretrained forecasting on large time-series corpora with patching ideas. **Research angle for Robber Baron:** zero-shot point forecasts as a competitor to local ARIMA; check horizon consistency and behavior on heavy-tailed financial returns after suitable transforms (log returns vs raw prices).

### Chronos

Amazon’s Chronos treats time series as tokenized value sequences for language-model-style training. **Research angle:** probabilistic tokenization may yield distributional forecasts—validate calibration on financial PIT tasks; watch quantization artifacts near jumps.

### Moirai

Salesforce’s Moirai targets universal forecasting with transformer architectures designed for cross-frequency / multivariate settings (details evolve by version). **Research angle:** multivariate equity panels—compare against factor + idiosyncratic classical structures; stress missing-data and asynchronous trading clocks.

### PatchTST

PatchTST patches time series into subseries tokens for transformer forecasting, emphasizing channel independence in multivariate settings. **Research angle:** strong academic baseline among patch transformers; still compare to linear/DLinear-style simple nets and ARIMA—literature has repeatedly shown simple models can win.

### iTransformer

iTransformer applies attention across variates (inverting typical time-as-token designs) for multivariate forecasting. **Research angle:** cross-sectional structure in markets—but correlations break in crises; evaluate crisis windows separately.

### N-BEATS

N-BEATS (Oreshkin et al.) uses deep fully-connected stacks with backward/forward residual links and optional interpretable trend/seasonality bases—**not** a transformer, but a foundational deep forecasting architecture that often remains competitive. **Research angle:** pure deep baseline without pretrained foundation weights; good control for “is pretraining doing anything?”

### N-HiTS

N-HiTS extends hierarchical interpolation / multi-rate ideas for long-horizon forecasting. **Research angle:** multi-horizon coherence vs stitching one-step models; compare long-horizon equity *level* forecasts cautiously—integrated processes make long-horizon levels treacherous.

---

## Mathematical View — Shared abstractions

Many TSFMs minimize a forecast loss over a large corpus \(\mathcal{D}\):

\[
\min_\theta\ \mathbb{E}_{(x,y)\sim\mathcal{D}}\big[\ell(f_\theta(x),y)\big]
\]

with \(x\) a context window and \(y\) a horizon window. Tokenization maps real values to discrete or continuous tokens; attention mixes tokens under causal or encoder-decoder masks.

**Transfer hypothesis:** parameters \(\theta\) pretrained on \(\mathcal{D}_{\mathrm{pre}}\) yield low risk on \(\mathcal{D}_{\mathrm{fin}}\) after little adaptation. This holds only when pretraining measure relates to finance’s conditional laws—often dubious under non-stationarity.

**Local vs global:** Classical ARIMA fits locally per series. TSFMs are global. Global wins when series share structure; loses when each name’s breaks dominate.

---

## Financial non-stationarity — specific failure modes

1. **Pretraining domain gap** — electricity seasonalities ≠ FOMC jumps.  
2. **Volatility clustering** — models strong on smooth series understate GARCH effects; compare vol forecasts explicitly.  
3. **Structural breaks** — tokenization trained pre-break misreads post-break scale.  
4. **Cross-section leakage** — multivariate models peeking across names with publication lags.  
5. **Survivorship in pretraining panels** — delisted names missing.  
6. **Evaluation on prices vs returns** — levels inflate apparent skill via persistence. Prefer economically meaningful targets.  

---

## Strengths (potential)

- Fast prototyping of forecasts across many series  
- Possible gains when local data are short but analogous structure exists  
- Probabilistic variants aid distributional pipelines  
- Shared infrastructure with transformer tooling  

## Weaknesses (expected)

- No free lunch vs classical methods  
- Opaque; hard to audit economically  
- Corpus chronology / license complexity  
- Compute cost  
- Risk of institutional overtrust in “foundation” branding  

---

## Feature / data requirements

- Clean PIT series with documented frequency  
- Explicit transforms (log, scaling)—scaling must be causal  
- Metadata (asset class, calendar) if model consumes it—without leakage  
- Holdout assets/eras never seen in fine-tuning  

## Training / adaptation considerations

- Zero-shot vs few-shot vs full fine-tune ablations  
- Freeze most weights first  
- Cap fine-tune budget pre-registered  
- Seed sensitivity  

## Validation

- Nested walk-forward  
- Baseline gate (must beat classical on registered primary score *or* document failure)  
- Calibration checks for probabilistic outputs  
- Crisis/high-vol strata mandatory  
- Multiplicity control across model zoo  

## Interpretation

Prefer forecast-error analytics and residual diagnostics over attention aesthetics. Economic narrative must come from humans, not token heatmaps ([`../08-rag-cag/llm-role.md`](../08-rag-cag/llm-role.md)).

## Computational cost

High relative to ARIMA/GARCH; batch carefully; consider distillation only after proven skill (**PLANNED** RESEARCH, not assumed).

---

## Robber Baron use case (PLANNED)

**Intent:** Maintain a TSFM evaluation harness that:

1. Runs TimesFM / Chronos / Moirai / PatchTST / iTransformer / N-BEATS / N-HiTS-style candidates as *adapters* behind a common forecast interface  
2. Always emits baseline deltas in the research archive  
3. Feeds only validated distributional forecasts downstream—never direct trade IDs  
4. Records corpus provenance constraints  

**Non-goals:** Claiming universal superiority; auto-trading on zero-shot outputs; hiding losses to classical methods.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`transformers.md`](06-machine-learning/transformers)  
- [`model-selection.md`](06-machine-learning/model-selection)  
- [`../05-time-series/forecasting.md`](../05-time-series/forecasting.md)  
- [`../07-financial-machine-learning/overfitting.md`](../07-financial-machine-learning/overfitting.md)  
- [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)  

---

*Foundation is a starting prior. Markets still grade on walk-forward.*
