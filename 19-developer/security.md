# Security (PLANNED / RESEARCH)

> **Status:** PLANNED engineering hygiene and threat awareness  
> **As of:** documentation pass 2026-09  
>
> There is no production Robber Baron deployment in this repository to harden yet. This document sets expectations so security is not bolted on after the first API appears.

---

## Scope

| In scope for this engine | Out of scope |
|--------------------------|--------------|
| Protecting research configs, secrets, and artifacts | Becoming a bank security program |
| Safe handling of market data contracts from Floppydisk (EXTERNAL) | Securing General.exchange UX (EXTERNAL owns its surface) |
| Preventing credential leakage in git/CI/docs | Claiming formal certifications without audit |

---

## Threat sketch (future system)

| Threat | Example | Mitigation intent |
|--------|---------|-------------------|
| Secret leakage | API keys in notebooks committed to git | Secret scanning; redacted configs; keychain |
| Data exfiltration | Research exports containing sensitive context | Access control; egress policies |
| Supply chain | Malicious dependency update | Lockfiles; review; pin policies |
| Model / research tampering | Altered artifacts mispresented as validated | Checksums; signed provenance when feasible |
| Prompt / RAG poisoning (if LLM assists research) | Hostile documents shaping “context” | Provenance; retrieval evaluation; human review |
| Confused deputy | Engine used to trigger brokerage actions | Hard boundary: no order entry in Robber Baron |

---

## Engineering hygiene (from day one of code)

1. Never commit live credentials, customer data dumps, or proprietary third-party datasets without legal clearance  
2. Default CI must run without live vendor credentials  
3. Dependency licenses reviewed before vendoring (see [`../22-open-source/license-analysis.md`](../22-open-source/license-analysis.md))  
4. Principle of least privilege for service identities  
5. Audit logging for research job submission once APIs exist  

---

## Quantitative integrity as security-adjacent risk

In this domain, **silent research fraud modes** are as dangerous as classical exploits:

- Look-ahead bias presented as alpha  
- Survivorship-tainted universes  
- Unrealistic fills  
- Overfit models shipped without validation cards  

Treat these as **integrity defects** gated like security bugs ([testing.md](19-developer/testing), [quality-gates.md](19-developer/quality-gates)).

---

## GS Quant / third-party credentials

Robber Baron’s study of GS Quant concerns **open-source Apache-2.0 packaging and architecture**. Do **not**:

- Embed Marquee credentials in this repo  
- Document real tokens “for convenience”  
- Imply affiliation with Goldman Sachs  

See [`../22-open-source/gs-quant-installation-study.md`](../22-open-source/gs-quant-installation-study.md).

---

## Incident response (PLANNED stub)

When a deployment exists: revoke credentials, rotate secrets, assess artifact integrity, notify affected sibling systems (Floppydisk / General.exchange) as appropriate. Flesh out runbooks at first production exposure.

---

## Related docs

- [configuration.md](19-developer/configuration)  
- [api.md](19-developer/api)  
- [`../26-policies/`](../26-policies/)  

---

*Security intent for Robber Baron before there is a production attack surface.*
