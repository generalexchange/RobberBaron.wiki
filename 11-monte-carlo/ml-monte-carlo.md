# ML × Monte Carlo

> **Status:** RESEARCH / PLANNED  
> **Brand:** Robber Baron  
> **Signature chapter** for the research stack.

---

## Simple View

This is the spine of Robber Baron:

```text
ML → forecast distribution → Monte Carlo → payoff → risk
```

Machine learning proposes a **law of motion / predictive distribution**. Monte Carlo **propagates** that law through nonlinear strategy payoffs. Risk summarizes the resulting cloud. Nothing in this chain authorizes “the model says buy.”

```mermaid
flowchart TB
  ML[ML model] --> F[Forecast distribution F-hat]
  F --> Gen[Path generator]
  Gen --> Cloud[Path cloud]
  Cloud --> Pay[Strategy payoff Π]
  Pay --> Risk[Risk functionals]
  Risk --> Score[Research score]
```

---

## Practical View

### Responsibilities

| Stage | Does | Does not |
|-------|------|----------|
| ML | Emit \(\hat{F}\) with horizon & features | Emit trades |
| MC | Sample paths / scenarios from \(\hat{F}\) (or compatible generator) | Fix model risk silently |
| Payoff | Apply \(\pi\) pathwise | Assume frictionless fantasy without flags |
| Risk | ES, DD, constraints | Claim profitability |

### Immersive lab narrative

You train a model under walk-forward discipline. It emits a predictive distribution for the next month’s equity path—wider tails than GBM. You propose three candidate structures: a debit call spread, an iron condor, a collar. Monte Carlo draws ten thousand futures from the forecast object. Each future settles each structure’s P&amp;L under cost assumptions. Expected shortfall and drawdown paint different winners than mean P&amp;L. You record a ResearchResult: seeds, \(K\), \(\Phi\), and uncertainty. You have **evaluated hypotheses**. You have not **minted alpha**.

> **IMPORTANT**
> Verification that this pipeline runs ≠ profitability. A green integration test is not an edge.

> **WARNING**
> Feeding point forecasts into MC as Dirac deltas reintroduces the false certainty ADR-008 forbids.

---

## Mathematical View

\[
\begin{aligned}
\hat{F}_{t,h} &= f_\theta(\mathcal{I}_t),\\
\omega^{(k)} &\sim \hat{F}_{t,h},\quad k=1..K,\\
\Pi^{(k)} &= \Pi(\omega^{(k)};\pi),\\
s(\pi) &= \Phi\big(\{\Pi^{(k)}\}\big).
\end{aligned}
\]

If \(\hat{F}\) is parametric (e.g. student-t returns + EWMA vol), the generator is explicit. If \(\hat{F}\) is an ensemble of scenarios, MC may reduce to weighted enumeration / resampling.

Model uncertainty: hierarchical MC over parameter posteriors or competing models—computationally heavy, epistemically honest.

> **RESEARCH NOTE**
> Align forecast horizon with strategy holding / expiry. Mismatch is a silent research bug.

---

## Related

- [monte-carlo-overview.md](11-monte-carlo/monte-carlo-overview)  
- [../10-strategies/ml-to-strategy-selection.md](../10-strategies/ml-to-strategy-selection.md)  
- [../10-strategies/forecast-distributions.md](../10-strategies/forecast-distributions.md)  
- [../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md)  
- [../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)  
