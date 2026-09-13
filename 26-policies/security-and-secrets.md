# Security and Secrets

> **Status:** RESEARCH / PLANNED policy intent. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../16-research/observability.md`](../16-research/observability.md), [`../16-research/computational-provenance.md`](../16-research/computational-provenance.md), [`brokerage-boundary.md`](26-policies/brokerage-boundary)

---

## Simple View

Robber Baron research systems will handle credentials for data vendors, cloud (if any), marketplace settlement, and user auth. **Secrets never belong in git, notebooks committed to public branches, docs, or unstructured logs.**

> **IMPORTANT**
> This repository currently has no secret store integration. Until it does, the rule is still: do not invent or paste credentials into documentation or sample code.

---

## Practical View — Rules

### Never commit

- API keys, tokens, private keys, mnemonics  
- `.env` with real values (use `.env.example` with empty placeholders only)  
- Customer account numbers, government IDs  
- Private IP inventories / internal hostnames as “required config”  

### Logging & provenance

- Redact `Authorization`, cookies, wallet keys  
- Metering logs store usage, not secrets  
- Crash dumps scrubbed  

### Developer hygiene (intent)

- Secret scanning in CI (**PLANNED**)  
- Short-lived tokens  
- Least-privilege data access to Floppydisk (**EXTERNAL**)  
- Separate research vs production credentials when they exist  

### Docs & examples

- Use `YOUR_API_KEY` placeholders  
- No “real-looking” keys  
- No private network diagrams with actual addresses  

> **WARNING**
> Marketplace/USDC designs (**PLANNED**) multiply key-management surface. Settlement keys are not research notebook toys.

---

## Mathematical View

Security policy constrains the observable projections of system state: public artifacts \(A_{\mathrm{pub}} = \Pi_{\mathrm{redact}}(A)\).

---

## Related pages

- [`../18-compute-economics/usdc-settlement.md`](../18-compute-economics/usdc-settlement.md)  
- [`../17-strategy-marketplace/auditability.md`](../17-strategy-marketplace/auditability.md)  
- [`what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become)  

---

*If it unlocks money or data, it isn’t sample text.*
