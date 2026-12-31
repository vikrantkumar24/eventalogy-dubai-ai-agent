# Eventalogy — Create AI Agents Championship (Dubai 2027)

Standalone competition landing page & interactive multi-agent sandbox for the **Dubai Chamber of Digital Economy — Create AI Agents Championship 2027**.

Styled to match **`eventalogy.com`** (warm ivory `#FAF8F5`, crisp white cards, antique gold `#996515`–`#D4AF37`, high-contrast ink `#141518` Studio panels, `Outfit` + `Sora`) and written for instant judge comprehension.

## Live Links
- **Competition Landing Page & Sandbox:** https://eventalogy-dubai-ai-agent.vercel.app
- **14-Slide Canva Pitch Deck:** https://www.canva.com/d/-WdyLWksrLpDjVK *(embed 2-min demo on Slide 4 before submitting)*
- **Production Website:** https://eventalogy.com
- **3D Event Studio:** https://eventalogy.com/studio/3d
- **Web Planning Studio:** https://eventalogy.com/studio/index.html
- **Official Brand Kit:** https://eventalogy-brand-kit.vercel.app

## What Judges Can Test (`#demo`)
- Zero-login sandbox with 4 presets (Dubai AI Summit, Raipur Gala, Jaipur Wedding, Mumbai Concert) or any custom brief.
- Currency switcher (`AED` / `INR` / `USD`).
- **Judge View (Simple):** plain-English summary, matched venue, interactive SVG budget donut, 25/50/25 milestones, planning-aid safety check, mid-run re-plan (**guests, city, or target budget**), safety hold simulation, and human approval gate with JSON export.
- **Technical Trace (15 Nodes):** full step-by-step **15-node LangGraph** workflow (`orchestrator_agent`, parallel `Send[]` specialists, `approval_agent` `interrupt()`, pending `booking_agent` / `communication_agent`), timings, and estimated LLM cost.

## Honest Disclosure (Per DCDE Rules)
- Live Firestore holds **32,292 active venues / 9,257 active production partners / 212 cities (238 active locations)**; this standalone sandbox uses curated sample data so judges never hit login walls.
- Listing details are shared by venues and partners; confirm availability, pricing, documents, and terms directly before paying any advance.
- Layout/power checks are a **planning aid only - not a replacement for licensed engineers**.
- Payments & 25/50/25 escrow milestones operate in **test mode** for judging (labelled in #demo, Escrow Curve, Built vs. Planned and FAQ).
- **Zero fake traction:** pilot/model pricing only — $0 revenue collected to date, 0 active paying users, and no customer testimonials claimed.
- Known limitations are listed publicly in Built vs. Planned (live QA latency ~80–120s, duplicate categories queued, UAE PSP/localization planned post-pilot).
- Backend automated tests in the main codebase: **20/20 Jest suites (`262/262` tests) passing**.

## Optional Live LLM Environment Variables (Vercel)
- `OPENROUTER_API_KEY` *(optional — default model: `openai/gpt-4o-mini`)*
- `GEMINI_API_KEY` *(optional — fallback model: `process.env.GEMINI_MODEL || 'gemini-3.6-flash'`)*

Without keys, `/api/plan` transparently returns `mode: "sandbox_deterministic"` labelled **Demo Sandbox (Sample Data)**.
