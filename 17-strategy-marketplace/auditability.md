# Auditability

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../16-research/computational-provenance.md`](../16-research/computational-provenance.md), [`../15-model-validation/research-integrity.md`](../15-model-validation/research-integrity.md)

---

## Simple View

**Auditability** means an independent party can reconstruct why an artifact had a given tier, what evidence existed, who changed what, and how signals were produced—without secret sauce erasing the trail (licenses may still protect IP).

---

## Practical View — Audit trail contents

- Evidence bundle hashes  
- Tier policy version  
- Reviewer sign-offs  
- Listing/delisting events  
- Health alerts  
- Holdout access logs  
- Pricing/settlement refs (when exist)—no secrets  

> **IMPORTANT**
> Auditability supports integrity—not a promise that audited strategies profit.

---

## Mathematical View

Audit log is an append-only sequence \(a_k\) with hash chaining \(h_k = H(a_k\|h_{k-1})\) (**PLANNED** design pattern).

---

## Related pages

- [`marketplace-concept.md`](17-strategy-marketplace/marketplace-concept)  
- [`../26-policies/security-and-secrets.md`](../26-policies/security-and-secrets.md)  

---

*If it cannot be audited, it cannot be trusted—tier or not.*
