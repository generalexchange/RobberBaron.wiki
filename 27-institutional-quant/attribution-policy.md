# Institutional Attribution Policy

> **Status:** Binding documentation policy for Section 27  
> **Brand:** Robber Baron  
> **Companion:** [`../26-policies/contributor-attribution.md`](26-policies/contributor-attribution) (Git contributor identity)

---

## Executive Summary

Robber Baron documents institutional quantitative finance methods with **strict honesty about provenance**. This policy defines how to attribute models developed at Goldman Sachs, GS-affiliated researchers, other institutions, academic authors, and Robber Baron’s own research implementations—without implying bank affiliation, endorsement, or proprietary access.

---

## Why It Matters

Misattribution in quant finance documentation causes:

- **Legal and reputational risk** — implying GS endorsement or proprietary knowledge.
- **Research integrity failures** — treating folklore as institutional canon.
- **Implementation errors** — copying “Goldman-grade” marketing instead of published math.

Robber Baron studies public materials (papers, textbooks, open-source toolkits) and labels everything else **STATUS UNKNOWN** or **PLANNED**.

---

## Attribution Categories

Use exactly one primary category per model, plus optional secondary tags.

| Category | Label | When to use |
|----------|-------|-------------|
| **Developed at GS** | `Developed at GS` | Model or toolkit **publicly released** by Goldman Sachs (e.g., GS Quant OSS components with clear GS authorship) |
| **GS-affiliated researchers** | `GS-affiliated researchers` | Published academic/industry work by authors who were GS-affiliated **at time of publication** (verify in paper) |
| **Used by institutions** | `Used by institutions` | Widely adopted industry practice **without** claiming Robber Baron or GS invented it (e.g., RiskMetrics EWMA) |
| **Academic models** | `Academic models` | Peer-reviewed or canonical textbook models with clear citation (Black-Litterman, Heston, Kyle, etc.) |
| **Institutional methodologies** | `Institutional methodologies` | Industry standards / vendor frameworks (ISDA, BCBS, vendor risk engines) |
| **Robber Baron research implementations** | `Robber Baron research implementations` | **PLANNED** or **CONCEPTUAL** designs documented here—not shipped code |

---

## Goldman Sachs — Explicit Rules

### Allowed

- State that **GS Quant** is an Apache-2.0 open-source toolkit **developed by Goldman Sachs engineers** and studied by Robber Baron as **EXTERNAL REFERENCE**.
- Cite **public** GS-authored or GS-affiliated **published papers** with full bibliographic detail.
- Describe **public API shapes** visible in the GS Quant GitHub repository.
- Use neutral language: “institutional practice,” “widely used in sell-side analytics,” “described in public literature.”

### Forbidden

| Practice | Why forbidden |
|----------|---------------|
| “Goldman Sachs-grade” / “GS-level” marketing | Implies endorsement and quality certification |
| Claiming Robber Baron is affiliated with GS | False affiliation |
| Copying or paraphrasing **non-public** GS internal docs | IP / confidentiality |
| Stating GS **uses** a specific internal model unless **publicly documented** | Unverifiable claim |
| Inventing performance metrics “as GS would run it” | Fake benchmarks |
| Listing proprietary Marquee features as if Robber Baron implements them | Platform confusion |

> **IMPORTANT**  
> **Developed at GS** applies to **public** artifacts. Internal desk models are **STATUS UNKNOWN** unless published.

---

## Other Institutions

Apply the same discipline for JPMorgan, Morgan Stanley, Citadel, Two Sigma, etc.:

- Cite **public** papers, patents, blog posts, or open-source releases.
- Do not claim Robber Baron replicates a fund’s **proprietary** stack.
- “Used by institutions” means **documented industry adoption**, not Robber Baron verification of a specific desk’s stack.

---

## Academic Models

For academic models (Heston 1993, Black-Litterman 1990/1992, Almgren–Chriss 2000, etc.):

- Full citation in **References** section of each page.
- Distinguish **original paper** from **industry variants** (e.g., BGM vs HJM implementation choices).
- Note known **extensions** and **known errors** in popular expositions.

---

## Robber Baron Integration Language

When describing future engine behavior:

| Phrase | Meaning |
|--------|---------|
| **PLANNED** | Design intent; no code |
| **CONCEPTUAL** | Research literacy; not a spec |
| **EXTERNAL REFERENCE** | Floppydisk, GS Quant, QuantLib, etc. |
| **IMPLEMENTED** | **Documentation only** in this repo unless explicitly tied to code elsewhere |

Example (correct):

> **Robber Baron Integration (PLANNED):** Portfolio engine may consume equilibrium returns from a Black-Litterman posterior; **not implemented**.

Example (incorrect):

> Robber Baron implements institutional Black-Litterman used by Goldman Sachs.

---

## Floppydisk & General.exchange

| Product | Attribution |
|---------|-------------|
| **Floppydisk** | **EXTERNAL** data/context layer — not Robber Baron |
| **General.exchange** | **EXTERNAL** product surface — not Robber Baron |

Never merge their attribution with Robber Baron model authorship.

---

## Contributor Identity (Git)

Git commits remain **General Exchange only**. See [`../26-policies/contributor-attribution.md`](26-policies/contributor-attribution). AI tools are never co-authors.

This policy governs **model and institution attribution in prose**, not Git metadata.

---

## Documentation Checklist

Before merging a Section 27 page:

- [ ] Primary attribution category stated near top  
- [ ] No fake performance numbers  
- [ ] No investment advice  
- [ ] GS mentions include non-affiliation disclaimer where relevant  
- [ ] **Implementation Status** section present  
- [ ] References cite verifiable sources  
- [ ] Cross-links use relative paths to other `docs/` sections  

---

## Example Attributions

| Model | Primary category | Notes |
|-------|------------------|-------|
| Black-Litterman | Academic models | Black & Litterman (1991/1992); He & Litterman (1999) exposition |
| GS Quant toolkit | Developed at GS (OSS) | Apache-2.0; EXTERNAL REFERENCE for Robber Baron |
| RiskMetrics EWMA | Used by institutions | J.P. Morgan/RiskMetrics 1990s public methodology |
| Heston model | Academic models | Heston (1993) |
| Gordon Ritter RL papers | GS-affiliated researchers | Verify affiliation at publication date per paper |
| SVI parameterization | Academic models | Gatheral (2004) |
| Robber Baron temporal engine | Robber Baron research implementations | PLANNED |

---

## References

- Robber Baron: [`../22-open-source/gs-quant.md`](22-open-source/gs-quant)  
- Robber Baron: [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)  
- GS Quant: [github.com/goldmansachs/gs-quant](https://github.com/goldmansachs/gs-quant) (Apache-2.0, **EXTERNAL REFERENCE**)

---

## Implementation Status

| Item | Status |
|------|--------|
| This policy document | **IMPLEMENTED** (docs) |
| Automated attribution linting | **PLANNED** |
