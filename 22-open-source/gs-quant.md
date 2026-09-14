# GS Quant

> **As of:** documentation pass 2026-09  
> **License (verified this pass):** Apache-2.0 — [github.com/goldmansachs/gs-quant](https://github.com/goldmansachs/gs-quant)  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.

---

## Purpose

GS Quant is an open-source Python toolkit for quantitative finance developed publicly by Goldman Sachs engineers. Public materials emphasize derivatives analytics, risk, instruments, and related research workflows. Some features historically connect to **Marquee** platform services that require separate credentials; those are **not** Robber Baron’s concern to operate.

---

## Strength

- Mature domain modeling patterns for instruments and risk-style analytics  
- Real-world packaging example of a large institutional toolkit released as OSS  
- Apache-2.0 clarity for study and potential careful dependency use  
- Educational value for API shape and modular quantitative objects  

---

## Weakness / limits for Robber Baron

- Not a drop-in Robber Baron substitute (different product goals: ML+MC research engine vs GS toolkit/platform ecosystem)  
- Marquee-connected workflows can confuse “OSS analytics” with “hosted platform”  
- Institutional abstractions may be broader than Robber Baron’s early scope  
- Studying GS Quant does **not** grant rights to proprietary non-OSS GS IP  

---

## License

**Apache-2.0** (verified against the public GitHub repository as of documentation pass 2026-09). Re-verify on upgrade.

---

## Architecture lessons

1. Clear instrument / measure / risk object separations aid composability  
2. Explicit dependencies beat hidden global state  
3. Document which features need network/platform vs pure local compute  
4. Versioning and public changelog culture matter for trust  

---

## Robber Baron integration potential

| Mode | Notes |
|------|-------|
| Study-only | Default today — ADR-aligned architecture reference |
| Optional dependency later | Only with license compliance + narrow use-cases |
| Interop adapters | Possible future: translate instrument notions—never clone Marquee |

---

## What NOT to duplicate

- Proprietary Marquee services or UI  
- Trademark / branding impersonation  
- Internal GS docs not in the OSS repo  
- “We are Goldman-equivalent” marketing  

---

## Relevance

High as **reference architecture and OSS packaging case study**; medium as a future dependency; zero as an affiliation claim.

See [gs-quant-case-study.md](gs-quant-case-study) and [gs-quant-installation-study.md](gs-quant-installation-study).

**Deep domain survey:** [`../28-goldman-sachs/`](28-goldman-sachs/) — architecture, derivatives, risk, integration strategy, Black-Litterman case study.
