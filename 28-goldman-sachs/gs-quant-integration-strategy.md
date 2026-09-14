# GS Quant — Robber Baron Integration Strategy

> **Status:** RESEARCH / PLANNED  
> **As of:** documentation pass 2026-09  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.  
> **Implementation in repo:** **NONE** as of 2026-09 — this document is strategy only.

---

## Simple View

Robber Baron does **not** need GS Quant to exist. GS Quant is an **optional architectural benchmark** under Apache-2.0. This page decides—conceptually—what to **study**, what to **integrate later**, what to **build natively**, and what to **never touch** (Marquee, proprietary materials).

Default mode today: **study-only**. Any dependency on `gs-quant` requires an ADR, license review, and SBOM entry (**PLANNED** process).

---

## Practical View

### Decision framework

```mermaid
flowchart TD
  Q[Need capability X]
  Q --> C1{Core to RB ML MC validation?}
  C1 -->|Yes| NAT[Implement natively in RB]
  C1 -->|No| C2{Exists in permissive OSS?}
  C2 -->|QuantLib etc| QL[Integrate selective OSS]
  C2 -->|GS Quant only| C3{Narrow adapter worth pin?}
  C3 -->|Yes| ADR[ADR + adapter module]
  C3 -->|No| SKIP[Study only defer]
```

### Integrate vs implement matrix

| Capability | Recommendation | Rationale |
|------------|----------------|-----------|
| ndarray/table compute | **Integrate** NumPy/pandas/Polars | Foundation |
| Classical ML | **Integrate** sklearn | Standard estimators |
| Econometrics | **Integrate** statsmodels | TS models |
| Option conventions | **Integrate** QuantLib selective | Reference pricers |
| ML forecast objects | **Implement** RB native | ADR-002 ownership |
| Monte Carlo under \(\hat F\) | **Implement** RB native | ADR-007 |
| Walk-forward validation | **Implement** RB native | ADR-010 |
| Leakage-safe splits | **Implement** RB native | Financial ML mandate |
| Instrument typing patterns | **Study** GS; **implement** RB schemas | Avoid API clone |
| Cross-asset exotic pricers | **Defer** | Scope |
| Marquee data/session | **Never** in core | Platform firewall |
| Proprietary shock libraries | **Never** | Legal |

### Integration modes (future)

| Mode | Description | Status |
|------|-------------|--------|
| S0 Study-only | Read public code/examples | **Current default** |
| S1 Type adapter | Translate RB ↔ GS objects for one workflow | **PLANNED** |
| S2 Optional extra | `robber-baron[gsquant]` dependency group | **CONCEPTUAL** |
| S3 None | Explicit rejection | Valid outcome |

### Licensing prerequisites before any S1/S2

1. Confirm upstream LICENSE = Apache-2.0 on exact pin.  
2. Read [gs-quant-attribution-and-licensing.md](gs-quant-attribution-and-licensing).  
3. Update [`../22-open-source/license-analysis.md`](22-open-source/license-analysis).  
4. Add NOTICE aggregation if distributing combined artifacts.  
5. **No** trademark co-branding in docs or UI.

### Data dependencies

| Data source | RB policy |
|-------------|-----------|
| Floppydisk snapshots | **Canonical EXTERNAL** |
| Public sample fixtures | OK for tests when code exists |
| GS Marquee datasets | **Out of scope** |
| Vendor entitlements via GS | **Do not assume** |

Architecture:

```text
  Floppydisk → RB objects → (optional) GS adapter → GS analytics
                 ↘ native RB analytics (preferred path)
```

### Version pinning strategy (**PLANNED**)

| Policy | Detail |
|--------|--------|
| Pin exact version in lockfile | Reproducibility |
| CI contract tests on pin bump | Adapter drift detection |
| Changelog review | Breaking API awareness |
| Fallback | Disable extra if pin fails |

### Security boundary

| Allowed in repo | Forbidden |
|-----------------|-----------|
| Public API notes | API keys |
| Offline example outputs | Credentialed screenshots |
| Adapter interface stubs (**PLANNED**) | Marquee session code in core |

[`../26-policies/security-and-secrets.md`](26-policies/security-and-secrets)

---

## Deep View

### Why native MC beats importing GS paths for RB core

Robber Baron differentiation is **forecast-driven uncertainty**:

```text
  ML model → predictive distribution → simulation → risk → validation
```

GS Quant Monte Carlo (if used) may assume different default measures and calibration hooks. Coupling core MC to GS:

- Complicates ADR-002 ownership  
- Ties validation narrative to external release cadence  
- Invites platform-adjacent examples  

**Default:** implement MC natively; use GS for **cross-checks** on toy books only (**CONCEPTUAL**).

### Adapter surface minimization

If S1 proceeds, adapter exposes **smallest** surface:

```python
# ILLUSTRATIVE CONCEPTUAL — NOT IMPLEMENTED
def to_gs_instrument(rb_structure: "StrategyStructure") -> object: ...
def from_gs_risk(result: object) -> "RiskResult": ...
```

Rules:

- Adapter lives in optional package extra  
- Core imports must not require `gs_quant`  
- Unit tests mock GS when extra absent  

### SBOM and supply chain (**PLANNED**)

Record:

- Direct deps (gs-quant)  
- Transitive scientific stack  
- License classification  
- Known platform-only modules (document exclusion)

### General.exchange downstream (ADR-003)

Execution remains **downstream** of validation. GS Quant must not become execution path:

```mermaid
flowchart LR
  RB[Robber Baron research result]
  VAL[Validation gate]
  GE[General.exchange EXTERNAL]
  RB --> VAL --> GE
```

### When to reject GS Quant entirely

Valid if:

- Native + QuantLib covers needed pricers  
- Adapter maintenance exceeds benefit  
- Platform temptation too high for team discipline  

Record rejection in ADR with negative study notes.

---

## Phased roadmap alignment

| Roadmap phase | GS Quant role | RB deliverable |
|---------------|---------------|----------------|
| Docs-first (now) | Study section 28 | Architecture ADRs |
| Engine P0 | Optional venv study | Forecast + MC MVP |
| Engine P1 | Consider S1 adapter | Options interop eval |
| Engine P2 | Re-evaluate pin | Or deprecate adapter |

See [`../25-roadmap/`](25-roadmap/).

---

## Failure modes

| Failure | Consequence |
|---------|-------------|
| GS in core import graph | CI/platform coupling |
| Marquee creep | Irreproducible science |
| License neglect | Distribution risk |
| Feature parity roadmap | RB mandate dilution |

---

## See also

- [gs-quant-vs-robber-baron.md](gs-quant-vs-robber-baron)  
- [gs-quant-attribution-and-licensing.md](gs-quant-attribution-and-licensing)  
- [`../22-open-source/gs-quant-case-study.md`](22-open-source/gs-quant-case-study)  
- [`../01-architecture/adr/ADR-002-robber-baron-owns-quant-computation.md`](01-architecture/adr/ADR-002-robber-baron-owns-quant-computation)  
- [`../01-architecture/adr/ADR-003-general-exchange-downstream.md`](01-architecture/adr/ADR-003-general-exchange-downstream)
