# Eventalogy International — 14-Slide Pitch Deck Blueprint
## Aligned to Dubai AI Agents Championship 2027 Official Rubric

> **Specs:** 14 slides (within official **12–15 slide** recommendation) · **16:9** · **English**  
> **Mandatory Rule:** **Embed your 2-minute Demo Video directly on Slide 4!**  
> **Brand Palette:** Obsidian `#070709`, Warm Ivory `#FAF8F5`, Gold `#D4AF37` / `#FFD700` · Fonts: `Sora` (headings), `Outfit` (body) · Logos from `https://eventalogy-brand-kit.vercel.app`

---

### **Slide 1 — Cover**
- **Title:** **EVENTALOGY** — *The Multi-Agent Operating System for Events*
- **Subtitle:** Plan venues, engineer 3D layouts, dispatch verified RFQs & protect payments with human-in-the-loop AI agents.
- **Meta:** Track: **Best Business AI Agent** *(or Youth if lead <21)* · **Create AI Agents Championship — Dubai 2027** · `eventalogy.com`
- **Visual:** Official Eventalogy Gold Logo on `#070709` obsidian + subtle editorial grid.

### **Slide 2 — The Problem** *(20% Real Value & Problem Validation)*
- **Headline:** *Planning one real event still breaks across 15 chats and zero guarantees.*
- **4 Pain Points:**
  1. **Fragmented Sourcing** — Hours spent chasing venues, AV, catering & decor across WhatsApp and spreadsheets.
  2. **Layout Blindness** — Stage, seating, power & safety mistakes discovered *on-site*, costing time and money.
  3. **Re-planning Cascade** — Change guest count or date once, and every quote & budget goes stale.
  4. **Trust & Payment Risk** — Unverified advances, hidden charges, and zero milestone accountability.
- **Visual:** Side-by-side from your Brand Kit: **`02-old-way-vs-eventalogy.png`**!

### **Slide 3 — Market Opportunity & Target Customers** *(20% Real Value + 20% Business Viability)*
- **Headline:** *Built for India's booming event economy — engineered for Dubai & global MICE.*
- **Why Now / India ↔ Dubai Corridor:** High-value weddings, corporate conferences, exhibitions & concerts share the exact same multi-vendor procurement pain — Dubai is a premier global hub for international MICE and destination events.
- **Who We Serve:**
  - **Demand:** Corporate event teams, agencies, concert producers & luxury hosts/families.
  - **Supply:** Venues, AV/lighting/LED crews, caterers, decorators & production houses.
- **Live Inventory Proof (Dec 2026):** **`32,292` venues · `9,257` vendors · `238` locations** indexed in live Firestore `user-data`.
- *(Add exact cited TAM/SAM/SOM dollar figures before submitting!)*

### **Slide 4 — LIVE 2-MINUTE DEMO VIDEO** *(MANDATORY EMBED!)*
- **Headline:** *Watch the Agent Work: Brief → 3D Layout → Approval → RFQ*
- **EMBED HERE:** Your **≤ 2:00 (120s)** MP4 / YouTube / Vimeo / Canva video showing:
  - Trigger (event brief) → Multi-agent planning → Live catalog match → 3D Studio preview → Human approval gate (`interrupt()`) → Partner Portal / RFQ output!
- **Caption under video:** *"Prototype Mode: Live LangGraph + Firestore catalog. Payments shown in test/escrow-boundary mode."*

### **Slide 5 — Why an AI Agent (Not Just a Chatbot or Directory)** *(15% Innovation & Defensibility)*
- **Headline:** *Chatbots talk. Eventalogy coordinates, validates, and waits for your sign-off.*
- **3-Column Comparison:**
  - **Listing Directory:** Static filters, stops at contact info.
  - **Generic AI Chatbot:** Plausible text, hallucinates inventory, cannot execute or track state.
  - **Eventalogy Multi-Agent System:** Searches **40,000+ real listings**, runs deterministic budget/engineering math, invalidates stale stages on change, pauses for human approval, and dispatches structured RFQs.

### **Slide 6 — Technical Architecture: 15-Node LangGraph System** *(20% Technical Execution)*
- **Headline:** *Hub-and-spoke orchestration with durable state and parallel fan-out.*
- **Clean Architecture Diagram (3 Layers):**
  - **Channels:** Web App (`eventalogy.com`) · 3D Studio · Partner App · WhatsApp/Instagram · **MCP Server (`/mcp`)**
  - **Agent Brain (`LangGraph` + `FirestoreCheckpointer`):**
    - `orchestrator_agent` *(routes + invalidates stale stages)*
    - **Parallel `Send[]`:** `venue_agent` + `vendor_agent` + `service_agent`
    - Specialists: `event_intake`, `event_planning`, `availability`, `budget`, `space_planner`, `engineering_verification`, `technical_review`, `logistics`, `booking`, `communication`
    - **Gate:** `approval_agent` *(true LangGraph `interrupt()`)*
  - **Data & Models:** OpenRouter (`gpt-4o-mini`) → automatic **Gemini fallback** on `429`/`5xx` · Named Firestore `user-data` · Python/OpenCV blueprint extractor · Razorpay escrow layer.

### **Slide 7 — Trust, Safety & Human Oversight** *(15% Trust, Safety & Human Oversight)*
- **Headline:** *AI proposes. Deterministic rules verify. Humans approve.*
- **5 Hard Safeguards (Verified in Code):**
  1. **True `interrupt()` Approval Gate** — Graph genuinely suspends & persists in Firestore until explicit human `POST /api/agent/approve`.
  2. **Curator Safety Hold** — `EventCuratorOversightService` blocks approval automatically if technical/safety conflicts exist.
  3. **Strict Auth & IDOR Protection** — Zero anonymous access, role claims (`client`/`vendor`/`admin`), separated Partner app, ownership checks on RFQ/Availability/Settlement routes.
  4. **Fail-Closed Webhooks & Secrets** — Forged signatures rejected (`400`); scoped header-only MCP keys (`evt_mcp_...`).
  5. **Audit Logs & Consent** — Immutable `audit_logs` + first-party analytics consent banner.
- **Visual:** Pair with **`01-eventalogy-promise-trust-card.png`**!

### **Slide 8 — Testing, Reliability & Honest Disclosure** *(20% Technical Execution)*
- **Headline:** *Tested rigorously — transparent about what's live vs. next.*
- **Verified Proof:**
  - **`20 / 20` backend Jest test suites (`262 / 262` tests) passing** — RFQ dispatch, availability, settlements, Razorpay escrow, cancellations/refunds, auth rejection, seed guard & security regressions.
  - **Full QA cycle completed (`PR #6–#13` merged):** Fixed `completion_25` payment milestone bug, 3 RFQ IDOR holes, unauthenticated Partner signup blocker, matching/budget accuracy & mobile UX.
- **Known Limitations (Disclosed Honestly):**
  - Optimizing live planner latency (`80–120s` full runs during QA).
  - Escrow payouts & Razorpay run in **test mode** for judge safety.
  - Live catalog taxonomy dedupe queued for next sprint.

### **Slide 9 — Competitive Landscape & Defensibility** *(15% Innovation & Defensibility)*
- **Headline:** *Only platform combining live inventory, 3D engineering, multi-agent ops & escrow.*
- **2×2 Matrix / Feature Table:**
  | Capability | Directories | Generic AI | Legacy Enterprise | **Eventalogy** |
  |---|---|---|---|---|
  | Live venue/vendor inventory | ✅ | ❌ | Partial | **✅ (41.5K+ indexed)** |
  | Multi-agent dependency re-planning | ❌ | ❌ | ❌ | **✅ (LangGraph)** |
  | 3D layout + engineering checks | ❌ | ❌ | ❌ | **✅ (Web Studio)** |
  | Human `interrupt()` approval + Escrow | ❌ | ❌ | Partial | **✅** |
  | Open MCP Server (`/mcp`) | ❌ | ❌ | ❌ | **✅** |

### **Slide 10 — Business Model & Unit Economics** *(20% Business Viability & Scalability)*
- **Headline:** *Low AI COGS + three clear revenue engines.*
- **Revenue Streams (Pilot / Target Model — no revenue claimed today):**
  1. **Escrow / Booking Commission** — small % per confirmed booking processed via milestone escrow.
  2. **Pro Studio & Enterprise SaaS** — monthly subscription for agencies, corporates & production houses.
  3. **Partner Growth Tier** — featured placement & high-volume RFQ tools for verified vendors/venues.
- **Cost Per Completed Planning Task *(transparent engineering estimate)*:**
  - Primary LLM (`gpt-4o-mini` via OpenRouter, ~25–45K in / 4–8K out incl. retries): **`$0.006 – $0.012`**
  - Complex fallback (Gemini Pro when triggered): **`$0.03 – $0.12`**
  - Cloud Run + Firestore amortized: **`$0.005 – $0.02`**
  - **Blended Total:** **`~$0.015 – $0.15` per completed event plan** *(deterministic solvers eliminate wasted tokens!)*

### **Slide 11 — Two-Sided Product: Client + Partner Ecosystem** *(20% Business Viability)*
- **Headline:** *One platform connecting planners and the crews who deliver.*
- **Left:** Client Website + 3D Event Studio (`eventalogy.com` · `/studio`) + AI Workspace.
- **Right:** Dedicated **Eventalogy Partner Portal** (`Quotes`, `Bookings`, `RFQ Inbox`, `Availability`, `Gear`, `Settlements`).
- **Organic Loop:** Verified Partner Badges + `"Book us on Eventalogy"` WhatsApp cards + digital Save-the-Date invites turn every booking into free acquisition.

### **Slide 12 — Go-To-Market & UAE Expansion Plan** *(20% Business Viability & Scalability)*
- **Headline:** *Prove density in India. Expand straight into Dubai's destination & MICE hub.*
- **3-Phase Rollout (12 Months):**
  - **Months 1–3 (Harden & Pilot):** Cloud Run redeploy of merged fixes, sub-30s streaming latency, pilot weddings & corporate events in India, Partner APK rollout.
  - **Months 4–6 (Dubai / UAE Entry):** Onboard initial Dubai/UAE destination-wedding & MICE planners, localize for AED/VAT/local venue specs, integrate UAE-licensed payment partner.
  - **Months 7–12 (Scale):** Arabic + Hindi multilingual intake, enterprise team seats, automated RFQ reverse auctions & MCP partner ecosystem.

### **Slide 13 — Team & Execution Velocity** *(10% Pitch & Communication)*
- **Headline:** *Builders who ship production software — fast.*
- **Team Grid:** *(Insert actual names, roles, ages if entering Youth <21, headshots, GitHub/LinkedIn — up to 6 members!)*
- **Execution Proof:** Shipped end-to-end production website, 3D Web Studio, separated Partner Portal, 15-node LangGraph runtime, MCP server, security hardening, `262/262` passing Jest tests, and full Brand Kit (`PR #6`–`#14`).

### **Slide 14 — Closing & Judge Access** *(10% Pitch & Communication)*
- **Headline:** *Every detail, engineered — ready for Dubai.*
- **Call to Action:** Test our working MVP today (active through **6 May 2027**).
- **Live Links:**
  - Website: `https://eventalogy.com`
  - 3D Studio: `https://eventalogy.com/studio/index.html`
  - Brand Kit: `https://eventalogy-brand-kit.vercel.app`
  - Contact: `Eventalogy International Pvt Ltd` (`CIN: U56210CT2026PTC021046`) · *[Add team email & judge test-account note]*
