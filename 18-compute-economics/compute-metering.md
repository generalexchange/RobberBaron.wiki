# Compute Metering

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`usage-credits.md`](18-compute-economics/usage-credits), [`../16-research/observability.md`](../16-research/observability.md), [`../16-research/computational-provenance.md`](../16-research/computational-provenance.md)

---

## Simple View

**Compute metering** records how much computational work a job consumed—CPU/GPU time, memory-time, path counts, bytes processed—so usage can be attributed, limited, and (later) priced.

---

## Practical View — Meter dimensions (intent)

| Dimension | Example unit |
|-----------|--------------|
| Wall / CPU time | second-equivalents |
| Accelerator time | GPU-sec class |
| MC paths | path-count |
| Inference calls | requests / tokens-analogue |
| Data egress | bytes (careful) |
| Storage of artifacts | GB-month |

### Principles

- Prefer meters tied to provenance  
- Separate scientific success from billable usage (failed jobs may still cost)  
- No secrets in meter logs  
- Local-only runs may meter for honesty even if price is zero  

> **IMPORTANT**
> Metering accuracy targets will be versioned when built—no fake precision SLAs here.

---

## Mathematical View

Usage vector \(u\in\mathbb{R}^d_{\ge 0}\) aggregates resource measures. Invoice functionals \(\langle p, u\rangle\) appear in pricing docs—conceptual only.

---

## Related pages

- [`compute-pricing.md`](18-compute-economics/compute-pricing)  
- [`../16-research/performance-benchmarking.md`](../16-research/performance-benchmarking.md)  

---

*What isn’t metered can’t be fairly shared.*
