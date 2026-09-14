# Memecoin Extreme Behavior — Research Case Study

> **Attribution:** Robber Baron research implementations; Academic models (EVT, microstructure)  
> **Status:** RESEARCH case study — **NOT promotion**  
> **Brand:** Robber Baron  
> **Cross-links:** [`../09-options/extreme-value-theory.md`](09-options/extreme-value-theory), [`riskmetrics-ewma.md`](riskmetrics-ewma), [`kyle-lambda.md`](kyle-lambda), [`../12-risk/`](12-risk/)

---

## Executive Summary

This case study examines **extreme price and liquidity behavior** in **memecoins** and similarly speculative crypto assets as a **stress laboratory** for institutional risk models. Purpose: document **where standard models break**—not to promote trading, solicit investment, or claim exploitable alpha.

> **WARNING**  
> Memecoins exhibit **manipulation**, **low liquidity**, **reflexivity**, and **regulatory uncertainty**. Treat all examples as **ILLUSTRATIVE / SYNTHETIC** unless explicitly sourced and licensed.

> **IMPORTANT**  
> **No investment advice.** Robber Baron is not a brokerage ([`../26-policies/brokerage-boundary.md`](26-policies/brokerage-boundary)).

---

## Why It Matters

Institutional models (EWMA VaR, GBM, OU pairs, Heston) assume **structure** memecoins often violate:

1. **Fat tails** beyond EVT extrapolation ([`../09-options/extreme-value-theory.md`](09-options/extreme-value-theory)).
2. **Liquidity evaporation** — Kyle lambda undefined ([`kyle-lambda.md`](kyle-lambda)).
3. **Reflexivity** — social sentiment ↔ price loops (causal identification hard — [`causal-inference.md`](causal-inference)).
4. **Survivorship** — dead coins omitted from naive studies.

Studying extremes **improves model humility** for all asset classes.

---

## Historical Context

| Pattern | Observation (general, not performance claim) |
|---------|-----------------------------------------------|
| 2021–2024 memecoin cycles | Repeated boom–bust with venue concentration |
| DEX vs CEX | Fragmented liquidity, MEV, pool manipulation |
| Social media coupling | Narrative-driven order flow |
| Post-crisis quant lesson | Gaussian + EWMA **understate** gap risk |

> **RESEARCH NOTE**  
> Cite primary sources (on-chain data papers, exchange rulebooks) in [`../24-references/sources.yaml`](24-references/sources.yaml) when adding empirical sections.

---

## Mathematical Foundation

### Returns and tail index

Log return \(r_t = \ln(P_t/P_{t-1})\). Heavy tails often modeled via **Generalized Pareto (GPD)** exceedances above threshold \(u\):

$$
F_{\xi,\beta}(x) = 1 - \left(1 + \frac{\xi x}{\beta}\right)^{-1/\xi}
$$

**Hill estimator** for tail index \(\alpha = 1/\xi\) (careful with small samples).

### Volatility scaling failure

EWMA ([`riskmetrics-ewma.md`](riskmetrics-ewma)):

$$
\sigma_t^2 = \lambda \sigma_{t-1}^2 + (1-\lambda) r_t^2
$$

After **gap** \(r_t \gg \sigma_{t-1}\), EWMA lags **true** risk for days — VaR **undercovers**.

### Jump-diffusion relevance

Merton JD ([`merton-jump-diffusion.md`](merton-jump-diffusion)) adds Poisson jumps — better **short-horizon** gap narrative, still misses **liquidity** and ** manipulation**.

### OU / stat-arb breakdown

Spread \(S_t = P_A - \beta P_B\) assumed mean-reverting ([`ornstein-uhlenbeck.md`](ornstein-uhlenbeck)). Memecoin pairs often **cointegrate spuriously** in-sample then **diverge permanently** (rug pull, liquidity removal).

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(r_t\) | Log return |
| \(\xi, \beta\) | GPD tail parameters |
| \(\lambda\) | EWMA decay |
| \(L\) | Liquidity depth (order book or pool) |
| \(V\) | Volume (distinguish wash vs organic — hard) |

---

## Assumptions (What Standard Models Assume — Often False Here)

1. **Continuous trading** at positive depth.
2. **No single-actor corner** of supply.
3. **Stationary** volatility decay (\(\lambda\) fixed).
4. **Honest volume** counts.
5. **Regulatory and contract** stability.

---

## Intuition

```mermaid
flowchart TB
  NARR[Social narrative shock] --> FLOW[Order flow burst]
  FLOW --> LIQ[Liquidity thin]
  LIQ --> GAP[Gap return r_t extreme]
  GAP --> EWMA[EWMA sigma lag]
  EWMA --> VAR[VaR underestimate]
  GAP --> OU[OU mean reversion fails]
  LIQ --> KYLE[Kyle lambda unstable]
```

**Reflexivity loop:** price ↑ → attention ↑ → flow ↑ → price ↑ (until liquidity or belief breaks).

---

## Numerical Implementation (Research Protocol — PLANNED)

> **PLANNED** — stress test harness, not live trading.

1. **Data:** on-chain + CEX ticks with **availability timestamps** ([`temporal-correctness.md`](temporal-correctness)).
2. **Tail fit:** GPD on left/right tails separately; report \(\xi\) uncertainty.
3. **EWMA VaR backtest:** document breach clustering (Christoffersen-style, **RESEARCH**).
4. **OU half-life:** rolling estimate; flag structural breaks.
5. **Lineage:** every plot links to dataset version ([`data-lineage.md`](data-lineage)).

**Forbidden:**

- Cherry-picked coins that survived
- Unlabeled wash volume
- Performance marketing tables

---

## Calibration

| Parameter | Memecoin issue |
|-----------|----------------|
| EWMA \(\lambda=0.94\) | Too slow post-gap |
| GPD threshold \(u\) | Sensitive; few extremes |
| OU \(\kappa\) | Spurious in short windows |

Prefer **stress parameters** over pseudo-precise calibration.

---

## Data Requirements

| Source | Caveat |
|--------|--------|
| DEX pool reserves | Manipulable; MEV |
| CEX ticks | Delisting bias |
| Social metrics | Availability lag; bots |
| Contract metadata | Honeypot, tax tokens |

Floppydisk (**EXTERNAL**) must label **quality tier** and **manipulation flags** (**PLANNED**).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Synthetic** 30-day path:

- Days 1–25: \(\sigma \approx 5\%\) daily
- Day 26: \(r_{26} = -40\%\) (liquidity event)
- EWMA \(\sigma_{26}\) updates partially → 99% VaR still **below** realized loss on day 27 gap

**Lesson:** parametric VaR **lag** + **tail misspec**.

Second synthetic: OU spread \(S_t\) with half-life 5 days **until** day 20 permanent level shift (+∞ break).

**Lesson:** cointegration **without structural monitoring** fails.

> **Not** real coin data. **Not** a trading signal.

---

## Applications (Research Only)

| Use | Description |
|-----|-------------|
| Model stress | Break EWMA, Heston, OU assumptions |
| Risk education | Tail risk literacy |
| Microstructure | Kyle lambda instability |
| Validation culture | Anti-overconfidence for all assets |

**Not applications:**

- Retail promotion
- “Alpha strategy” packaging
- Implied endorsement of any token

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Stress library | Memecoin-style scenarios on **any** book |
| Model comparison | EWMA vs GPD vs JD breach rates |
| Documentation | Link from [`../12-risk/`](12-risk/) tail sections |
| General.exchange | **No** memecoin promotion surface (**EXTERNAL** policy TBD) |

---

## Floppydisk Inputs

- Crypto market data tier with **warnings**
- Contract audit metadata (where available)
- **Survivorship-explicit** universe lists

---

## Validation

| Test | Goal |
|------|------|
| Survivorship explicit | Include delisted contracts |
| PIT social data | No future tweet timestamps |
| Tail stability | Bootstrap \(\xi\) CIs |
| Placebo coins | Compare to BTC/ETH control (research design) |

---

## Failure Modes (Study Design)

| Failure | Consequence |
|---------|-------------|
| Survivorship bias | Overstated mean reversion |
| Wash trading | Fake liquidity metrics |
| Honeypot tokens | Non-tradable “prices” |
| Promotion bias | Research becomes marketing |
| Regulatory shift | Structural break ignored |

---

## Model Risk

| Model | Memecoin failure mode |
|-------|----------------------|
| EWMA VaR | Lag + thin tails |
| GBM/Heston | Continuous path fiction |
| OU / stat-arb | Spurious cointegration |
| Black-Litterman | No meaningful \(w_{\mathrm{mkt}}\) |
| Li copula | Wrong dependence entirely |

**Meta-lesson:** if models fail here, **question assumptions everywhere**—with proportional skepticism.

---

## Ethical & Policy Boundaries

- Robber Baron **must not** become a memecoin signal engine ([`../26-policies/what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become)).
- Case study serves **risk education** and **validation discipline**.
- No fake Sharpe, no “guaranteed returns,” no influencer alignment.

---

## Implementation Status

| Item | Status |
|------|--------|
| This case study doc | **IMPLEMENTED** |
| Memecoin data pipeline | **NOT PLANNED** as product focus |
| Generic tail stress harness | **PLANNED** (asset-agnostic) |

---

## Related Models

| Model | Link |
|-------|------|
| EVT | [`../09-options/extreme-value-theory.md`](09-options/extreme-value-theory) |
| EWMA VaR | [`riskmetrics-ewma.md`](riskmetrics-ewma) |
| Kyle lambda | [`kyle-lambda.md`](kyle-lambda) |
| OU / stat-arb | [`ornstein-uhlenbeck.md`](ornstein-uhlenbeck) |
| Stress testing | [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing) |

---

## References

- Embrechts, Klüppelberg, Mikosch — *Modelling Extremal Events*.
- Cont, R. (2001). Empirical properties of asset returns (stylized facts context).
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)
- Robber Baron: [`../20-case-studies/`](20-case-studies/) (narrative failure modes)
