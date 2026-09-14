# Gordon Ritter & ML/RL in Quantitative Finance

> **Attribution:** GS-affiliated researchers (verify per publication); Academic models; Used by institutions  
> **Status:** RESEARCH / EXTERNAL REFERENCE survey  
> **Brand:** Robber Baron  
> **Cross-links:** [`../06-machine-learning/`](06-machine-learning/), [`../07-financial-machine-learning/`](07-financial-machine-learning/), [`../16-research/`](16-research/), [`causal-inference.md`](causal-inference)

---

## Executive Summary

**Gordon Ritter** is a quantitative researcher whose **publicly documented work** includes machine learning and reinforcement learning applications in portfolio management, execution, and related areas—often discussed in the context of **institutional quant finance**. This page **surveys verifiable public contributions** without claiming Robber Baron implements them or that any specific fund deploys a particular system.

> **IMPORTANT**  
> Robber Baron is **not** affiliated with Goldman Sachs. Citations here are **public literature and talks**, not proprietary desk documentation.

---

## Why It Matters

ML/RL hype in quant finance often outruns **evidence**. Gordon Ritter’s public work is useful as a **case study** in:

1. How institutional researchers frame **RL as control** problems (execution, allocation).
2. Where **simulation and validation** matter more than algorithm novelty.
3. How to discuss ML in finance **without fake performance tables**.

Robber Baron aligns with ADR-008: ML as **forecast**, not trade oracle ([`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)).

---

## Historical Context

| Theme | Public record (illustrative) |
|-------|------------------------------|
| ML in asset management | Industry talks, SSRN/working papers on ML portfolio topics |
| RL for trading/execution | Research framing MDPs for optimal execution and allocation |
| Factor / alternative data | Conference presentations on feature engineering at scale |

> **RESEARCH NOTE**  
> Exact bibliography must be verified against primary sources before any page claims “Ritter proved X.” Update [`../24-references/sources.yaml`](24-references/sources.yaml) when adding citations.

---

## Mathematical Foundation (RL Framing — CONCEPTUAL)

### Markov Decision Process (MDP)

$$
\mathcal{M} = (\mathcal{S}, \mathcal{A}, P, R, \gamma)
$$

| Symbol | Meaning |
|--------|---------|
| \(\mathcal{S}\) | State (inventory, prices, features) |
| \(\mathcal{A}\) | Actions (trade rates, allocations) |
| \(P\) | Transition dynamics (simulator or historical) |
| \(R\) | Reward (PnL − costs − risk penalties) |
| \(\gamma\) | Discount factor |

**Objective:** find policy \(\pi(a|s)\) maximizing expected cumulative reward.

### Connection to execution

Almgren–Chriss ([`almgren-chriss.md`](almgren-chriss)) is an **open-loop** optimal control solution; RL studies **closed-loop** policies under model error and partial observability.

> **CONCEPTUAL**  
> RL does not magically fix **simulator wrongness**. Garbage simulator → garbage policy.

---

## Variable Definitions

| Term | Description |
|------|-------------|
| Policy \(\pi\) | Mapping from states to actions |
| Value function \(V^\pi(s)\) | Expected return from state \(s\) |
| Q-function | Action-value \(Q^\pi(s,a)\) |
| Off-policy vs on-policy | Whether behavior policy matches target |
| Sim-to-real gap | Simulator vs live market divergence |

---

## Assumptions (Common in Public RL Finance Work)

1. **Simulator availability** — market replay or structural model.
2. **Stationary dynamics** within training window (often false).
3. **Transaction costs** included (sometimes underestimated).
4. **Partial observability** handled via feature engineering.
5. **Risk constraints** encoded in reward or action space.

---

## Intuition

```mermaid
flowchart TB
  DATA[Market data + features] --> SIM[Simulator PLANNED]
  SIM --> RL[RL training PLANNED]
  RL --> POL[Policy pi]
  POL --> EXEC[Execution / allocation]
  EXEC --> TCA[TCA validation]
  TCA -->|fail| SIM
```

Institutional emphasis (public narratives): **validate on out-of-sample paths**, stress simulators, compare to **simple baselines** (TWAP, mean-variance).

---

## Numerical Implementation

> **PLANNED** — Robber Baron has no RL engine.

Potential stack (research direction only):

| Layer | Tooling |
|-------|---------|
| Simulation | Custom + [`../11-monte-carlo/`](11-monte-carlo/) |
| RL | External libs (Stable-Baselines, RLlib) — **EXTERNAL REFERENCE** |
| Features | [`../07-financial-machine-learning/features.md`](07-financial-machine-learning/features) |
| Validation | [`../15-model-validation/`](15-model-validation/) |

---

## Calibration

- **Reward scaling** dominates learned behavior.
- **Risk penalty** must align with firm risk metrics ([`../12-risk/`](12-risk/)).
- **Hyperparameters** require walk-forward discipline ([`../14-backtesting/out-of-sample.md`](14-backtesting/out-of-sample)).

---

## Data Requirements

- High-quality intraday history for simulators
- Point-in-time features ([`temporal-correctness.md`](temporal-correctness))
- TCA labels for reward engineering

Floppydisk (**EXTERNAL**).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Toy MDP:** state = remaining inventory fraction; action = trade rate; reward = −implementation shortfall − \(\lambda\) · variance.

Compare RL policy to **Almgren–Chriss** baseline on **same simulator**. Report distribution of costs, not a single Sharpe.

> **WARNING**  
> Beating a toy TWAP in one seed is **not** evidence of alpha.

---

## Applications (Industry Themes — Not Robber Baron Claims)

| Theme | Description |
|-------|-------------|
| Optimal execution | Adaptive schedules vs static AC |
| Portfolio rebalancing | Multi-period allocation under costs |
| Market making | Inventory control (different MDP) |
| Feature learning | Nonlinear signals with regularization |

Each requires **separate validation** and **status labeling**.

---

## Robber Baron Integration (PLANNED)

| Phase | Scope |
|-------|-------|
| Research | Literature survey, simulator specs |
| MVP | Forecast models before RL ([ADR-008](01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle)) |
| Future | RL for **execution simulation** research, not live trading |

Robber Baron **does not** claim to reproduce any specific Ritter system.

---

## Floppydisk Inputs

- Historical LOB/trade data (where licensed)
- Feature stores with PIT guarantees
- Corporate actions, symbology

---

## Validation

| Principle | Source alignment |
|-----------|------------------|
| Walk-forward | [`../07-financial-machine-learning/`](07-financial-machine-learning/) |
| Baseline dominance | Must beat simple models on **same costs** |
| Simulator stress | [`../15-model-validation/stress-testing.md`](15-model-validation/stress-testing) |
| Causality caution | [`causal-inference.md`](causal-inference) |

---

## Failure Modes

| Failure | Description |
|---------|-------------|
| Overfitting simulator | Policy exploits model bugs |
| Neglecting costs | Spurious profitability |
| Non-stationarity | Policy decay post-deployment |
| Data leakage | Future features in state |
| Narrative fit | Publishing best seed only |

---

## Model Risk

- **RL as black box** — hard to explain to risk committees.
- **Regulatory** — model governance for autonomous actions.
- **Ethical/market impact** — not applicable to Robber Baron research scope directly, but simulators should note externalities.

---

## What We Do Not Claim

- Robber Baron does **not** implement Gordon Ritter’s research.
- We do **not** assert GS **uses** any specific RL production system based on this page.
- We do **not** provide performance metrics attributed to any researcher or fund.

See [`attribution-policy.md`](attribution-policy).

---

## Implementation Status

| Item | Status |
|------|--------|
| This survey | **IMPLEMENTED** (docs) |
| RL execution research | **PLANNED** / **RESEARCH** |
| Live autonomous trading | **OUT OF SCOPE** |

---

## Related Models

| Topic | Link |
|-------|------|
| Almgren–Chriss | [`almgren-chriss.md`](almgren-chriss) |
| Financial ML | [`../07-financial-machine-learning/README.md`](07-financial-machine-learning/README) |
| Causal inference | [`causal-inference.md`](causal-inference) |
| GS Quant OSS | [`../22-open-source/gs-quant.md`](22-open-source/gs-quant) |

---

## References

- Verify and add primary sources to [`../24-references/sources.yaml`](24-references/sources.yaml):
  - Public SSRN/working papers authored or co-authored by Gordon Ritter (check each title).
  - Conference presentations on ML/RL in portfolio management (cite event + date).
- Sutton & Barto — *Reinforcement Learning* (textbook, **Academic models**).
- Robber Baron: [`attribution-policy.md`](attribution-policy)

> **RESEARCH NOTE**  
> Maintainers should append verified citations with DOI/URL; do not cite hearsay or secondary blog paraphrases without primary confirmation.
