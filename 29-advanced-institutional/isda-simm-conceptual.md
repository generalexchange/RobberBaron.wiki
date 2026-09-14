# ISDA SIMM (Conceptual)

> **Attribution:** **EXTERNAL REFERENCE** (ISDA SIMM™ methodology)  
> **Status:** CONCEPTUAL — regulatory/industry literacy only  
> **Brand:** Robber Baron  
> **Cross-links:** [`collateral-netting-csa.md`](collateral-netting-csa), [`xva-decomposition.md`](xva-decomposition), [`ccp-clearing-default-management.md`](ccp-clearing-default-management)

---

## Executive Summary

**SIMM** (Standard Initial Margin Model) is an **ISDA-published** methodology for computing **initial margin (IM)** on **non-cleared derivatives** under global margin rules. SIMM uses **sensitivity-based** risk factors (IR delta/vega, credit, equity, FX, etc.) with **correlation** and **concentration** rules. Robber Baron documents **conceptual structure only** — **no proprietary SIMM tables or coefficients** are reproduced here.

> **IMPORTANT**  
> SIMM is **ISDA intellectual property**. Use official ISDA documentation for implementation. Robber Baron **does not** claim SIMM compliance.

---

## Why It Matters

1. **Bilateral IM** affects collateral flows and **MVA** ([`xva-decomposition.md`](xva-decomposition)).
2. **Standardization** reduces dispute over IM amounts vs internal models.
3. **Versioning:** SIMM updates periodically — **version pin required**.
4. **Operational:** sensitivity feeds must match SIMM risk factor definitions.

---

## Historical Context

| Year | Event |
|------|-------|
| 2015 | BCBS-IOSCO margin rules finalized |
| 2016+ | SIMM phased implementation |
| Ongoing | SIMM version releases (e.g., SIMM 2.x series) |
| Parallel | Schedule-based IM for smaller participants |

---

## Mathematical Foundation (Conceptual)

### High-level IM formula structure

SIMM computes **margin requirement** as a function of **risk sensitivities** \(\mathbf{S}\) (delta, vega, curvature per risk class):

$$
\mathrm{IM} = f(\mathbf{S}; \Theta)
$$

where \(\Theta\) denotes **official SIMM parameters** (correlations, weights, concentration thresholds) — **obtain from ISDA, not this doc**.

### Risk factor classes (conceptual)

| Risk class | Typical sensitivities |
|------------|----------------------|
| Interest rate | IR delta, vega by currency/tenor |
| Credit (qualifying) | Credit delta, vega |
| Credit (non-qualifying) | Simplified buckets |
| Equity | Delta, vega by issuer/index |
| FX | Delta by currency pair |
| Commodity | Delta, vega by bucket |

```mermaid
flowchart TB
  PORT[Portfolio trades] --> SENS[Compute SIMM sensitivities]
  SENS --> RF[Risk factor buckets]
  RF --> CORR[Correlation netting within class]
  CORR --> CONC[Concentration add-ons]
  CONC --> IM[Initial margin amount]
  IM --> CSA[CSA IM call]
  IM --> MVA[MVA funding cost]
```

### Delta margin (conceptual)

Within a risk class, sensitivities grouped by **tenor/product buckets**. **Weighted sensitivities** combined using **correlation matrix** \(\mathbf{R}\) (official):

$$
M_{\Delta} \approx \sqrt{ \mathbf{S}_\Delta^\top \mathbf{W} \mathbf{R} \mathbf{W} \mathbf{S}_\Delta }
$$

(sketch only — actual SIMM includes piecewise rules, hedging sets, and bucketing details.)

### Vega margin

Similar structure on **vega sensitivities** by maturity buckets; **concentration** charges for large vega to single names.

### Curvature (optional component)

**Curvature** captures **gamma-like** risk beyond delta — residual P&amp;L under standardized shocks.

### Product class add-ons

Some products receive **additional IM** (e.g., long-dated exotics) via **schedule add-ons** or **notional factors** — **version-specific**.

### Multi-currency aggregation

FX **translation** to **reporting currency**; **correlation** across currencies per SIMM rules.

---

## Variable Definitions

| Symbol | Description |
|--------|-------------|
| \(\mathbf{S}\) | SIMM sensitivity vector |
| \(\mathrm{IM}\) | Initial margin requirement |
| \(\mathbf{R}\) | Official correlation matrix |
| \(\mathbf{W}\) | Official risk weights |
| MPOR | Margin period of risk (regulatory input) |

---

## Assumptions

1. **Official SIMM version** pinned in CSA.
2. **Sensitivity calculation** matches SIMM definitions ( bump size, measure ).
3. **Eligible products** mapped to SIMM product classes.
4. **No substitution** of Robber Baron approximations for regulatory filing.

---

## Intuition

- **Sensitivity-based IM:** like VaR with standardized factors — portable across firms.
- **Correlation netting:** offsetting IR deltas in same currency reduce IM.
- **Concentration:** large single-name equity vega → add-on.
- **Version drift:** SIMM update can change IM without market move.
- **vs Schedule IM:** simpler notional-based — higher for some books.

---

## SIMM vs Internal Model vs Schedule

| Approach | Pros | Cons |
|----------|------|------|
| **SIMM** | Industry standard, bilateral acceptance | Complex, version management |
| **Schedule** | Simple | Often conservative |
| **IMA (cleared)** | CCP-specific | Not for bilateral |

---

## Operational Workflow (Conceptual)

| Step | Action |
|------|--------|
| 1 | Export portfolio to SIMM calculator or vendor |
| 2 | Compute sensitivities per ISDA spec |
| 3 | Apply SIMM version \(\Theta\) |
| 4 | Agree IM with counterparty |
| 5 | Settle collateral per CSA |

Robber Baron: **PLANNED** sensitivity export only — **NOT** SIMM replication.

---

## Numerical Implementation

> **NOT PLANNED** for Robber Baron core

| Task | Approach |
|------|----------|
| Production IM | Licensed ISDA SIMM tool or vendor |
| Research | Compare schedule vs SIMM order-of-magnitude |
| MVA | IM path × funding spread ([`xva-decomposition.md`](xva-decomposition)) |

---

## Data Requirements

- Trade attributes mapped to SIMM taxonomy
- Market data for sensitivities
- Official SIMM documentation and version identifier
- CSA IM threshold and currency

---

## Example (ILLUSTRATIVE / SYNTHETIC)

Two offsetting USD IR swaps: net IR delta small → SIMM IM **much less** than gross sum — illustrates correlation netting concept.

**No numeric IM values quoted — coefficients are ISDA proprietary.**

---

## Applications

- CSA negotiation (IM currency, threshold)
- MVA budgeting
- Understanding collateral calls vs market moves
- Comparison to CCP IM ([`ccp-clearing-default-management.md`](ccp-clearing-default-management))

---

## Robber Baron Integration (PLANNED)

| Module | Role |
|--------|------|
| Sensitivity export | IR/FX delta for external SIMM tool |
| Documentation | Version pin in metadata |
| **NOT** | SIMM coefficient storage |

---

## Floppydisk Inputs

- Trade booking fields for SIMM mapping
- Sensitivity snapshots

---

## Validation

- External SIMM calculator cross-check on toy portfolio
- Version string matches CSA
- Sensitivity bump sizes per ISDA spec

---

## Failure Modes

| Failure | Cause |
|---------|-------|
| Version mismatch | CSA pins old SIMM |
| Sensitivity drift | FO vs risk bump difference |
| Product misclassification | Wrong risk class |
| Missing concentration | Under-margin |
| FX translation | Wrong reporting currency |

---

## Model Risk

- **Parameter changes** without market change.
- **Hedge ineffectiveness** under SIMM shocks vs actual P&amp;L.
- **Not a tail model** — crisis gaps possible.

Link: [`../12-risk/model-risk.md`](12-risk/model-risk).

---

## Implementation Status

| Item | Status |
|------|--------|
| Conceptual documentation | **IMPLEMENTED** |
| SIMM calculator | **NOT PLANNED** (use ISDA/vendor) |
| Sensitivity export | **PLANNED** |

---

## Related Models

| Model | Link |
|-------|------|
| Collateral / CSA | [`collateral-netting-csa.md`](collateral-netting-csa) |
| MVA | [`xva-decomposition.md`](xva-decomposition) |
| CCP IM | [`ccp-clearing-default-management.md`](ccp-clearing-default-management) |
| Exposure / PFE | [`counterparty-exposure-measures.md`](counterparty-exposure-measures) |

---

## References

- ISDA SIMM Methodology and Open Source SIMM tools (**EXTERNAL REFERENCE** — obtain from ISDA).
- BCBS-IOSCO margin requirements for non-centrally cleared derivatives (**EXTERNAL REFERENCE**).
- Gregory, J. *The xVA Challenge* (IM chapters).
