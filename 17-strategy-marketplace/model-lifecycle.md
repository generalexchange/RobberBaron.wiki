# Model Lifecycle

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`model-registry.md`](model-registry), [`model-health.md`](model-health), [`../15-model-validation/verification.md`](15-model-validation/verification)

---

## Simple View

Models move through states: draft → listed → healthy/degraded → retrained → superseded → retired. Lifecycle events are auditable.

---

## Practical View — States (intent)

```text
draft → submitted → tested → validated → listed
listed → degraded → suspended
any → retired / revoked (integrity)
```

Retrains mint **new versions**; they do not silently mutate `v1`.

> **WARNING**
> Hot-swapping weights under the same version id breaks consumer research and audit.

---

## Mathematical View

Lifecycle is a state machine with irreversible id minting on material change of \(m\).

---

## Related pages

- [`auditability.md`](auditability)  
- [`../16-research/research-lineage.md`](16-research/research-lineage)  

---

*New weights, new version.*
