# Documentation System

> **Status:** RESEARCH / process definition  
> **As of:** documentation pass 2026-09  
> **Brand:** Robber Baron

---

## Purpose

Robber Baron’s docs are not marketing filler. They are the **primary artifact** while the engine is unbuilt. This page defines how documentation is organized, labeled, and kept honest.

---

## Tree layout

```text
docs/
  00-overview/ … 18-compute-economics/   # product & domain
  19-developer/                          # engineering conventions (this section)
  20-case-studies/
  21-literature/
  22-open-source/
  23-glossary/
  24-references/
  25-roadmap/
  26-policies/
  README.md                              # master navigation
```

Numbered prefixes keep GitHub-wiki-style browsing stable.

---

## Status labels

| Label | Meaning |
|-------|---------|
| **IMPLEMENTED** | Working capability in this repository |
| **PARTIAL** | Incomplete in-repo work |
| **EXPERIMENTAL** | Prototype only |
| **PLANNED** | Architectural / product intention |
| **EXTERNAL** | Sibling product not in this repo |
| **RESEARCH** | Conceptual / methodological content |

Almost all engine behavior is **PLANNED** or **RESEARCH** as of 2026-09.

---

## Reading levels (where used)

1. **L1 Intuition** — plain-language purpose  
2. **L2 Mechanics** — planned contracts and flows  
3. **L3 Implications** — failure modes and discipline  

---

## Writing rules

| Do | Don’t |
|----|-------|
| Use brand **Robber Baron** (two words) | Write “Robert Baron” |
| Cite literature by author/year/title | Paste textbook chapters or papers |
| Mark APIs/tests as nonexistent when true | Imply shipping endpoints |
| Say GS Quant is an architectural reference | Claim affiliation or “Goldman Sachs-grade” |
| Note “verify before vendoring” on licenses | Assert unverified license trivia as fact |
| Date-check with “as of documentation pass 2026-09” | Leave timeless false shipping claims |

---

## Cross-linking

Prefer relative links between docs. When mapping code ↔ docs, state clearly if **code paths do not exist yet** ([code-to-documentation-mapping.md](19-developer/code-to-documentation-mapping)).

---

## Diagrams

Mermaid is preferred for flows. Diagrams describe **intent** unless labeled as reflecting implemented code.

---

## Related docs

- [`../README.md`](https://github.com/generalexchange/RobberBaron/blob/main/README.md) — master index  
- [implementation-map.md](19-developer/implementation-map)  

---

*How Robber Baron documentation stays coherent and truthful.*
