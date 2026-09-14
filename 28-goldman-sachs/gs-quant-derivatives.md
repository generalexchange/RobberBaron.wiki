# GS Quant — Derivatives & Pricing (Study)

> **Status:** EXTERNAL REFERENCE / RESEARCH  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Robber Baron:** [`../09-options/`](09-options/) is **PLANNED** knowledge; no pricing engine implemented in repo.

---

## Simple View

Derivatives analytics is where small modeling mistakes become large P&amp;L illusions. Public GS Quant materials present **typed instruments** (options, swaps, structured products across asset classes) and machinery to **price them and compute sensitivities** under stated market contexts.

Robber Baron studies this domain to learn **how to keep instrument semantics, market data, and pricing requests separate**—not to claim GS Quant is Robber Baron's pricer. Robber Baron may compose **QuantLib** and native Monte Carlo paths for its own mandate ([`../09-options/`](09-options/), [`../11-monte-carlo/`](11-monte-carlo/)).

---

## Practical View

### Scope of derivatives in a cross-asset toolkit

| Asset class | Typical instrument families (conceptual) | RB doc cross-link |
|-------------|------------------------------------------|-------------------|
| Equities | Vanilla & exotic options, var swaps | [`../09-options/`](09-options/) |
| Rates | Swaps, swaptions, caps/floors | [`../03-market-data/fixed-income.md`](03-market-data/fixed-income) |
| FX | Options, forwards, quanto structures | [`../03-market-data/`](03-market-data/) |
| Credit | CDS, indices (conceptual) | RESEARCH |
| Commodities | Futures options, spreads | [`../03-market-data/futures.md`](03-market-data/futures) |

GS Quant breadth exceeds early Robber Baron scope. Study selectively.

### Pricing pipeline (conceptual)

```mermaid
flowchart LR
  INST[Instrument definition]
  CTX[Market context curves surfaces]
  MDL[Model choice analytic MC PDE]
  ENG[Pricing engine]
  OUT[PV greeks buckets]
  INST --> ENG
  CTX --> ENG
  MDL --> ENG
  ENG --> OUT
```

**Robber Baron invariant:** document whether the measure is **risk-neutral \(Q\)** for valuation or **real-world \(P\)** for forecast simulation—never silently equate them ([`../09-options/risk-neutral-vs-real-world.md`](09-options/risk-neutral-vs-real-world)).

### Sensitivities (greeks) as first-class outputs

| Greek class | Question answered | RB risk link |
|-------------|-------------------|--------------|
| Delta | Directional spot sensitivity | [`../09-options/delta.md`](09-options/delta) |
| Gamma | Convexity in spot | [`../09-options/gamma.md`](09-options/gamma) |
| Vega | Vol sensitivity | [`../09-options/vega.md`](09-options/vega) |
| Theta | Time decay | [`../09-options/theta.md`](09-options/theta) |
| Rho / rates | Curve sensitivity | [`../12-risk/sensitivity-analysis.md`](12-risk/sensitivity-analysis) |
| Higher order | Vanna, volga, etc. | [`../09-options/higher-order-greeks.md`](09-options/higher-order-greeks) |

Public quant toolkits often expose greeks via **bump-and-reprice** or **algorithmic differentiation** where supported. Robber Baron should document method choice in result metadata (**PLANNED**).

### Volatility surfaces and calibration

Implied volatility surfaces connect listed option prices to a continuous vol field used by many models.

```mermaid
flowchart TB
  MKT[Listed option quotes]
  CAL[Calibration routine]
  SURF[Implied vol surface]
  PRC[Pricer uses surface]
  MKT --> CAL --> SURF --> PRC
```

Study points for RB:

- Arbitrage-aware surface construction (no butterfly violations) — [`../09-options/calibration.md`](09-options/calibration)  
- Sticky strike vs sticky delta dynamics — RESEARCH  
- Surface as-of tied to context object — Floppydisk PIT  

Do **not** assume GS Quant's internal calibration details match Robber Baron's future choices.

### Model hierarchy (when to use what)

| Model tier | Typical use | RB stance |
|------------|-------------|-----------|
| Black-Scholes / Black-76 | Vanilla benchmarks | Teach; [`../09-options/black-scholes.md`](09-options/black-scholes) |
| Local vol | Skew/exotics (conceptual) | RESEARCH |
| Stochastic vol (Heston, SABR) | Smile dynamics | RESEARCH + literature |
| Monte Carlo | Path-dependent payoffs | **RB core direction** |
| PDE / finite difference | Low-dimensional exotics | Optional later |

Robber Baron emphasizes **simulation under forecast distributions**, not cloning every analytic pricer in a bank toolkit.

### Instrument representation lessons

| Lesson from institutional OSS patterns | RB application (**PLANNED**) |
|----------------------------------------|------------------------------|
| Payoff language explicit | Strategy payoff graphs in [`../10-strategies/`](10-strategies/) |
| Exercise style encoded | American vs European flags |
| Settlement &amp; day-count conventions | Central convention tables |
| Currency &amp; notional immutable per instance | Prevents silent unit bugs |

### Integration with QuantLib vs GS Quant

| Tool | Role for RB |
|------|-------------|
| QuantLib | Conventions + reference pricers ([`../22-open-source/quantlib.md`](22-open-source/quantlib)) |
| GS Quant | Packaging &amp; cross-asset object patterns (study) |
| Native RB MC | Path-dependent strategies under \(\hat F\) |

See [gs-quant-integration-strategy.md](gs-quant-integration-strategy).

---

## Deep View

### Risk-neutral pricing as a research boundary

Under classic no-arbitrage theory, discounted asset prices are martingales under \(Q\). Forecast research under \(P\) asks different questions. GS Quant-style pricing modules typically live in \(Q\)-land; Robber Baron Monte Carlo for **strategy research** often lives in \(P\)-land unless explicitly bridged.

```text
  P-world: forecast returns, real measure simulation, validation
  Q-world: relative value, greek hedging benchmarks, implied vol
  Bridge: documented transformation — never implicit
```

### Bump sizes and numerical greeks

Finite-difference greeks depend on bump size relative to discretization and noise:

\[
\Delta \approx \frac{V(S+h) - V(S-h)}{2h}
\]

**Documentation obligation:** record \(h\), whether parallel or key-rate bumps applied, and if smiles refit per bump.

### Correlation and multi-underlying structures

Multi-asset exotics introduce **correlation model risk**. Public toolkit patterns:

- Correlation matrix in context  
- Factor reduction for large books  
- Scenario shocks on correlation (see [gs-quant-scenarios.md](gs-quant-scenarios))

Robber Baron should treat correlation as **uncertain input** to MC, not a constant etched in stone.

### Model validation for pricing (**PLANNED** RB)

| Test | Purpose |
|------|---------|
| Put-call parity | Internal consistency |
| Limit cases | Known closed forms |
| Monotonicity | No arbitrage obvious violations |
| Cross-library parity | RB vs QuantLib on toy cases |
| Stability | Greeks smooth in benign regions |

Align with [`../15-model-validation/`](15-model-validation/)—pricing validation ≠ strategy alpha.

### What not to copy

| Excluded | Reason |
|----------|--------|
| Proprietary model calibrations | Not in OSS |
| Undocumented margin / funding adjustments | Institution-specific |
| "Same greeks as desk" claims | Misleading for RB research |

---

## Worked conceptual scenario

**Goal:** Evaluate a protective put overlay under forecast tail scenarios.

| Step | GS Quant study lens | RB planned path |
|------|---------------------|-----------------|
| 1 | Define option instrument + equity underlier | Strategy structure in [`../10-strategies/protective-put.md`](10-strategies/protective-put) |
| 2 | Bind vol surface as-of | Floppydisk snapshot |
| 3 | Compute baseline greeks (Q) | QuantLib or adapter (**PLANNED**) |
| 4 | Simulate underlying under \(\hat F\) (P) | RB Monte Carlo |
| 5 | Compare hedge efficiency distributions | Risk report + validation |

No benchmark numbers claimed—structural workflow only.

---

## Failure modes

| Failure | Symptom |
|---------|---------|
| Wrong measure | Beautiful greeks, wrong research question |
| Stale surface | Looks calibrated; wrong as-of |
| Unit drift | Notional currency mismatch |
| Smile frozen under spot shock | Inconsistent scenario P&amp;L |

---

## See also

- [gs-quant-risk.md](gs-quant-risk)  
- [gs-quant-cross-asset.md](gs-quant-cross-asset)  
- [`../09-options/README.md`](09-options/README)  
- [`../22-open-source/quantlib.md`](22-open-source/quantlib)  
- [`../20-case-studies/options-pricing.md`](20-case-studies/options-pricing)
