# Validation Framework

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`verification.md`](verification), [`research-output.md`](research-output), [`../00-overview/research-methodology.md`](00-overview/research-methodology)

---

## Simple View

The **validation framework** is Robber Baron’s planned multi-layer filter: integrity → statistical → economic → robustness → documentation. Only claims that pass the layers appropriate to their tier may be labeled accordingly.

```text
Raw output → Hypothesis → Checks → ResearchResult → Tier badge
```

> **IMPORTANT**
> Failing validation is a successful research outcome when it prevents a false claim.

---

## Practical View

### Layers

| Layer | Question |
|-------|----------|
| Integrity | Leakage, PIT, protocol completeness? |
| Numerical | Deterministic, accurate, sane ranges? |
| Statistical | Better than chance / baseline under honest inference? |
| Economic | Survives costs, capacity, decision utility? |
| Robustness | Stable under reasonable perturbation? |
| Documentation | Cards complete? Trial ledger present? |

### Gating (PLANNED)

```mermaid
flowchart TB
  Sub[Submit experiment] --> Int[Integrity gate]
  Int -->|fail| Rej[Reject / revise]
  Int -->|pass| Stat[Statistical battery]
  Stat --> Econ[Economic battery]
  Econ --> Rob[Robustness sample]
  Rob --> Doc[Card completeness]
  Doc --> Tier[Assign verification tier]
```

Promotion to downstream surfaces (General.exchange—**EXTERNAL**) requires explicit tier + non-claim disclaimer.

> **WARNING**
> Do not skip integrity because statistical metrics look strong. Leakage produces strong metrics.

---

## Mathematical View

A research claim is a tuple \((\pi, P, \mathcal{D}, \Phi, \mathcal{V})\) where \(P\) is protocol, \(\mathcal{V}\) validation verdict. The framework estimates whether evidence supports elevating the claim’s tier \(T\), not whether \(\mathbb{E}[\mathrm{PnL}_{\mathrm{future}}]>0\).

---

## Robber Baron use case (PLANNED)

**Intent:** Single validation service invoked by experiment runner; outputs machine-readable verdicts consumed by registries.

**Implementation status:** **PLANNED**.

---

## Related pages

- [`verification-tests.md`](verification-tests)  
- [`statistical-validation.md`](statistical-validation)  
- [`economic-validation.md`](economic-validation)  

---

*Filter hard—ship fewer, truer claims.*
