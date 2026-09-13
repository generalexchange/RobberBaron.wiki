# Contributor Attribution

> **Status:** Binding project policy.  
> **Brand:** Robber Baron  
> **Companions:** [`../19-developer/quality-gates.md`](../19-developer/quality-gates.md), [`security-and-secrets.md`](26-policies/security-and-secrets)

---

## Simple View

**Only [generalexchange](https://github.com/generalexchange) / General Exchange is the project contributor identity for Robber Baron.**

AI tools (Cursor, Copilot, ChatGPT, Claude, and similar) may assist drafting and coding, but they **must never** be tagged as git co-authors, GitHub contributors, code owners, or release authors.

---

## Practical View — Rules

### Allowed

- Human commits under the General Exchange / `generalexchange` identity (or identities explicitly authorized by General Exchange).  
- Documenting that AI tools were used as *assistive tooling* in prose notes, if useful for process transparency.  
- Reviewing and accepting AI-suggested diffs only after a human owns the change.

### Forbidden

| Practice | Why |
|----------|-----|
| `Co-Authored-By: <AI tool>` trailers in git commits | Treats a tool as a project contributor |
| Adding AI accounts as GitHub collaborators / contributors | Pollutes the contributor graph |
| Listing AI systems in `CODEOWNERS`, authors files, or release notes as authors | Misstates accountability |
| Automating commits that inject AI co-author metadata by default | Creates false attribution history |

### Accountability

Every change that lands in this repository is **human-owned**. Assistive generation does not transfer authorship, liability, or contributor credit.

> **IMPORTANT**  
> If a tool or hook inserts AI co-author trailers, remove them before committing. Do not amend published history solely to scrub attribution unless General Exchange explicitly directs a history rewrite.

---

## Related pages

- [`../19-developer/getting-started.md`](../19-developer/getting-started.md)  
- [`../00-overview/current-state.md`](../00-overview/current-state.md)  
- [`what-robber-baron-should-not-become.md`](26-policies/what-robber-baron-should-not-become)  

---

*Tools assist. General Exchange contributes.*
