# Glosten–Milgrom Model

> **Attribution:** Academic models (Glosten & Milgrom 1985)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`kyle-lambda.md`](kyle-lambda), [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure)

---

## Executive Summary

**Glosten–Milgrom (1985)** models **sequential trade** with a **market maker** who sets **bid and ask** prices under **adverse selection** from **informed traders** and **noise traders**. The **bid-ask spread** compensates for **expected losses to informed flow** — foundational for understanding **why spreads exist** beyond inventory costs.

---

## Why It Matters

Microstructure literacy requires separating:

1. **Adverse selection** component of spread (Glosten–Milgrom, Kyle).
2. **Inventory** and **order processing** costs (other models).
3. **Information content** of trades for price discovery.

Robber Baron **PLANNED** microstructure features should not reduce spread to a constant bps fudge factor.

---

## Historical Context

| Year | Work |
|------|------|
| 1985 | Glosten & Milgrom, *Journal of Financial Economics* |
| Parallel | Kyle (1985) — different timing/information structure |
| Today | Cited in LOB and adverse selection empirics |

---

## Mathematical Foundation

### Setup (discrete periods)

- True value \(V \in \{V_L, V_H\}\) with prior probabilities.
- Informed traders know \(V\); noise traders trade randomly.
- Market maker sets **ask** \(A\) and **bid** \(B\), earns zero expected profit.

### Zero-profit conditions (sketch)

Let \(\pi_{\mathrm{buy}}\) = prob informed buys at ask when value low/high.

**Ask:**

$$
A = \mathbb{E}[V \mid \text{buy at ask}]
$$

**Bid:**

$$
B = \mathbb{E}[V \mid \text{sell at bid}]
$$

Spread:

$$
S = A - B > 0
$$

when adverse selection present.

### Bayesian updating

After a **buy** at ask, market maker updates belief about \(V\); **prices** become **semi-martingales** with **jump** at trade times.

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(V_L, V_H\) | Low/high asset values |
| \(A, B\) | Ask, bid |
| \(S\) | Spread \(A-B\) |
| \(\pi_I\) | Probability trade is informed |

---

## Assumptions

1. **Competitive market maker** (zero profit).
2. **Fixed information structure** (binary value common teaching case).
3. **Sequential** single-unit trades.
4. **No inventory holding costs** in baseline (extensions add inventory).

> **CONCEPTUAL**  
> Real LOBs have **depth**, **limit orders**, and **multiple MM** — GM is a **stylized** baseline.

---

## Intuition

```mermaid
sequenceDiagram
  participant I as Informed trader
  participant N as Noise trader
  participant MM as Market maker
  MM->>MM: Set bid B and ask A
  I->>MM: Buy if V=V_H
  N->>MM: Random buy/sell
  MM->>MM: Update beliefs after trade
  MM->>MM: Adjust B and A
```

**Buy at ask** is **bad news** for MM if informed → **raises** subsequent quotes.

---

## Comparison: Glosten–Milgrom vs Kyle

| Aspect | Glosten–Milgrom | Kyle (1985) |
|--------|-----------------|-------------|
| Pricing | Bid-ask spread | Linear price in order flow |
| Time | Sequential discrete | Single auction batch |
| Update | Bayesian belief | Equilibrium lambda |
| Spread source | Adverse selection | Information + noise ratio |

See [`kyle-lambda.md`](kyle-lambda).

---

## Numerical Implementation

> **PLANNED** (research / simulation)

Simulate trade sequence:

1. Draw informed vs noise.
2. MM sets \(A,B\) from beliefs.
3. Record spread path and price discovery.

Use for **education**, not live quoting.

---

## Calibration

Empirical proxies:

- **PIN** (probability of informed trading) models — **RESEARCH**, controversy
- Spread decomposition studies
- Order flow toxicity metrics (VPIN — **RESEARCH NOTE**, debate)

---

## Data Requirements

- Tick trades with aggressor side
- Quotes (NBBO)
- Corporate news timestamps (for informed proxy studies)

Floppydisk (**EXTERNAL**).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

\(V_L=98, V_H=102\), prior 50/50, high informed buy probability at \(V_H\).

Computed \(A \approx 102\), \(B \approx 98\), spread ≈ 4 (toy numbers).

Illustrates **spread as information rent**.

---

## Applications

- Spread modeling in backtests
- Toxic flow detection research
- Market making inventory + adverse selection joint models

---

## Robber Baron Integration (PLANNED)

| Feature | Role |
|---------|------|
| Spread model | Adverse selection prior for sim |
| Flow toxicity | Feature for execution timing |
| Education | Microstructure module |

Link [`../14-backtesting/execution-assumptions.md`](14-backtesting/execution-assumptions).

---

## Floppydisk Inputs

- Tick data, aggressor flags
- Session calendars

---

## Validation

- Simulated spread vs empirical spread distributions
- Do not overfit PIN-style metrics without OOS discipline

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Constant spread assumption | Ignores information flow |
| Wrong sign classification | Biased adverse selection |
| Ignoring inventory | Spread misattribution |

---

## Model Risk

- **Binary value** teaching model oversimplifies continuous fundamentals.
- **PIN/VPIN** empirical estimates disputed in literature.

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| GM simulator | **PLANNED** (research) |

---

## Related Models

| Model | Link |
|-------|------|
| Kyle lambda | [`kyle-lambda.md`](kyle-lambda) |
| Almgren–Chriss | [`almgren-chriss.md`](almgren-chriss) |
| Microstructure | [`../03-market-data/market-microstructure.md`](03-market-data/market-microstructure) |

---

## References

- Glosten, L. R., & Milgrom, P. R. (1985). Bid, ask and transaction prices in a specialist market.
- Kyle, A. S. (1985). Continuous auctions and insider trading.
- Easley, D., et al. — PIN models (verify citations).
