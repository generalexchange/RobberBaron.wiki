# Case Study: Historical State Similarity

> **Status:** RESEARCH narrative  
> **As of:** documentation pass 2026-09

---

## QUESTION

Can retrieving historically “similar” market states (analogs) improve forecasts—or does it create a storytelling engine that confuses resemblance with causation?

---

## DATA

- State vectors (returns, vol, spreads, macro context from Floppydisk RAG/CAG EXTERNAL)  
- Distance / similarity metric definition  
- Forward outcomes after analog dates  
- Careful handling of overlapping windows  

---

## HYPOTHESIS

Analogs can provide a **nonparametric scenario library** for Monte Carlo or for prior elicitation—but they do not prove that the future will rhyme.

---

## METHOD (PLANNED)

1. Define state features available PIT  
2. Retrieve k-nearest historical states with embargo around today  
3. Study forward return/vol distributions of analogs  
4. Use as scenario inputs, not as a single predicted path  
5. Evaluate whether analog ensembles beat simple baselines  

---

## FAILURE MODES

- Cherry-picking analogs that match the desired narrative  
- Using features that embed the outcome  
- Tiny k with huge claims  
- Ignoring that many “similar” states diverge violently later  

---

## EVIDENCE STANDARD

Analog methods must beat or inform baselines on pre-registered probabilistic scores. Gallery of pretty historical charts is not evidence.

---

## CONCLUSION

Historical similarity is a **scenario tool** inside OBSERVE → SIMULATE, not a prophecy. Tie to [`../08-rag-cag/`](../08-rag-cag/) for context retrieval discipline.
