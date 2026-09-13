# GS Quant Installation Study (No Credentials)

> **Status:** RESEARCH notes for contributors studying the public package  
> **As of:** documentation pass 2026-09  
> **Not affiliated with or endorsed by Goldman Sachs.**  
> **Rule:** Do **not** place real Marquee/API credentials in this repository, in committed chat logs, in CI secrets meant for GS platforms, or in docs.

---

## Simple View

There are **two different things** people conflate when they say “install GS Quant”:

1. **Standalone open-source analytics** — Python package features that run locally with ordinary scientific dependencies.  
2. **Platform-connected workflows** — features that call hosted Goldman Sachs Marquee (or related) services and need credentials.

Robber Baron’s study focus is (1). We do **not** operate Marquee. Architecture lessons do not require (2).

> **IMPORTANT**
> If an example demands session login or API keys: **stop** for Robber Baron documentation work. That path is not required for architecture study.

---

## Comparison table

| Mode | What it is | Credentials? | In scope for RB docs? |
|------|------------|--------------|----------------------|
| Standalone OSS analytics | Local quantitative objects, transforms, examples using public scientific deps | Typically **no** GS platform login for pure local examples | **Yes** |
| Marquee / platform-connected | Hosted data/services workflows | **Yes** | **No** |
| Robber Baron engine install | Future RB package | N/A today | Separate — engine does not exist yet |

---

## Practical View — Study install sketch (illustrative)

Contributors evaluating GS Quant on their **own machines** commonly use a clean virtual environment and install from PyPI or from the public GitHub source per **upstream README**. Exact commands change over time—**follow upstream docs**. This page is not a pin-perfect runbook and invents no version pins.

Illustrative only:

```text
python -m venv .venv
# activate venv (OS-specific)
pip install gs-quant
# run only examples that need no secrets
# prefer reading package layout + LICENSE first
```

### Recommended study checklist

1. Confirm `LICENSE` shows **Apache-2.0** for the version you installed.  
2. Skim package modules: instruments/measures-like concepts, dependencies declared.  
3. Identify which demos are offline vs credentialed.  
4. Map 3–5 concepts to Robber Baron planned modules (write notes in ADRs later).  
5. Uninstall or isolate the venv when done; do not commit secrets or proprietary notebooks.

### Dependency footprint (conceptual)

Expect ordinary scientific Python gravity (NumPy/pandas-class stack). Record what *you* observe for your pin—do not invent a frozen dependency tree in this doc. Compare mentally to Robber Baron’s conceptual stack:

```text
NumPy → SciPy → pandas/Polars → statsmodels → scikit-learn → Robber Baron
```

---

## What to capture when studying

| Capture | Why |
|---------|-----|
| Public module / object model notes | Feeds [gs-quant-case-study.md](22-open-source/gs-quant-case-study) |
| Which demos are offline | Keeps RB firewall honest |
| Dependency footprint (observed) | Informs future `pyproject` extras design |
| LICENSE/NOTICE presence | Compliance hygiene |
| Packaging patterns (extras, namespaces) | Lessons for RB packaging later |

## What never to capture

| Never capture | Why |
|---------------|-----|
| Tokens, cookies, client secrets | Security + policy |
| Customer or proprietary datasets | Legal / ethical |
| Internal non-public GS documents | Hard stop |
| Screenshots of credentialed portals in-repo | Same |

> **WARNING**
> “I will redact the key later” is how keys land in git history. Don’t paste them at all.

---

## Deep View — Why the firewall is architectural

Robber Baron’s planned boundaries:

- **Floppydisk (EXTERNAL):** canonical market state / context  
- **Robber Baron:** quant computation ownership (ADR-002)  
- **General.exchange (EXTERNAL):** downstream execution (ADR-003)  

Inserting a foreign platform session into the **center** of analytics creates:

- Hidden availability constraints  
- Irreproducible “works only on VPN days” science  
- Confused licensing/ops ownership  
- Brand entanglement risk  

Studying GS Quant **without credentials** forces attention onto the part that matters for RB: **local analytical structure**.

---

## Relationship to Robber Baron install

Robber Baron itself has **no** quant engine install yet. See [`../19-developer/getting-started.md`](../19-developer/getting-started.md).

| Action | Installs Robber Baron? |
|--------|------------------------|
| `pip install gs-quant` | **No** |
| Reading RB docs | **No** |
| Future `pip install robber-baron` (PLANNED name TBD) | Only when it exists |

Studying GS Quant is optional education, not a prerequisite binary for RB.

---

## Contributor FAQ

**Q: Do I need GS Quant to contribute to Robber Baron docs?**  
A: No. The case study already extracts lessons. Local install is optional deeper study.

**Q: Can I use credentialed features on my own time?**  
A: That is between you and the upstream provider’s terms. Do not bring secrets, proprietary data, or credentialed write-ups into Robber Baron.

**Q: Can CI install GS Quant?**  
A: Only if useful for **offline** tests with no secrets; prefer not coupling RB CI to foreign platforms.

---

## Conclusion

Keep a hard line: **OSS learning without credentials** vs **platform integration**. Robber Baron documentation only needs the former. Architecture teachers should not require production logins.

---

## See also

- [gs-quant-case-study.md](22-open-source/gs-quant-case-study)  
- [gs-quant-and-open-source-tradition.md](22-open-source/gs-quant-and-open-source-tradition)  
- [license-analysis.md](22-open-source/license-analysis)  
- [`../19-developer/security.md`](../19-developer/security.md)  
