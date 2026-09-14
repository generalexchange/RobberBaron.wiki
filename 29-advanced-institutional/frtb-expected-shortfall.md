# FRTB Expected Shortfall (Conceptual)

> **Attribution:** **EXTERNAL REFERENCE** (Basel FRTB — BIS)  
> **Status:** CONCEPTUAL — regulatory literacy only  
> **Brand:** Robber Baron  
> **Cross-links:** [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall), [`../12-risk/var.md`](12-risk/var), [`yield-curve-pca-key-rates.md`](yield-curve-pca-key-rates), [`../12-risk/model-risk.md`](12-risk/model-risk)

---

## Executive Summary

The **Fundamental Review of the Trading Book (FRTB)** replaces VaR-based market risk capital with **expected shortfall (ES)** at **97.5%** confidence, computed over **liquidity horizons** with **modellable** vs **non-modellable risk factor (NMRF)** distinctions. **Default risk charge (DRC)** covers jump-to-default separately. Robber Baron documents **conceptual structure** — **not** a regulatory capital calculator or compliance claim.

> **IMPORTANT**  
> FRTB implementation varies by jurisdiction and bank status. This page is **EXTERNAL REFERENCE** literacy only.

---

## Why It Matters

1. **ES vs VaR:** coherent tail measure aligns with [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall) research themes.
2. **Liquidity horizons:** capital scales with **time to exit** — links market and liquidity risk.
3. **NMRF:** data quality drives capital — **model risk governance**.
4. **Desk structure:** boundary between banking book and trading book.

---

## Historical Context

| Year | Event |
|------|-------|
| 1996 | Basel I market risk amendment (VaR) |
| 2008 | Crisis — VaR failures |
| 2016 | FRTB final Basel text |
| 2019+ | Phased implementation timelines (jurisdiction-specific) |
| Ongoing | Pillar 1 vs internal models debate |

---

## Mathematical Foundation

### Expected shortfall (regulatory sketch)

For loss random variable \(L\) at horizon \(h\), **ES** at level \(1-\alpha\) (Basel uses **97.5%** ES, i.e., average of worst 2.5%):

$$
\mathrm{ES}_{97.5\%}(L) = \mathbb{E}[L \mid L \geq \mathrm{VaR}_{97.5\%}(L)]
$$

Integral form ([`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall)):

$$
\mathrm{ES}_\alpha(L) = \frac{1}{1-\alpha}\int_\alpha^1 \mathrm{VaR}_u(L)\, du
$$

### Liquidity horizons

Risk factors assigned **liquidity horizons** \(H_f\) (e.g., 10, 20, 40, 60, 120 days — **official buckets in BIS text**):

- Shorter for liquid FX majors, government bonds.
- Longer for illiquid credit, equity small cap.

**Scaled ES** combines horizons — conceptual idea: **capital must cover losses over time to hedge/exit**.

Sketch of **liquidity-adjusted ES** for factor \(f\):

$$
\mathrm{ES}_f^{\mathrm{adj}} = \mathrm{ES}_f \cdot \sqrt{\frac{H_f}{H_{\mathrm{base}}}}
$$

(full FRTB uses **weighted ES aggregation** — see BIS formula; **not reproduced in full**).

```mermaid
flowchart TB
  RF[Risk factors] --> MOD{Modellable?}
  MOD -->|Yes| ES[ES 97.5% per desk]
  MOD -->|No| NMRF[NMRF stress capital]
  ES --> LH[Liquidity horizon scaling]
  LH --> DESK[Desk ES capital]
  DESK --> DRC[Default risk charge]
  DRC --> TOTAL[Total market risk capital]
```

### Modellable vs non-modellable risk factors (NMRF)

**Modellable** if sufficient **real price observations** (RFET — risk factor eligibility test):

- Regular market data
- Minimum observation count over past year

**NMRF:** insufficient data → **standardized stress** scenarios per regulator tables — **EXTERNAL REFERENCE**.

### Default risk charge (DRC)

Separates **jump-to-default** from continuous ES:

$$
\mathrm{DRC} \approx \sum_i s_i \cdot \mathrm{LGD}_i \cdot \mathrm{Notional}_i \cdot \mathbf{1}_{\mathrm{non-senior\ or\ default}}
$$

(sketch — **senior/non-senior** buckets, correlation offsets in full rule).

Links credit portfolio: [`reduced-form-credit-models.md`](reduced-form-credit-models), [`credit-portfolio-models.md`](credit-portfolio-models).

### Internal models vs standardized approach (SA)

| Approach | Description |
|----------|-------------|
| **IMA** | Bank internal ES model + NMRF + DRC — heavy validation |
| **SA** | Sensitivities-based (delta, vega, curvature) — **similar spirit to SIMM** but **different rules** |

Robber Baron: **neither implemented**.

### P&amp;L attribution test (conceptual)

IMA requires **hypothetical vs actual P&amp;L** backtesting — **model validation gate** ([`../15-model-validation/`](15-model-validation/)).

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\mathrm{ES}_{97.5\%}\) | Expected shortfall at 97.5% confidence |
| \(H_f\) | Liquidity horizon for factor \(f\) |
| NMRF | Non-modellable risk factor |
| DRC | Default risk charge |
| IMA / SA | Internal models / standardized approach |

---

## Assumptions

1. **Trading book** boundary correctly assigned.
2. **Risk factor mapping** complete and stable.
3. **Historical window** representative (often 10y stress period debates).
4. **Regulatory parameters** from official BIS/national rules.

---

## Intuition

- **ES:** average loss in bad tail — harsher than VaR.
- **Liquidity horizon:** illiquid books need capital for **slow exit**.
- **NMRF:** penalizes opaque products — incentive for traceable risk factors.
- **DRC:** defaults are **jumps** — not captured by continuous ES alone.
- **Research ES** ([`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall)) ≠ **FRTB ES** — different data, horizons, and purpose.

---

## FRTB ES vs Robber Baron Research ES

| Aspect | FRTB ES | Robber Baron research ES |
|--------|---------|--------------------------|
| Purpose | Regulatory capital | Strategy evaluation |
| Confidence | 97.5% (standard) | User-defined \(\alpha\) |
| Horizon | Liquidity-scaled | Strategy holding period |
| Status | **EXTERNAL** | **PLANNED** internal tool |

---

## Numerical Implementation

> **NOT PLANNED** for Robber Baron

| Task | Approach |
|------|----------|
| Regulatory capital | Bank regulatory engine |
| Research | [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall) MC paths |
| Comparison | Conceptual only |

---

## Data Requirements

- Rich historical time series per modellable factor
- Trade mapping to risk factors
- Default probabilities for DRC
- Official regulatory parameter tables (**EXTERNAL**)

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Desk with two factors:

| Factor | Modellable | Horizon (days) | ES (sketch) |
|--------|------------|----------------|-------------|
| USD 10y IR | Yes | 20 | \$10mm |
| Illiquid credit | NMRF | 120 | stress add-on |

Illiquid factor attracts **NMRF charge** even if internal model ES is small.

**Illustrative — not capital calculation.**

---

## Applications

- Understanding bank capital incentives post-FRTB
- Data strategy for modellable factors
- Research comparison: internal ES vs regulatory ES
- Link PCA factors ([`yield-curve-pca-key-rates.md`](yield-curve-pca-key-rates)) to IR risk buckets

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Research ES | [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall) |
| Education | FRTB literacy module |
| **NOT** | FRTB compliance engine |

---

## Floppydisk Inputs

- Historical factor time series for research ES
- Not for regulatory RFET unless explicitly licensed

---

## Validation

- Research ES backtesting on strategy P&amp;L
- Document divergence from FRTB methodology

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Confuse research ES with FRTB | Different definitions |
| NMRF underestimation | Data gaps |
| Horizon mismatch | Wrong bucket |
| DRC double count | Overlap with ES |
| Stale modellable status | RFET fail unnoticed |

---

## Model Risk

- **Window selection** for ES — procyclical capital.
- **IMA approval** revocation risk.
- **Boundary arbitrage** trading book vs banking book.

See [`../12-risk/model-risk.md`](12-risk/model-risk), [`../15-model-validation/validation-framework.md`](15-model-validation/validation-framework).

---

## Implementation Status

| Item | Status |
|------|--------|
| Conceptual documentation | **IMPLEMENTED** |
| FRTB capital engine | **NOT PLANNED** |
| Research ES | **PLANNED** ([`../12-risk/`](12-risk/)) |

---

## Related Models

| Model | Link |
|-------|------|
| Research ES | [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall) |
| VaR | [`../12-risk/var.md`](12-risk/var) |
| Tail risk | [`../12-risk/tail-risk.md`](12-risk/tail-risk) |
| Credit DRC | [`reduced-form-credit-models.md`](reduced-form-credit-models) |
| SIMM (different framework) | [`isda-simm-conceptual.md`](isda-simm-conceptual) |

---

## References

- Basel Committee on Banking Supervision (2019). Minimum capital requirements for market risk (FRTB) (**EXTERNAL REFERENCE**).
- BIS FRTB Q&amp;As and implementation timelines (**EXTERNAL REFERENCE**).
- McNeil, Frey, & Embrechts. *Quantitative Risk Management* (ES chapters).
- Robber Baron: [`../12-risk/expected-shortfall.md`](12-risk/expected-shortfall).
