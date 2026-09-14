# GS Quant — Risk Analytics (Study)

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron:** [`../12-risk/`](12-risk/) — **PLANNED**; no risk engine in repo.

---

## Simple View

Risk analytics answers: **if the world moves (or if our model is wrong), how do portfolio outcomes change?** Public GS Quant materials reflect institutional habits—sensitivities, scenario repricing, portfolio-level aggregation, and measure-oriented requests.

Robber Baron treats GS Quant as a **reference for how to phrase risk questions declaratively**, while owning its own risk lenses fed by **Monte Carlo forecast paths** (ADR-007). Nothing in this repo computes live risk from GS Quant today.

---

## Practical View

### Risk question taxonomy

| Question type | Example | RB page |
|---------------|---------|---------|
| Local sensitivity | "If spot +1%, what happens to PV?" | [`../12-risk/sensitivity-analysis.md`](12-risk/sensitivity-analysis) |
| Distribution quantile | "What is 97.5% 1-day loss?" | [`../12-risk/var.md`](12-risk/var) |
| Tail average | "Expected loss beyond VaR?" | [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall) |
| Path functional | "Max drawdown over horizon?" | [`../12-risk/drawdown.md`](12-risk/drawdown) |
| Scenario | "2008-like shock pack" | [`../12-risk/stress-testing.md`](12-risk/stress-testing) |
| Factor | "Exposure to momentum factor" | [`../12-risk/factor-risk.md`](12-risk/factor-risk) |

### Measure-oriented workflow (conceptual)

```mermaid
flowchart TB
  BOOK[Portfolio book]
  CTX[Market context]
  REQ[Risk measure request]
  ENG[Risk engine]
  AGG[Aggregation hierarchy]
  RPT[Report lineage]
  BOOK --> REQ
  CTX --> REQ
  REQ --> ENG --> AGG --> RPT
```

**PLANNED** Robber Baron pattern: serialize `RiskRequest` alongside `SimulationSpec` so MLflow-class trackers can replay the exact question.

### Sensitivity vs simulation-based risk

| Approach | Strength | Weakness |
|----------|----------|----------|
| Analytic / bump greeks | Fast local linear-ish insight | Breaks for large moves, nonlinear books |
| Historical simulation | Empirical, simple narrative | Past ≠ future; window choice |
| Monte Carlo | Flexible with forecast model | Model risk in dynamics |
| Scenario grids | Explainable stress | Sparse coverage of tail |

Robber Baron bias: **MC under explicit forecast law** + **scenario packs** for interpretability ([`../12-risk/risk-overview.md`](12-risk/risk-overview)).

### Aggregation dimensions

Institutional books aggregate risk across:

- Desk / strategy / fund hierarchy  
- Asset class buckets  
- Currency after FX conversion  
- Time horizons (1d, 10d, 252d)

```mermaid
flowchart BT
  POS[Position level sensitivities]
  STR[Strategy level]
  PRT[Portfolio level]
  FIRM[Firm-wide view EXTERNAL concept]
  POS --> STR --> PRT
  PRT -. not RB scope day one .-> FIRM
```

Robber Baron early scope: **strategy → portfolio** research aggregation, not regulatory firm-wide reporting.

### Coherence and metric choice

| Metric | Coherent (subadditive) | Tail sensitive | RB minimum set |
|--------|------------------------|----------------|----------------|
| VaR | Not generally | Threshold only | Optional |
| ES / CVaR | Yes (under conditions) | Yes | **Required lens** |
| Drawdown | Path-dependent | Yes | **Required lens** |
| Sharpe alone | N/A | No | Insufficient |

See [`../12-risk/cvar.md`](12-risk/cvar) and ADR-007 themes.

### Options and nonlinear risk

Nonlinear books need **gamma-aware** stress and **vol shock** scenarios, not delta-only approximations ([`../12-risk/options-risk.md`](12-risk/options-risk)).

| Pitfall | Guard |
|---------|-------|
| Delta-Gamma only for large spot move | Full repricing or MC |
| Vol shock without smile refit | Document sticky rule |
| Ignoring skew when hedging | Scenario grid |

---

## Deep View

### Formal loss functional

Let \(L\) be a loss random variable under forecast measure \(\mathbb{P}\) (or simulation measure). Robber Baron evaluates functionals \(\Phi(L)\):

- **VaR\(_\alpha\)** = \(\inf\{ \ell : \mathbb{P}(L \leq \ell) \geq \alpha \}\)  
- **ES\(_\alpha\)** = \(\mathbb{E}[L \mid L \geq \text{VaR}_\alpha]\)

Implementation choices (corners, sampling noise) must be documented—especially when comparing to external toolkit outputs.

### Euler allocation (conceptual)

Portfolio ES contributions often use Euler decomposition for additive attribution:

\[
\text{ES}_i = w_i \frac{\partial \text{ES}}{\partial w_i}
\]

Study value for RB: **attribute tail risk to strategies** in research reports (**PLANNED**). Verify formulas against [`../13-portfolio/`](13-portfolio/) when implemented.

### Model risk as first-class

GS Quant outputs are conditional on model law. Robber Baron extends:

| Layer | Question |
|-------|----------|
| Data model risk | Is as-of correct? |
| Forecast model risk | Is \(\hat F\) calibrated? |
| Simulation model risk | Are paths dependent structure right? |
| Risk functional risk | Is ES enough? |

[`../12-risk/model-risk.md`](12-risk/model-risk)

### Correlation stress

Scenario engines often shock correlation matrices toward **stress correlations**. Mathematical pitfalls:

- PSD violations after naive shocks  
- Factor vs full matrix parameterization  

Document repair method (spectral clip, factor shrinkage) in RB scenario specs (**PLANNED**).

### Platform vs local risk runs

Some hosted workflows offer **centralized risk services**. Robber Baron **rejects** dependence on those for core validation:

```text
  Allowed: local MC + local ES on public fixtures
  Disallowed: "risk number only exists on VPN with login"
```

Firewall: [`../22-open-source/gs-quant-installation-study.md`](22-open-source/gs-quant-installation-study).

---

## Mapping GS risk habits → RB (**PLANNED**)

| GS study pattern | RB artifact |
|------------------|-------------|
| Measure registry | `robber_baron.risk.measures` |
| Request JSON schema | Validation replay bundle |
| Hierarchical aggregation | Strategy scorecards |
| Greek buckets | Options overlay reports |

All **CONCEPTUAL** until code lands.

---

## Failure modes

| Failure | Consequence |
|---------|-------------|
| Single metric worship | Hidden tail exposure |
| Confusing P and Q risk | Wrong hedging narrative |
| Uncalibrated MC | Precise wrong ES |
| Missing liquidity overlay | Fantasy exit prices |

---

## See also

- [gs-quant-scenarios.md](gs-quant-scenarios)  
- [gs-quant-portfolio-analytics.md](gs-quant-portfolio-analytics)  
- [`../12-risk/risk-overview.md`](12-risk/risk-overview)  
- [`../11-monte-carlo/ml-monte-carlo.md`](11-monte-carlo/ml-monte-carlo)  
- [`../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md`](01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine)
