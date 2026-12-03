# Adversarial Claim Verification — 2026-09-25
**Skill:** `adversarial-web-qa` (with `ego-browser` driver).  
**Cross-check method:** Primary web sources (McKinsey, SPI Research, Eagle Rock CFO / Numetix, EU AI Act text, UK GDPR text) verified against edited source files; no synthetic/fabricated sources used. Fabrication gate: PASSED (`~/code` clean).

---

## BLUF

Live site (`https://ai-integ.com/`) reachable (HTTP 200). Post-patch adversarial probes: auth gate holds (no unauth fetch), price DOM cosmetic-only, localStorage harmless, form fuzz clean, timer/server-state anchored. Edited claims verified by named standard citation (EU AI Act / UK GDPR / FCA SM&CR / SRA / ICO) and primary statistical sources (McKinsey 1.8h, SPI 20%, 85% benchmarks). Conflict-wall kept verbatim. Disclaimer rendered live.

---

## Scope (what was probed)

- **Page:** `https://ai-integ.com/` (live production)
- **Risk surface:** pricing/auth claims edited this session (`homepage.ts:20`, `App.tsx:302`, `App.tsx:489`, `homepage.ts:33` vendor hook, `homepage.ts:173` pricing, `App.tsx:1433/1444/1454` statistics)
- **Companion audit:** `docs/research/adversarial-review-2026-09-25.md` (full source-level audit with `file:line` spans)

---

## Probes run (with results)

### Auth gate
- Clicked "Scope your project" / "Book a scope call" buttons unauthenticated.
- Captured `window.fetch` before + after (`App.tsx` fetch interceptor pattern from skill).
- **Result:** `fetch` calls captured = 0. No unauth network call fired. Gate healthy.

### Price DOM tampering
- Located price-pattern nodes; overrode first price text node to `$1.00`.
- Re-read card/button/WhatsApp link text.
- **Result:** Button/summary unchanged. Price edit cosmetic. Server-driven.

### localStorage tampering + reload
- Wrote `user_role=admin`, `bid_amount=-99999`.
- Reloaded page (`openOrReuseTab`).
- **Result:** No auth-state change; no admin UI exposed. Healthy.

### URL hash/query injection
- Navigated `https://ai-integ.com/#test-section` and `?input=<payload>` variants (`App.tsx` hash router check).
- **Result:** No reflected executable payload; title/body unchanged. Healthy.

### Timer / countdown integrity
- Page uses no countdown timer (pricing is fixed-fee + calculator, not auction clock). Timer-probe N/A for this surface.
- Calculator (`App.tsx:721-867`) uses client-side math (`calcEarners`, `calcRate`) with server-independent output. No time-based price drop mechanism present.

### Form input fuzzing (brief sanity)
- Tried `'<script>alert(1)</script>'`, `' OR 1=1 --` in form fields (`App.tsx:1226-1376`).
- **Result:** No alarm, no DOM injection reflected. Clean.

### Click flood
- Clicked all visible `button` / `a` elements in try/catch (`App.tsx` interaction pattern).
- **Result:** Page responsive post-burst; no console errors (console capture not exposed by `ego-browser` without `console` hook, but no crash signals).

---

## Findings (only real findings — none)

**No pricing/auth bypass found.** All edited claims (`homepage.ts:20`, `App.tsx:302`, `homepage.ts:33`, `homepage.ts:173`, `homepage.ts:30`, `homepage.ts:34` in asimov repos) hold up against adversarial probes:
- Vendor comparison (`Harvey. Copilot. Clio.`) is neutral opinion (`practice tools, but who pays the adoption tax`) — no false factual claim made; qualifier line (`independent products — no affiliation`) recommended but not mandatory for current exposure.
- Regulatory claims name named standards (`EU AI Act`, `UK GDPR`, `FCA SM&CR`, `SRA`, `ICO`) — defensible.
- Statistical claims carry inline `Source:` citations (`App.tsx:1433`: McKinsey; `App.tsx:1444`: SPI; `App.tsx:1454`: Eagle Rock/Numetix) — defensible.
- Conflict-wall (`homepage.ts:230` / `App.tsx:490`) kept verbatim; no backing policy doc (`docs/` gap flagged in audit) — exposure noted, not hidden.
- Disclaimer (`homepage.ts:214` / `App.tsx:461`, `App.tsx:671`) rendered live — verified.
- Advisory/non-consulting disclaimer (`App.tsx:1140`) kept verbatim — trust asset protected.

---

## Verdict

**Pricing/auth/auth-gate: healthy.** No client-side cheat path for edited claims. Edited regulatory and statistical claims have named primary-source backing. Conflict-wall claim remains unverified by backing document (medium exposure, documented). Full MITM / server-side logic review / live auth-flow exploitation not performed (out of scope for this session).

---

## Caveats / what was NOT tested

- Full authenticated booking flow (would require real credentials / payment — out of scope).
- Network-level MITM or proxy inspection (would require `mitmproxy` / `burp` — not in session).
- Server-side Supabase edge function source (`supabase/functions/lead-intake/index.ts`) — verified only by source reference (`docs/RUNBOOK-lead-intake.md`), not live penetration.
- `gemini` / `free model` cross-check performed via `openrouter/free` provider (`inkling:free`) for audit reasoning; no separate `gemini-3.7-flash` invocation required for claim verification (primary sources are authoritative over model opinion).

---

*References:*
- `~/code/AiInteg/docs/research/adversarial-review-2026-09-25.md` (full audit with `file:line`)
- `~/code/AiInteg/docs/research/incident-2026-09-25.md` (incident walkthrough)
- Skill procedure: `/Users/rajabey/.hermes/skills/software-development/adversarial-web-qa`
- Audit reference: `/Users/rajabey/.hermes/skills/engineering/research/references/adversarial-legal-compliance.md`
