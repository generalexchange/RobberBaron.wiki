# GS Quant — Attribution, Licensing & Trademark Firewall

> **Status:** RESEARCH / POLICY  
> **As of:** documentation pass 2026-09  
> **Upstream license (verify on pin):** Apache-2.0  
> **Affiliation:** Robber Baron is **not** affiliated with or endorsed by Goldman Sachs.

---

## Simple View

**Apache-2.0** grants permissive use of the **gs-quant source code** with conditions. It does **not** grant:

- Goldman Sachs **trademark** use  
- Implied **endorsement**  
- Access to **proprietary** non-OSS materials  
- Right to say Robber Baron is **"Goldman Sachs-grade"**

Robber Baron studies GS Quant legally by respecting license **and** trademark boundaries. Future optional integration requires compliance work documented here and in [`../22-open-source/license-analysis.md`](22-open-source/license-analysis).

---

## Practical View

### Apache-2.0 obligations (summary — not legal advice)

| Requirement | Robber Baron action |
|-------------|---------------------|
| Preserve LICENSE &amp; NOTICE | Include in SBOM / distributions if bundling |
| State modifications | If adapting GS source, document changes |
| Patent grant scope | Understand Apache patent clause; consult counsel for commercial use |
| Trademark | **No** GS trademark in RB branding |
| Warranty disclaimer | Upstream software AS-IS |

**Always re-read** the exact LICENSE file on the pinned version before shipping anything.

### Trademark firewall

| Allowed | Forbidden |
|---------|-----------|
| "Studied GS Quant (Apache-2.0)" | "Powered by Goldman Sachs" |
| "Architectural reference" | "Goldman Sachs-grade" |
| Link to public GitHub | GS logos in RB marketing |
| "Not affiliated with Goldman Sachs" disclaimer | Implied partnership in README |
| Cite Apache-2.0 compliance | Remove copyright notices |

Banned phrase also appears in [`AGENTS.md`](AGENTS) and workspace rules.

### Contributor identity (Robber Baron repo)

Git and GitHub contributions to **this repository** use **General Exchange** identity only — never AI tool attribution as contributors. See [`../26-policies/contributor-attribution.md`](26-policies/contributor-attribution).

Studying GS Quant does **not** make Goldman Sachs a Robber Baron contributor.

### If Robber Baron adds optional `gs-quant` dependency (**PLANNED**)

Checklist:

1. ADR approved with scope boundary  
2. Pin exact version in lockfile  
3. Dependency listed as **optional extra**  
4. NOTICE file aggregates Apache-2.0 upstream notices if distributing binaries  
5. CI tests adapter without secrets  
6. Documentation repeats non-affiliation  
7. No vendored source without modification headers  

### Copying vs studying

| Action | Typically OK under Apache-2.0? | RB policy |
|--------|-------------------------------|-----------|
| Read public source on GitHub | Yes | Encouraged for study |
| Copy small adapter with NOTICE | Often yes | ADR + attribution |
| Copy proprietary PDFs | **No** | **Forbidden** |
| Rebrand GS code as RB core | Legal maybe; **ethical no** | Implement natively instead |
| Import Marquee examples with keys | N/A | **Forbidden in repo** |

### Documentation attribution in this section

All `docs/28-goldman-sachs/` pages:

- Describe **EXTERNAL** upstream behavior  
- Mark Robber Baron integration **PLANNED**  
- Link to [`../22-open-source/`](22-open-source/) for dependency cards  
- Repeat non-affiliation banner  

---

## Deep View

### Apache-2.0 section 6 (trademark) — conceptual

Apache-2.0 explicitly does **not** grant trademark rights. Robber Baron must not suggest sponsorship by Goldman Sachs when discussing GS Quant study or optional adapters.

### Modified code lineage

If contributors copy/adapt Apache-2.0 files:

```text
  Original: Copyright Goldman Sachs / gs-quant contributors
  Modified by: Robber Baron contributors (General Exchange)
  Files: list paths
  Changes: summary
```

Store in `NOTICE` or `THIRD_PARTY_NOTICES` when engine exists (**PLANNED**).

### SBOM fields (**PLANNED**)

| Field | Example |
|-------|---------|
| component | gs-quant |
| version | x.y.z (pinned) |
| license | Apache-2.0 |
| usage | optional adapter |
| affiliation | none |

### Dual licensing confusion

Some firms ship **OSS core + proprietary platform**. Robber Baron must document:

```mermaid
flowchart LR
  OSS[gs-quant Apache-2.0 local]
  PLAT[Marquee proprietary EXTERNAL]
  RB[Robber Baron PLANNED]
  OSS -. study optional .-> RB
  PLAT x--x RB
```

Solid line = allowed study path. Cross = **excluded**.

### Commercial distribution considerations

If Robber Baron ever ships commercial artifacts bundling gs-quant:

- Consult qualified legal counsel  
- Verify patent and attribution clauses  
- Do not rely on this doc as legal advice  

Research-only internal use still benefits from **hygiene now**.

### Relationship to other OSS licenses in stack

| Library | License (verify) | Interaction |
|---------|------------------|---------------|
| NumPy | BSD | Compatible |
| QuantLib | BSD | Compatible |
| pandas | BSD | Compatible |
| gs-quant | Apache-2.0 | Compatible with BSD stack |

See [`../22-open-source/license-analysis.md`](22-open-source/license-analysis).

---

## Robber Baron messaging templates

### Safe short disclaimer

> Robber Baron is not affiliated with or endorsed by Goldman Sachs. GS Quant is an external Apache-2.0 open-source project studied as an architectural reference.

### Safe integration sentence (**PLANNED**)

> If enabled, an optional adapter may call gs-quant under Apache-2.0 terms; Robber Baron remains an independent product.

### Unsafe examples (never use)

- "Goldman Sachs-grade quant engine"  
- "Built with Goldman Sachs technology" (without clarifying independent OSS study)  
- "Official Goldman Sachs partner"  

---

## Audit triggers

Re-review this page when:

- First `import gs_quant` lands in repo  
- Release artifacts ship externally  
- Marketing copy mentions Goldman Sachs  
- Upstream changes LICENSE  
- CI adds gs-quant dependency  

---

## Failure modes

| Failure | Risk |
|---------|------|
| NOTICE omission | License violation |
| Trademark implication | Brand/legal |
| Proprietary doc paste | Copyright |
| Credential leakage | Security |

---

## See also

- [gs-quant-integration-strategy.md](gs-quant-integration-strategy)  
- [`../22-open-source/gs-quant.md`](22-open-source/gs-quant)  
- [`../22-open-source/license-analysis.md`](22-open-source/license-analysis)  
- [`../26-policies/research-disclaimer.md`](26-policies/research-disclaimer)  
- [`../26-policies/what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become)
