# Hasbrouck Empirical Microstructure & Price Discovery

> **Status:** RESEARCH / CONCEPTUAL  
> **Ingestion status:** **PLANNED** (requires trade/quote time series from Floppydisk)  
> **Brand:** Robber Baron  
> **Cross-links:** [`market-microstructure.md`](market-microstructure), [`order-flow.md`](order-flow), [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda), [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom)

---

## Executive Summary

**Hasbrouck (1991, 1995)** and related empirical microstructure literature translate **high-frequency price and trade data** into measurable objects: **information share**, **vector autoregression (VAR)** impulse responses, and **permanent vs. transitory** price components. Where **Kyle (1985)** and **Glosten–Milgrom (1985)** provide **structural equilibrium intuition**, Hasbrouck provides **econometric machinery** to ask: *Which market contributes to price discovery, and how much of a shock is information versus noise?*

> **CONCEPTUAL**  
> Hasbrouck-style metrics are **estimated** on noisy, non-stationary samples. They are diagnostic tools—not alpha certificates.

---

## Why It Matters for Robber Baron

Multi-venue fragmentation (equities, FX, crypto) means a research signal may be **late relative to discovery** on another tape. Without microstructure literacy, Robber Baron could:

1. Confuse **lagged correlation** with **forecastable edge**.
2. Mis-attribute **permanent impact** to **reversible mean reversion**.
3. Build features on **contaminated mid quotes** during fast markets.

Hasbrouck methods sit between **theory** (Kyle/Glosten–Milgrom) and **execution realism** (Almgren–Chriss). They help researchers declare *where* information enters prices before simulating strategies.

---

## Historical Context

| Year | Contribution | Role |
|------|--------------|------|
| 1985 | Kyle; Glosten & Milgrom | Structural adverse selection |
| 1991 | Hasbrouck, *Journal of Finance* | VAR framework for microstructure |
| 1995 | Hasbrouck, *Review of Financial Studies* | **Information share** across markets |
| 2000s+ | Gonzalo–Granger common-factor methods; high-frequency econometrics texts | Extensions, multi-market discovery |

Primary references appear in [`../21-literature/market-microstructure-literature.md`](21-literature/market-microstructure-literature) and [`../24-references/bibliography.md`](24-references/bibliography).

---

## Conceptual Bridge: Kyle & Glosten–Milgrom

### Kyle (1985) — linear impact equilibrium

Kyle's lambda \(\lambda\) links **order flow** to **price change**:

$$
\Delta P_t = \lambda \cdot x_t + \varepsilon_t
$$

Interpretation: informed flow moves prices **permanently** (in the single-period model); noise flow is absorbed.

See: [`../27-institutional-quant/kyle-lambda.md`](27-institutional-quant/kyle-lambda).

### Glosten–Milgrom (1985) — bid-ask under adverse selection

Market makers widen spreads when **informed trading probability** rises. The spread decomposes into **adverse selection**, inventory, and order-processing components (empirically estimated later).

See: [`../27-institutional-quant/glosten-milgrom.md`](27-institutional-quant/glosten-milgrom).

### Hasbrouck — from theory to measurement

Hasbrouck asks empirically:

- How much of a quote revision is **information** vs. **microstructure noise**?
- When two related prices exist (e.g., NYSE vs. regional, spot vs. futures), **which leads** in incorporating news?

Kyle/Glosten–Milgrom explain *why* spreads and impact exist; Hasbrouck quantifies *how much* variance is information under explicit time-series assumptions.

---

## Mathematical Foundation

### 1. Random walk + noise decomposition (intuition)

Let efficient price \(p_t^*\) follow a random walk (information shocks):

$$
p_t^* = p_{t-1}^* + u_t, \quad u_t \sim \text{i.i.d.}, \; \mathbb{E}[u_t]=0
$$

Observed transaction price \(p_t\) differs by **transitory** microstructure noise \(\eta_t\):

$$
p_t = p_t^* + \eta_t
$$

**Goal:** separate variance driven by \(u_t\) (permanent) from \(\eta_t\) (transitory).

> **WARNING**  
> The random-walk efficient price is a **working assumption**, not a market theorem. Violations (predictability, jumps, drift) break naive decompositions.

### 2. VAR representation of quote revisions

For a \(K\)-dimensional vector of quote midpoints or transaction prices \(\mathbf{p}_t\), stack innovations in a **VAR(\(p\))**:

$$
\mathbf{p}_t = \mathbf{A}_1 \mathbf{p}_{t-1} + \cdots + \mathbf{A}_L \mathbf{p}_{t-L} + \mathbf{e}_t
$$

Impulse responses \(\Theta_h\) trace how a one-unit shock in market \(i\) propagates to all markets over horizon \(h\).

**Permanent impact** is linked to the **long-run multiplier**:

$$
\mathbf{\Psi} = \sum_{h=0}^{\infty} \Theta_h = (\mathbf{I} - \sum_{j=1}^{L} \mathbf{A}_j)^{-1}
$$

(row/column interpretations depend on identification scheme).

### 3. Information share (Hasbrouck 1995)

In a **cointegrated** system of related prices, common permanent shocks \(\psi_t\) drive long-run comovement. The **information share** of market \(i\) measures the fraction of variance in the common factor attributable to shocks originating in \(i\):

$$
IS_i = \frac{(\psi_i \sigma_i)^2}{\sum_{j=1}^{K} (\psi_j \sigma_j)^2}
$$

where \(\psi_i\) comes from the moving-average representation and \(\sigma_i\) scales the innovation in market \(i\).

**Cholesky ordering** (or generalized FEVD) affects \(IS_i\). Different orderings yield **bounds**—report ranges, not false precision.

### 4. Variance decomposition of returns

Hasbrouck (1991) decomposes return variance:

$$
\mathrm{Var}(\Delta p) = \mathrm{Var}(\text{permanent}) + \mathrm{Var}(\text{transitory})
$$

High **noise share** implies short-horizon prices are poor signals of \(\Delta p^*\)—relevant for bar construction and signal timing.

---

## Variable Definitions

| Symbol | Meaning |
|--------|---------|
| \(p_t^*\) | Implicit efficient / permanent component |
| \(p_t\) | Observed transaction or midpoint price |
| \(\eta_t\) | Transitory microstructure noise |
| \(u_t\) | Information innovation to efficient price |
| \(\mathbf{p}_t\) | Vector of related market prices |
| \(\Theta_h\) | Impulse response at lag \(h\) |
| \(\mathbf{\Psi}\) | Long-run impact matrix |
| \(IS_i\) | Information share of market \(i\) |
| \(\lambda\) | Kyle lambda (related reduced-form impact) |

---

## Assumptions

1. **Stationarity** after appropriate differencing or cointegration structure.
2. **Linear VAR** adequately captures short-run dynamics.
3. **Identification** (ordering or restrictions) is defensible economically.
4. **Sampling** (tick vs. clock) does not induce spurious lead-lag.
5. **Synchronization** across venues is handled without look-ahead.

> **IMPORTANT**  
> Crypto and fragmented equity tapes violate textbook regularity. Apply Hasbrouck machinery only with venue-specific diagnostics.

---

## Practical Estimation Workflow (PLANNED)

When Floppydisk supplies synchronized trade/quote streams:

1. **Clean** — filters for outliers, halts, crossed markets (see [`../02-floppydisk/data-quality.md`](02-floppydisk/data-quality)).
2. **Align clocks** — event time vs. calendar time; PIT correctness ([`../02-floppydisk/point-in-time-data.md`](02-floppydisk/point-in-time-data)).
3. **Specify VAR lag** — information criteria; stability checks.
4. **Test cointegration** — if multi-market IS is the target.
5. **Report IS bounds** — multiple orderings / generalized decomposition.
6. **Compare to Kyle lambda** — reduced-form impact regressions on signed volume.

No Robber Baron code performs these steps today.

---

## Failure Modes

| Failure | Symptom | Mitigation |
|---------|---------|------------|
| **Look-ahead sync** | One venue appears to "lead" because timestamps are misaligned | Strict event-time alignment; latency models |
| **Spurious cointegration** | High IS on illiquid duplicate feeds | Economic plausibility; out-of-sample stability |
| **VAR overfitting** | Unstable impulse responses | Parsimony; rolling re-estimation |
| **Regime change** | IS shifts abruptly at macro events | Break detection; separate eras |
| **Tick aggregation bias** | Lead-lag reverses when bar size changes | Robustness across sampling schemes |
| **Confusing IS with alpha** | Trading lagging market because it "discovered" yesterday | Separate forecast evaluation from discovery metrics |

---

## Financial Applications

- **Index arbitrage / basis** — spot vs. futures discovery shares.
- **Fragmented equity** — primary vs. dark pool / TRF prints (where data permits).
- **FX** — spot vs. forward vs. futures information leadership.
- **Feature design** — weight signals by venues with higher IS **only if** PIT-valid and stable.

> **RESEARCH NOTE**  
> High IS on a venue does not grant permission to trade there cheaply. Costs and capacity still bind.

---

## Robber Baron Integration (PLANNED)

| Layer | Intent |
|-------|--------|
| **Data contract** | Floppydisk delivers PIT trade/quote streams with venue metadata ([`../02-floppydisk/robber-baron-data-contract.md`](02-floppydisk/robber-baron-data-contract)) |
| **Feature store** | Optional microstructure features: noise ratio, IS bounds, impulse response summaries |
| **Validation** | Discovery metrics logged as **diagnostics**, not strategy P&amp;L drivers without OOS proof |
| **Backtesting** | Execution model must respect that "cheap" venue may be **lagging**, not **mispriced** |
| **Research archive** | Store VAR spec, lag order, ordering choices for reproducibility |

**Implementation status:** **PLANNED**. No estimators ship in this repository.

---

## Comparison Table

| Aspect | Kyle (1985) | Glosten–Milgrom (1985) | Hasbrouck (1991/1995) |
|--------|-------------|------------------------|------------------------|
| Type | Structural equilibrium | Sequential trade game | Reduced-form econometrics |
| Primary output | \(\lambda\), insider demand | Bid-ask spread | IS, variance decomposition |
| Data needs | Theoretical | Theoretical | High-frequency time series |
| Multi-market | No | No | Yes (cointegrated VAR) |
| Best use | Impact intuition | Spread/adverse selection | Empirical discovery measurement |

---

## Related Pages

- [`market-microstructure.md`](market-microstructure) — domain primer  
- [`tick-data.md`](tick-data) — fine-grained inputs  
- [`order-flow.md`](order-flow) — signed volume features  
- [`../14-backtesting/execution-model.md`](14-backtesting/execution-model) — fill realism  
- [`../27-institutional-quant/almgren-chriss.md`](27-institutional-quant/almgren-chriss) — optimal execution  

---

## References

- Hasbrouck, J. (1991). Measuring the information content of stock trades. *Journal of Finance*.
- Hasbrouck, J. (1995). One security, many markets: Determining the contributions to price discovery. *Journal of Finance*.
- Hasbrouck, J. (2007). *Empirical Market Microstructure*. Oxford University Press. (TEXTBOOK)
- Kyle, A. S. (1985). Continuous auctions and insider trading. *Econometrica*.
- Glosten, L. R., & Milgrom, P. R. (1985). Bid, ask and transaction prices in a specialist market. *Journal of Financial Economics*.
- Gonzalo, J., & Granger, C. (1995). Estimation of common long-memory components in cointegrated systems. *Journal of Business & Economic Statistics*.

---

## Status Block

| Field | Value |
|-------|-------|
| Brand | Robber Baron |
| Knowledge status | RESEARCH |
| Software status | PLANNED |
| Fake performance / Sharpe tables | Forbidden |
| Numeric authority | Future quant pipelines + cited primaries |

---

*Theory explains the battlefield; Hasbrouck maps who fired first—under assumptions you must defend.*
