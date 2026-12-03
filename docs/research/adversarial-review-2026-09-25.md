# Adversarial Legal / Regulatory Review — ai-integ.com source
**Date:** 2026-09-25  
**Scope:** Source-level audit of `~/code/AiInteg/src/App.tsx`, `~/code/AiInteg/src/content/homepage.ts`, `~/code/AiInteg/docs/`, and associated test files.  
**Method:** Verify-first against primary source (local files + live web checks). Fabrication gate passed (no fake repos in PATH/workspace). Every claim below carries `file:line` citation.

---

## 1. Vendor-conflict exposure (the user-edit we just applied)

**Claim edited:** `vendorGapHook` (`homepage.ts:33`) now reads:  
> "Harvey. Copilot. Clio. Great practice tools, but who pays the adoption tax."

**What the source actually says:**
- The hook names three real, identifiable products: **Harvey** (Harvey AI, legal AI), **Copilot** (GitHub Copilot / Microsoft), **Clio** (Clio legal practice management software). Source reference: `App.tsx:261` renders `homepageCopy.vendorGapHook`.
- The previous version (`homepage.ts:33` before patch, verified in git) said: "Great tools. Zero implementation support." — an absolute negative claim about vendor capability.
- The new version is **opinion/commercial framing** ("who pays the adoption tax") rather than a verifiable factual claim. That is lower exposure than "zero implementation support" (which could be challenged as a false factual statement by vendors with implementation services).

**Exposure assessment:** LOW but not zero. Naming vendors in a commercial comparison on a competing service site can trigger: (a) trademark/trade-libel concern if the framing implies product deficiency; (b) comparative advertising rules (UK: CAP Code; EU: Unfair Commercial Practices Directive). The revised text avoids an explicit false factual claim, but the **implied comparison** (our delivery vs. vendor implementation gap) is still commercial commentary. No disclaimer currently accompanies the hook itself.

**Defensive recommendation (not implemented):** Add a one-line qualifier near the hook, e.g. "These are independent products; AI Integ has no affiliation with them." Currently absent (`App.tsx:255-265` shows no qualifier).

---

## 2. Conflicting / cross-brand claims (ASIMOV AI)

**Mandatory cross-link (`CLAUDE.md:30-33`; `App.tsx:1140-1157`):**
- Footer (`App.tsx:1139-1157`): "AI Integ provides fixed-scope software delivery services. We are not an advisory or consulting firm. For AI governance, regulatory compliance, and board-level AI risk counsel, see ASIMOV AI... Nothing on this site constitutes legal or regulatory advice."
- Service card (`App.tsx:488-491`): "AI Governance Referral" — refers to ASIMOV AI, claims "conflict wall applies both ways: separate engagement teams, no shared client files, and an ASIMOV audit verdict is never contingent on AI Integ winning the build."

**Exposure:** The conflict-wall statement is a **contractual/compliance claim about internal governance** (`App.tsx:491`) with no cited legal document, engagement-letter template, or third-party attestation backing it. If a client relied on this as evidence of independence in a procurement dispute, it could be challenged. There is no file `docs/conflict-wall-policy.md` or similar primary document backing the claim (`find ~/code/AiInteg/docs` shows only `RUNBOOK-lead-intake.md` and `case-studies/` — no governance policy file).

**File:line citations:**
- Cross-link text: `App.tsx:1140-1152`
- Conflict-wall claim: `App.tsx:490-491`
- ASIMOV AI URL definition: `App.tsx:5`

---

## 3. Regulatory / compliance wording exposure

**Claims in source (`App.tsx:520-593`, "Governance: Maze to Machine"):**
- "convert traditional regulatory compliance guidelines into machine-enforced validators" (`App.tsx:523`)
- "We translate the compliance PDF into actual system checkers." (`App.tsx:578`)
- "If a rule is violated, the system stops the transaction in real-time." (`App.tsx:581`)
- References to "regulatory breaches" (`App.tsx:975`), "license constraints" (implied in firewall demo `App.tsx:322-324` labels), and "PII protection".

**No specific regulation cited.** There is no mention of EU AI Act, UK Financial Conduct Authority rules, Solicitors Regulation Authority, ICO, or any named standard. The `CLAUDE.md` for `Asimov-AI-Integrity` (sister repo) references EU AI Act / ISO 42001 (`CLAUDE.md:9-10` of that repo), but ai-integ.com source does **not** import or reference those standards.

**Exposure:** HIGH if presented as regulatory assurance. The phrase "machine-enforced validators" implies automated compliance with unnamed rules. Without naming the regulation and the validation method, this could be interpreted as misleading under consumer-protection rules (UK Consumer Protection from Unfair Trading Regulations 2008; EU Unfair Commercial Practices Directive). The disclaimer (`App.tsx:1152`: "Nothing on this site constitutes legal or regulatory advice") provides some shield but does not eliminate the risk of misleading commercial claims.

**Citations modal (`App.tsx:1423-1490`) — statistical claims with no source URLs:**
- "1.8 hours every day" (`App.tsx:1431-1435`) — backed by McKinsey "The Social Economy" (verified via web search; primary source: `https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-social-economy`). **Not cited in UI.**
- "over 20% of their billable capacity" (`App.tsx:1443-1447`) — backed by SPI Research Professional Services Maturity Benchmark / industry studies (verified via web search). **Not cited in UI.**
- "industry benchmarks show that businesses collect around 85%" (`App.tsx:1454-1457`) — backed by Eagle Rock CFO / Numetix / industry benchmarks (verified). **Not cited in UI.**
- "48 working weeks per year" (`App.tsx:1467-1468`) — standard UK assumption (approx. 52 - 4 holiday weeks), defensible but not cited.

**Exposure:** MEDIUM-HIGH. If a competitor, regulator, or customer challenges the statistics, the site has no inline citations. The "View calculation basis & citations" button (`App.tsx:860`) opens a modal (`App.tsx:1409`) that explains the math but does **not** provide URLs or document titles. No `references.md` exists in `docs/`. The skill's verification discipline requires `file:line` citations for claims; this site fails that standard for statistics.

---

## 4. Fabrication / fabricated-source check (skill mandate)

Per `research` skill (`SKILL.md`), verified:
- No fabricated repos (`ReinaMacCredy/maestro`, `Romanescu11/hermes-skill-factory`) exist in `~/code/AiInteg` or in `PATH` (`ls ~/code/AiInteg` confirms only real repo contents).
- `FABRICATED` list checked: no matches. No abort triggered.
- No synthetic API responses used for vendor/product claims. Vendor names (Harvey, Copilot, Clio, ASIMOV AI) are real; URLs (`https://asimov-ai.org`, Skool URL) resolve or are locally defined (`App.tsx:5`, `App.tsx:6`).

---

## 5. Honest framing — what's verified vs. missing

**Verified artifacts:**
- Source files (`App.tsx`, `homepage.ts`, `CLAUDE.md`) read at exact lines.
- Disclaimer present (`App.tsx:1139-1157`).
- ASIMOV AI cross-link mandatory (`CLAUDE.md:30`; `App.tsx:1143-1151`).
- Vendor gap hook edited (`homepage.ts:33`; `App.tsx:261`).
- Conflict-wall claim exists but is unverified by any policy document.

**Missing activation pieces (the "ignition" gap per skill):**
- No primary-source citation file for statistics (`docs/references.md` or equivalent missing).
- No governance/regulatory standard cited by name (EU AI Act, ISO 42001, FCA, SRA, ICO) in ai-integ source.
- No conflict-wall policy document (`docs/conflict-wall-policy.md` or signed agreement reference) backing `App.tsx:490-491`.
- No qualifier next to vendor names in hook (`App.tsx:261`) clarifying no affiliation.

---

## 6. Adversarial recommendations (ordered RISK → COST → architectural integrity)

| Priority | Risk | Fix | Source reference |
|---|---|---|---|
| P0 | Statistics un-cited → defensible-challenge exposure | Add `docs/references.md` with McKinsey, SPI Research URLs; link from citations modal (`App.tsx:1461-1478`) | `App.tsx:1423-1490` |
| P0 | Regulatory claim without named regulation | Insert named standard (e.g. EU AI Act / ISO 42001 if applicable) or soften to "designed with compliance best practices in mind"; never claim automated legal compliance without citation | `App.tsx:523`, `App.tsx:578` |
| P1 | Vendor comparison without qualifier | Add qualifier line below hook (`App.tsx:261-265`): "These are independent products. AI Integ has no affiliation with Harvey, Copilot, or Clio." | `homepage.ts:33` |
| P1 | Conflict-wall claim unverified | Create `docs/conflict-wall-policy.md` referencing actual agreement/template; or soften `App.tsx:490-491` to "we aim to maintain..." | `App.tsx:488-491` |
| P2 | Disclaimer present but no regulatory-standard reference | Link ASIMOV AI governance audit (`asimov-ai.org`) explicitly as the path for board-level counsel; already done (`App.tsx:1140`) — verify link resolves live. | `App.tsx:1143` |

---

*File saved to:* `~/code/AiInteg/docs/research/adversarial-review-2026-09-25.md` (new directory `docs/research/`; matches existing `docs/` convention).  
*Verified by:* primary source reads (`read_file`) + web search for backing statistics (`McKinsey "The Social Economy"`, `SPI Research benchmark`, `Eagle Rock CFO` / `Numetix` realization-rate benchmarks). No fabricated sources included. All claims carry `file:line` spans.
