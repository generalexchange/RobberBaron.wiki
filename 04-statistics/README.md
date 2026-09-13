# Statistics Domain Index

> **Status:** RESEARCH / PLANNED. Software implementation does not exist in this repository. These pages are the quantitative grammar Robber Baron must eventually speak—not APIs that already run.
>
> Brand: **Robber Baron**. Upstream: Floppydisk market state. Downstream: forecasts, Monte Carlo, strategy, risk.
>
> Companions: [`../00-overview/philosophy.md`](../00-overview/philosophy.md), [`../00-overview/research-methodology.md`](../00-overview/research-methodology.md), [`../05-time-series/README.md`](../05-time-series/README.md), [`../06-machine-learning/README.md`](../06-machine-learning/README.md).

---

## Why statistics first

Every forecast Robber Baron will ever emit is a claim under uncertainty. Statistics is the language of that claim: how we summarize, how we model randomness, how we test, how we refuse to confuse a fitted residual with a law of nature.

Markets are not i.i.d. coin flips. That does not retire statistics—it makes the assumptions visible and the failures diagnosable.

> **IMPORTANT**
> A number without a generative story is decoration. A *p*-value without a design is theater. Robber Baron documentation treats both as hazards.

---

## How to read these pages

Each page is an immersive textbook chapter with three levels:

| Level | Name | Intent |
|-------|------|--------|
| **L1** | Simple | Intuition you can explain at a whiteboard |
| **L2** | Practical | What a researcher does with data, plots, and protocols |
| **L3** | Mathematical | Definitions, estimators, asymptotics—cited by name/year, not copied |

Callouts:

- **IMPORTANT** — process or epistemic constraint  
- **WARNING** — common failure in finance  
- **RESEARCH NOTE** — open question or planned evaluation  

Status badges on every page: **PLANNED** (software), **RESEARCH** (knowledge binding).

---

## Core foundations

| Document | Focus |
|----------|-------|
| [descriptive-statistics.md](04-statistics/descriptive-statistics) | Location, scale, shape, empirical summaries |
| [probability.md](04-statistics/probability) | Sample spaces, measures, random variables |
| [distributions.md](04-statistics/distributions) | Families used in finance and their misuse |
| [conditional-probability.md](04-statistics/conditional-probability) | Conditioning, Bayes’ rule as bookkeeping |
| [bayesian-statistics.md](04-statistics/bayesian-statistics) | Priors, posteriors, predictive distributions |
| [hypothesis-testing.md](04-statistics/hypothesis-testing) | Tests as decision procedures under error rates |
| [confidence-intervals.md](04-statistics/confidence-intervals) | Interval estimation and misinterpretation |
| [correlation.md](04-statistics/correlation) | Dependence summaries and pitfalls |
| [covariance.md](04-statistics/covariance) | Second moments, portfolios, instability |
| [regression.md](04-statistics/regression) | Linear models as conditional expectation engines |
| [robust-statistics.md](04-statistics/robust-statistics) | Outliers, heavy tails, breakdown |
| [resampling.md](04-statistics/resampling) | Permutation and related resampling ideas |
| [bootstrap.md](04-statistics/bootstrap) | Bootstrap uncertainty—with serial dependence caveats |

---

## Map to Robber Baron pipeline (PLANNED)

```mermaid
flowchart TD
  A[Floppydisk PIT series] --> B[Descriptive QC]
  B --> C[Distributional assumptions]
  C --> D[Estimators / models]
  D --> E[Intervals / tests / posteriors]
  E --> F[Forecast distributions]
  F --> G[Monte Carlo / strategy / risk]
```

Statistics does not end at “mean and std.” It ends when uncertainty is carried forward in a form strategy and risk layers can consume.

---

## Cross-domain links

- Time dependence and forecasting: [`../05-time-series/README.md`](../05-time-series/README.md)  
- Learning algorithms that *use* these ideas: [`../06-machine-learning/README.md`](../06-machine-learning/README.md)  
- Finance-specific validation hazards: [`../07-financial-machine-learning/README.md`](../07-financial-machine-learning/README.md)  
- Walk-forward ADR: [`../01-architecture/adr/ADR-010-walk-forward-validation.md`](../01-architecture/adr/ADR-010-walk-forward-validation.md)  

---

## Literature compass (name/year only)

Readers should treat classic sources as **anchors**, not as text to reproduce:

- Casella & Berger (2002) — statistical inference foundations  
- Wasserman (2004) — all-of-statistics survey style  
- Greene (various editions) — econometric regression practice  
- Cont (2001) — empirical properties of asset returns  
- López de Prado (2018) — financial ML protocol warnings (conceptual citation only)

> **RESEARCH NOTE**
> Citation here means “go read the original.” It does not authorize paraphrasing protected textbook exposition into this repo.

---

## Reminder

**Prediction is not proof.** Descriptive moments of yesterday’s returns do not authorize tomorrow’s P&L. Robber Baron will use these tools to *discipline* claims—not to launder them.

---

*Summarize carefully. Condition honestly. Refuse theater.*
