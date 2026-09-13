# Research Hardware

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`local-compute.md`](16-research/local-compute), [`../01-architecture/adr/ADR-006-coreml-local-deploy.md`](../01-architecture/adr/ADR-006-coreml-local-deploy.md), [`../01-architecture/python-rust-coreml.md`](../01-architecture/python-rust-coreml.md)

---

## Simple View

This page describes **candidate** hardware environments for Robber Baron research compute. It does **not** claim a confirmed production fleet from repository contents—there is no infra-as-code here yet.

> **RESEARCH NOTE — NOT CONFIRMED IN REPO**
> **Apple Silicon / local Mac** appears in architectural intent (Core ML local deploy ADR) as a **candidate** research and inference environment. This repository does **not** currently contain machine inventory, MDM configs, private hostnames, IPs, or credentials confirming specific Mac hardware is provisioned. Treat Mac/Apple Silicon as **design intent**, not audited inventory.

---

## Practical View — Candidate classes

| Class | Role (intent) | Status |
|-------|---------------|--------|
| Apple Silicon Mac (local) | Research iteration; possible Core ML inference | **Candidate / NOT CONFIRMED IN REPO** |
| x86_64 Linux workstation/server | Heavier batch sims | **PLANNED** generic |
| GPU hosts | Large MC / deep models if needed | **PLANNED** optional |
| CI runners | Repro & tests | **PLANNED** |

### Documentation rules

- No private IP addresses  
- No hostnames that look like internal inventory unless public by design  
- No credentials, serial numbers, or user home paths as requirements  
- Record only **hardware class** in provenance (e.g. `aarch64-darwin`, `cuda12-class`)  

### Implications for research

- Binary wheels / Rust targets must consider `aarch64-apple-darwin`  
- Determinism may differ across arch—tolerance policies needed  
- Performance benchmarks must label arch  

---

## Mathematical View

Hardware class \(h\) enters provenance; numerical equality across \(h_1\neq h_2\) is not assumed without testing.

---

## Related pages

- [`performance-benchmarking.md`](16-research/performance-benchmarking)  
- [`../25-roadmap/near-term.md`](../25-roadmap/near-term.md)  

---

*Candidate silicon is not confirmed inventory—label the difference.*
