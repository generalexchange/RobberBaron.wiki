# Reproducibility (Research Practice)

> **Status:** RESEARCH / PLANNED. Implementation status: **PLANNED**.  
> **Brand:** Robber Baron  
> **Companions:** [`../15-model-validation/reproducibility.md`](15-model-validation/reproducibility), [`deterministic-research.md`](deterministic-research), [`research-hardware.md`](research-hardware)

---

## Simple View

In research practice, reproducibility is a **habit**: lock environments, pin data, seed RNGs, archive configs, and verify reruns before upgrading tiers.

---

## Practical View

### Researcher checklist

- [ ] Lockfile committed  
- [ ] Data snapshot pinned  
- [ ] Seeds set & recorded  
- [ ] Hardware/arch noted  
- [ ] Rerun smoke OK  
- [ ] Diff explained if not bit-identical  

### MC note

Document path counts and SE; seed alone does not make under-sampled MC “true.”

---

## Mathematical View

See validation companion; practice implements \(R(c,d,s)\) repeatedly under CI.

---

## Related pages

- [`computational-provenance.md`](computational-provenance)  
- [`performance-benchmarking.md`](performance-benchmarking)  

---

*Reproduce before you brag.*
