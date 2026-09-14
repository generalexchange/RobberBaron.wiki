# Ho–Stoll Dealer Model

> **Attribution:** Academic model (Ho & Stoll 1981, 1983)  
> **Status:** CONCEPTUAL / PLANNED integration  
> **Brand:** Robber Baron  
> **Cross-links:** [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition), [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making), [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom), [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)

---

## Purpose

The **Ho–Stoll** framework models a **risk-averse dealer** who sets bid and ask quotes under **return uncertainty** and **inventory risk**, decomposing the spread into **transaction cost**, **inventory holding**, and **adverse selection** components. It is the **conceptual predecessor** to Avellaneda–Stoikov ([`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making)) and the **theoretical foundation** for spread decomposition empirics ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)).

> **CONCEPTUAL**  
> Ho–Stoll describes **dealer economics**, not a specific firm's trading desk. Parameters are **illustrative** unless calibrated on observed dealer behavior (typically unavailable to outside researchers).

---

## Why It Matters

Market makers and dealers face two distinct risks:

1. **Inventory risk** — asset value moves while holding unwanted position.
2. **Adverse selection risk** — trading against informed counterparties.

Ho–Stoll shows how **optimal quotes** widen and **skew** with inventory and information asymmetry. Robber Baron needs this decomposition to:

- Avoid attributing all spread costs to **impact** (Almgren–Chriss) when **inventory** drives widening.
- Interpret **realized spread** declines as **adverse selection** vs **dealer repositioning**.
- Benchmark **simulated dealer P&amp;L** in liquidity provision scenarios.

---

## Historical Context

| Year | Work | Contribution |
|------|------|--------------|
| 1981 | Ho & Stoll | Optimal dealer pricing, inventory adjustment |
| 1983 | Ho & Stoll | Multiple dealers, competition |
| 1985 | Glosten & Milgrom | Sequential trade, adverse selection |
| 1988 | Glosten & Harris | Empirical \(\pi, \psi, \theta\) decomposition |
| 2008 | Avellaneda & Stoikov | Continuous-time LOB extension |

---

## Notation

| Symbol | Meaning |
|--------|---------|
| \(S_t\) | Asset price (can include diffusion) |
| \(q_t\) | Dealer inventory |
| \(r\) | Risk-free rate (often set to 0 in microstructure horizon) |
| \(\sigma^2\) | Variance of asset return |
| \(\gamma\) | Dealer risk aversion |
| \(c\) | Fixed transaction cost per trade |
| \(p_a, p_b\) | Ask and bid quotes |
| \(s\) | Half-spread |
| \(\pi\) | Adverse selection component (information) |
| \(\psi\) | Inventory component |
| \(\theta\) | Order-processing component |
| \(T\) | Planning horizon |

---

## Mathematical Foundation

### Dealer objective (conceptual)

Dealer maximizes expected utility of terminal wealth, penalizing inventory variance:

$$
\max \ \mathbb{E}[U(W_T)] \quad \text{s.t. inventory dynamics from customer flow}
$$

Exponential utility yields **mean-variance** equivalent with penalty \(\gamma q_t^2 \sigma^2\).

### Mid-price dynamics

$$
dS_t = \mu \, dt + \sigma \, dW_t
$$

(Baseline can set \(\mu = 0\) over short horizons.)

### Spread decomposition (Ho–Stoll intuition)

Total half-spread \(s\) decomposes:

$$
s = \theta + \psi(q_t) + \pi
$$

| Component | Driver | Effect on quotes |
|-----------|--------|------------------|
| \(\theta\) | Order processing, fixed costs | Baseline spread floor |
| \(\psi(q_t)\) | Inventory deviation from target | Skew: widen side that increases unwanted inventory |
| \(\pi\) | Probability of informed trade | Widen both sides; related to Glosten–Milgrom |

```mermaid
flowchart TB
  subgraph Spread["Optimal half-spread s"]
    TH[theta: order processing]
    PS[psi: inventory]
    PI[pi: adverse selection]
  end

  INV[Inventory q_t] --> PS
  INFO[Informed trade prob] --> PI
  COST[Fixed cost c] --> TH

  PS --> BID[Bid quote]
  PS --> ASK[Ask quote]
  PI --> BID
  PI --> ASK
  TH --> BID
  TH --> ASK
```

---

## Core Formulas

### Inventory-adjusted reservation price (discrete intuition)

Analogous to Avellaneda–Stoikov:

$$
r_t = S_t - \gamma \, q_t \, \sigma^2 \, (T - t)
$$

Dealer **shades** quotes against inventory direction.

### Optimal bid and ask (symmetric baseline + inventory skew)

Let \(s_0\) be base half-spread from transaction costs and adverse selection:

$$
p_b = S_t - s_0 + \underbrace{\gamma q_t \sigma^2 (T-t)}_{\text{inventory skew term}}
$$

$$
p_a = S_t + s_0 + \underbrace{\gamma q_t \sigma^2 (T-t)}_{\text{inventory skew term}}
$$

**Long inventory** (\(q_t > 0\)): both quotes shift **down** → encourage sales.

**Short inventory** (\(q_t < 0\)): both quotes shift **up** → encourage purchases.

### Spread widening with volatility

Higher \(\sigma\) increases **inventory risk premium**:

$$
s_0 \propto \sigma \sqrt{\gamma (T-t)}
$$

(Exact coefficients depend on utility specification and arrival rates.)

### Adverse selection (Glosten–Milgrom link)

In sequential trade models ([`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom)), let \(\alpha\) be probability next trader is informed. Competitive dealers set:

$$
p_a = \mathbb{E}[V \mid \text{sell to dealer}], \quad p_b = \mathbb{E}[V \mid \text{buy from dealer}]
$$

Spread:

$$
p_a - p_b \propto \alpha \cdot \text{information asymmetry}
$$

This maps to \(\pi\) in Glosten–Harris regressions ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)).

### Kyle connection

Kyle's \(\lambda\) ([`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda)) captures **marginal permanent impact** of order flow. Ho–Stoll \(\pi\) captures **dealer's ex ante compensation** for trading with potentially informed flow. Both rise with **information asymmetry**, but \(\lambda\) is **reduced-form empirical** while \(\pi\) is **structural component**.

---

## Assumptions

1. **Competitive or monopolistic dealer** — Ho & Stoll treat both; results differ.
2. **Risk-averse dealer**, risk-neutral customers (baseline).
3. **Continuous or discrete trading** with well-defined horizon \(T\).
4. **No explicit LOB queue** — quotes are **deal prices**, not limit order book levels.
5. **Inventory financing** unlimited unless extended.
6. **Adverse selection** enters as parameter \(\pi\), not dynamic learning (Glosten–Milgrom extends).

---

## Calibration

| Component | Empirical proxy | Challenge |
|-----------|-----------------|-----------|
| \(\theta\) | Minimum spread during low-vol periods | Tick size floor |
| \(\psi\) | Quote shift vs inventory proxy | Inventory unobserved |
| \(\pi\) | Realized spread shortfall | Horizon sensitivity |
| \(\gamma\) | Tune to match inventory half-life | No ground truth |

**Glosten–Harris regression** ([`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition)) is the standard **calibration bridge** from Ho–Stoll theory to data.

---

## Interpretation

### Inventory mean reversion via quotes

Dealers **do not** immediately hedge inventory at mid — they **adjust spreads** to attract offsetting flow. This is ** slower and cheaper** than aggressive hedging (Almgren–Chriss) when flow is mean-reverting.

### When inventory dominates vs adverse selection

| Regime | Dominant component | Observable |
|--------|-------------------|------------|
| Calm markets, stable vol | \(\theta, \psi\) | Realized ≈ effective spread |
| Pre-announcement, news | \(\pi\) | Realized ≪ effective |
| Vol spike, no news | \(\psi\) | Quotes skew with public inventory proxies (ETF arb) |

### Comparison to Avellaneda–Stoikov

| Feature | Ho–Stoll | Avellaneda–Stoikov |
|---------|----------|-------------------|
| Time model | Discrete/continuous dealer | Continuous LOB |
| Arrivals | Implicit customer flow | Explicit \(\lambda(\delta)\) |
| Inventory skew | Yes | Yes (reservation price) |
| Optimal spread closed form | Partial | Yes (with assumptions) |

See [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making).

---

## Example (ILLUSTRATIVE / SYNTHETIC)

**Parameters:**

| Parameter | Value |
|-----------|-------|
| \(S_t\) | 40.00 |
| \(q_t\) | +1,000 shares (long) |
| \(\gamma\) | 0.005 |
| \(\sigma\) | 0.03 / day |
| \(T-t\) | 1 day |
| \(s_0\) | 0.05 (5 cents half-spread) |

**Inventory skew:**

$$
\gamma q_t \sigma^2 (T-t) = 0.005 \times 1000 \times 0.03^2 \times 1 = 0.0045
$$

**Quotes (illustrative):**

$$
p_b = 40.00 - 0.05 + 0.0045 = 39.9545, \quad p_a = 40.00 + 0.05 + 0.0045 = 40.0545
$$

Both quotes shift **down** ~0.45 cents vs symmetric inventory — dealer wants to sell.

> **ILLUSTRATIVE** — unit consistency required in implementation.

---

## Failure Modes

| Mode | Cause | Symptom |
|------|-------|---------|
| **Inventory blow-up** | \(\psi\) too weak vs flow imbalance | Runaway \(q_t\) |
| **Spread too tight** | Underestimated \(\pi\) | Negative realized spread |
| **False inventory signal** | Using public proxy for dealer book | Mis-calibrated skew |
| **Competition ignored** | Multiple dealers | Race to narrow spreads |
| **Hard limits** | Risk caps not in model | Forced liquidation outside model |

---

## Robber Baron Integration (PLANNED)

| Module | Role | Status |
|--------|------|--------|
| **Dealer sim** | Simulate \(q_t\), quotes, spread components | **PLANNED** |
| **Feature: spread attribution** | Rolling \(\hat{\pi}, \hat{\psi}\) from Glosten–Harris | **PLANNED** |
| **FI ETF dealer context** | Bond ETF dealer inventory ([`fixed-income-etf-liquidity.md`](fixed-income-etf-liquidity)) | **PLANNED** |
| **Risk** | Inventory stress given \(\sigma, \gamma\) | **PLANNED** |

**Data (Floppydisk — EXTERNAL):**

- Quotes and trades for spread decomposition
- Optional: market-maker inventory disclosures (rare)

---

## Related Links

| Topic | Document |
|-------|----------|
| Spread decomposition | [`bid-ask-spread-decomposition.md`](bid-ask-spread-decomposition) |
| AS market making | [`avellaneda-stoikov-market-making.md`](avellaneda-stoikov-market-making) |
| Glosten–Milgrom | [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom) |
| Kyle lambda | [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda) |
| Hasbrouck | [`../03-market-data/hasbrouck-microstructure.md`](03-market-data/hasbrouck-microstructure) |
| Order book | [`order-book-mathematics.md`](order-book-mathematics) |
| Section hub | [`README.md`](README) |

---

## References

- Ho, T., & Stoll, H. R. (1981). Optimal dealer pricing under transactions and return uncertainty. *Journal of Financial Economics*, 9(1), 47–73.
- Ho, T., & Stoll, H. R. (1983). The dynamics of dealer markets under competition. *Journal of Finance*, 38(4), 1053–1074.
- Glosten, L. R., & Harris, L. E. (1988). Estimating the components of the bid/ask spread. *Journal of Financial Economics*, 21(1), 123–142.
- Stoll, H. R. (2000). Friction. *Journal of Finance*, 55(4), 1479–1514.
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)

---

## Implementation Status

| Item | Status |
|------|--------|
| Documentation | **IMPLEMENTED** |
| Dealer simulation | **PLANNED** |
| Glosten–Harris calibration | **PLANNED** |
