# Reinforcement Learning in Finance

> **Status:** RESEARCH / PLANNED (exploratory only). Implementation status: **PLANNED** — no RL trading agent ships in this repository.
>
> Brand: **Robber Baron**. Companions: [`causality-vs-prediction.md`](07-financial-machine-learning/causality-vs-prediction), [`overfitting.md`](07-financial-machine-learning/overfitting), [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md), [`../00-overview/philosophy.md`](../00-overview/philosophy.md), [`../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md`](../01-architecture/adr/ADR-007-monte-carlo-uncertainty-engine.md).

---

## Simple View

**Reinforcement learning (RL)** trains policies to maximize cumulative reward by interacting with an environment. The demo videos are gorgeous. The finance reality is brutal: you cannot reset the market, exploration is expensive, non-stationarity breaks replay assumptions, and simulator fidelity lies about fills and impact.

> **WARNING**
> Robber Baron treats RL-for-trading as a **high-skepticism RESEARCH track**, not a product pathway, until forecast-based stacks are mature. An RL policy is still not exempt from validation, costs, and kill switches—and it is especially good at overfitting simulators.

---

## Practical View — Why finance is hostile to textbook RL

| Issue | Finance manifestation |
|-------|------------------------|
| Non-resettable world | One history; no true i.i.d. episodes |
| Partial observability | State never fully known |
| Non-stationarity | Rewards & transitions drift |
| Exploration cost | Real P&L / market impact |
| Counterfactual fills | Simulators misprice liquidity |
| Credit assignment | Long horizons, delayed rewards |
| Adversarial ecology | Other agents adapt |
| Evaluation | Path dependence; multiple testing over seeds/rewards |

### Less dishonest niches (maybe)

- Execution scheduling *within* carefully validated market-impact models (still fragile)  
- Simulation research for stress pedagogy  
- Offline RL on logged data with pessimism—hard and assumption-heavy  

Not: “PPO learns to day-trade SPY from Yahoo closes.”

---

## Mathematical View

MDP: states \(s\), actions \(a\), transitions \(P\), reward \(r\), policy \(\pi\), value \(V^\pi\). Finance often needs POMDPs. Offline RL learns from fixed dataset \(\mathcal{D}\) without further exploration—subject to distributional shift when \(\pi\) leaves data support.

Objective \(\max_\pi \mathbb{E}[\sum_t \gamma^t r_t]\) with \(\gamma\) and \(r\) encoding economics—poorly chosen \(r\) yields loophole policies (e.g., ignoring risk).

---

## Strengths (theoretical)

- Direct optimization of sequential decisions  
- Can incorporate delayed costs in principle  
- Rich academic toolkit  

## Weaknesses (practical finance)

- Simulator gap  
- Sample inefficiency  
- Fragile to reward hacking  
- Hard statistical validation  
- Governance nightmare if granted trade authority  

---

## Failure modes

1. Perfect fills in backtest env  
2. Reward = raw return without drawdown/cost penalties  
3. Train/test on same continuous path without embargo mentality  
4. Seed-picking until a rich equity curve appears  
5. Bypassing forecast/risk layers (violates ADR-008 spirit)  

## Feature / state requirements

Causal state estimators; latency-aware; no smoother states.

## Training considerations

If ever pursued: offline-first; conservative algorithms; extensive sim validation vs historical replay; baselines of simple execution heuristics.

## Validation

Walk-forward *policy* evaluation is subtle (offline estimators like FQE—fragile). Prefer comparing against forecast→optimizer stacks on identical cost models.

## Interpretation / cost

Opaque policies; enormous compute for modern deep RL.

---

## Robber Baron use case (PLANNED)

**Intent:**

- Document RL hazards for internal education  
- Allow sandboxed RESEARCH experiments that **cannot** emit production trade authority  
- Prefer RL only for narrow execution research after microstructure simulators exist and are audited  
- Default stack remains: probabilistic forecasts → strategy → Monte Carlo → risk → validation  

**Implementation status:** **PLANNED** (no agent). Non-goal: autonomous RL trader.

---

## Related pages

- [`../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md`](../01-architecture/adr/ADR-008-ml-as-forecast-not-trade-oracle.md)  
- [`overfitting.md`](07-financial-machine-learning/overfitting)  
- [`causality-vs-prediction.md`](07-financial-machine-learning/causality-vs-prediction)  

---

*RL maximizes reward in the world you simulate—not necessarily in the world that bills you.*
