# Eventalogy International — Dubai AI Agents Championship 2027
## Completed AI Agent Business Canvas (12 Sections) & Agent Card (13 Prompts)

> **Event:** Create AI Agents Championship (Dubai Chamber of Digital Economy)  
> **Submission Deadline:** **4 January 2027, 11:59 PM GST (Dubai)**  
> **Recommended Track:** **Best Business AI Agent** *(check **Best Youth AI Agent** if lead applicant is under 21)*  
> **Source Accuracy Note:** Every technical component, catalog count, and safeguard below is drawn directly from the live Eventalogy codebase and verified `/api/public/catalog` response (`32,292` venues, `9,257` vendors, `238` locations as of Dec 2026). Revenue / active user counts are **not fabricated**.

---

## PART A — AI Agent Business Canvas (12 Sections × 4 Questions)

### 1. Problem *(→ Slides 1–2)*
- **What specific problem does your agent solve?** Coordinating weddings, corporate MICE, concerts, and private celebrations requires juggling venues, catering, AV/lighting, decor, budgets, spatial layout, safety checks, availability, RFQs, and escrow payouts across disconnected apps and chats.
- **Who experiences it, and how often?** Hosts/families (once or twice a year for high-stakes milestones), corporate event managers and professional planners (weekly/monthly), and small-to-mid-sized event venues/vendors (daily quotation chaos).
- **What does this problem cost in time or money?** Event planning commonly consumes dozens of hours across 10–15 fragmented vendor chats, repeated re-quoting when guest counts or dates change, costly stage/seating layout mismatches discovered on-site, and payment risk from unverified cash advances.
- **What evidence confirms the problem exists?** Verified catalog fragmentation across **32,292 venues** and **9,257 vendors** in **212 cities (238 active locations)** in our live catalog alone, plus hands-on operational discovery with Indian event production teams and the global/UAE MICE & destination-wedding corridor.

### 2. Market Opportunity *(→ Slide 3)*
- **How large is the addressable market?** Global events, corporate MICE, and weddings form a multi-hundred-billion-dollar fragmented services economy across India, the GCC/UAE, and globally — with Dubai positioned as a premier global hub for international exhibitions, corporate summits, and luxury destination weddings (aligned with DCDE's digital startup growth).
- **What evidence shows demand?** Rising volume of cross-border destination weddings (India–UAE corridor), corporate conferences, live concerts, and brand activations demanding faster, transparent, auditable procurement.
- **TAM / SAM / SOM estimates *(structured framework — plug exact cited analyst figure before submitting)*:**
  - **TAM:** Global events, weddings, and corporate MICE industry software & procurement spend.
  - **SAM:** India + UAE/GCC digital event-planning, venue/vendor SaaS, and production procurement workflows.
  - **SOM (24-month target):** Mid-to-large weddings, concerts, and corporate events across Tier-1/2 Indian cities (starting Raipur, Mumbai, Delhi NCR, Bengaluru, Jaipur) and Dubai/UAE destination-event partners.
- **Which market segment will you target first?** High-complexity **corporate events, concerts/live production, and destination weddings** (India first, expanding directly into **Dubai/UAE** destination weddings & MICE planners where multi-vendor coordination and cross-border trust are highest).

### 3. Solution *(→ Slides 1–2)*
- **What task does the agent complete end-to-end?** Takes a natural-language event brief → extracts structured constraints → fans out in parallel to find city- & capacity-matched venues, vendors, and services → verifies availability → builds an itemized budget → generates a 3D spatial layout & BOM → runs safety/engineering review → **pauses at a real human approval gate** → dispatches structured RFQs → tracks bookings & milestone escrow payouts.
- **Why use an agent instead of an app or chatbot?** A static app makes users filter 40,000+ listings manually; a chatbot just returns prose. An **agentic LangGraph system** reasons across dependencies, calls tools in parallel, **automatically invalidates stale downstream stages** when requirements change (e.g., changing guest count re-runs search → budget → approval), enforces safety holds, and suspends execution for explicit human sign-off.
- **What triggers it and what result does it deliver?** Triggered by a user message in the Eventalogy AI Workspace / Stud chat, WhatsApp/Instagram omnichannel bridge, or external MCP client call (`/mcp`). Delivers a complete, auditable event plan, venue/vendor shortlist, budget breakdown, 3D stage/seating draft, and RFQ/booking execution package.
- **What is already working in your prototype?**
  - Live website (`https://eventalogy.com`) + **3D Web Studio** (`https://eventalogy.com/studio/index.html`)
  - **15-node LangGraph multi-agent runtime** with `FirestoreCheckpointer` persistence
  - **32,292 venues / 9,257 vendors / 212 cities (238 active locations)** live in Firestore `user-data`
  - Dedicated **Eventalogy Partner Portal** (separate auth, Enquiries, Bookings, RFQ Inbox, Availability, Gear, Settlements)
  - Real `interrupt()` human approval gate + curator consistency screening
  - Production **MCP Server** (`/mcp`) with scoped `evt_mcp_...` API keys
  - **20/20 passing backend Jest suites (`262/262` tests)**

### 4. Current Solutions *(→ Slides 2, 8)*
- **How do users solve this problem today?** WhatsApp groups, spreadsheets, generic listing directories (WedMeGood, VenueLook, Eventective), manual phone negotiations, and disconnected CAD/floorplan tools.
- **What tools, processes or workarounds exist?** Spreadsheets for budgets, WhatsApp PDFs for quotes, AutoCAD/SketchUp for layouts, bank transfers/UPI for advances.
- **Where do these alternatives fall short?** Listing sites stop at discovery (no multi-agent orchestration, no 3D engineering, no dependency invalidation, no escrow milestones). Generic chatbots hallucinate unavailable venues or unpriced quotes and cannot execute real bookings/RFQs.
- **What would make users switch?** One workspace combining verified real-inventory planning + 3D preview before booking + itemized RFQ comparison + milestone escrow safety.

### 5. Target Audience *(→ Slide 3)*
- **Who benefits directly?** Event hosts/couples, corporate marketing/admin teams, event production houses, venues, and verified technical vendors (audio, lighting, staging, catering, decor, photography).
- **Who uses it, and who pays for it?** Both hosts/event teams (planning workspace & booking checkout) and venues/vendors (lead flow, RFQ bidding, Partner SaaS & settlement layer).
- **Which industries or communities?** Weddings & social celebrations, corporate MICE/conferences, concerts & festivals, hospitality venues, AV/stage production houses, and university fests.
- **How will you reach first users?** Direct onboarding of regional production crews & venues (starting India + Dubai/UAE destination planners), free 3D Studio lead magnet, WhatsApp `"Book us on Eventalogy"` share cards, and MCP connector distribution.

### 6. Ideal Customer Persona *(→ Slide 3)*
- **Persona A (Demand):** Corporate Event Manager or Luxury Wedding Host planning a 200–1,000+ guest multi-vendor event under strict budget/date constraints who cannot afford vendor no-shows or hidden charges.
- **Persona B (Supply):** Venue Manager or AV/Production House Owner juggling 10–30 quote requests weekly across WhatsApp, chasing confirmations, managing crew availability, and waiting on delayed payouts.
- **Frequency:** Weekly for agencies/corporate teams & partners; high-intensity 1–6 month cycles for hosts/couples.
- **Proof:** Live verified inventory ingested across 212 cities (238 active locations), direct QA testing with real Partner & Web Studio workflows, and production site/SEO deployment. *(Add quote from 2–3 real beta users/venues interviewed before submitting!)*

### 7. Key Differentiators *(→ Slide 8)*
- **15-node LangGraph multi-agent architecture** with parallel `Send[]` fan-out & deterministic stage invalidation when requirements change.
- **Real engineering & safety layer** (deterministic stage/rigging/egress/acoustic checks + curator oversight hold gate + genuine `interrupt()` human approval).
- **Integrated 2D/3D Event Studio** tied directly to BOM/RFQ dispatch and vendor gear catalogs.
- **Two-sided ecosystem + Escrow**: Dedicated separated **Eventalogy Partner** app + milestone-based Razorpay settlement ledger.
- **Open MCP Server (`/mcp`)**: External AI assistants connect via scoped `evt_mcp_...` keys.

### 8. Competitors *(→ Slide 8)*
- **Listing Directories** (e.g., WedMeGood, VenueLook, Cvent supplier directories): Strong SEO/catalog, **no** autonomous multi-agent execution, **no** 3D engineering, **no** dependency re-planning.
- **Generic AI Chatbots** (ChatGPT / Gemini raw chat): Good prose ideation, **no** verified live venue/vendor inventory, **no** real RFQ dispatch, **no** availability checks, **no** escrow/approval state.
- **Enterprise Event Ops** (e.g., Cvent, Bizzabo): Strong registration/ticketing, built for western enterprise registration — **weak** on Indian/MENA physical production procurement, 3D stage/vendor BOM, and escrow payouts.
- **Sustainable edge:** Proprietary structured venue/vendor/equipment catalog + deterministic engineering & safety solvers + closed-loop two-sided booking data.

### 9. Go-to-Market Plan *(→ Slides 10–11)*
- **First customers:** Regional production crews, banquet venues, and corporate/college event organizers in India (Chhattisgarh/MP/Maharashtra/NCR) + pilot destination-wedding planners serving **India ↔ Dubai/UAE**.
- **Channels & partnerships:** Free 3D Event Studio acquisition, `"Verified Eventalogy Partner"` trust badges & WhatsApp share cards, venue partnerships, SEO directory (`/browse`, `/cost-estimator`), and MCP ecosystem integrations.
- **6–12 month launch plan:**
  - *Months 1–3:* Harden Cloud Run backend latency, close live pilot events (India), onboard verified venues/AV partners, submit Google Search Console/Safe Browsing clean-up.
  - *Months 4–6:* Activate live Razorpay escrow milestones, scale Partner Android APK rollout, launch **Dubai/UAE pilot cohort** (destination weddings & MICE).
  - *Months 7–12:* Expand multilingual intake (English/Hindi/Arabic), add enterprise multi-seat workspaces, roll out automated RFQ reverse auctions.
- **Key metrics:** Plan-to-RFQ conversion rate, quote response time, booking completion rate, milestone settlement reliability, agent task latency & success rate.

### 10. Commercial Model *(→ Slide 9)*
- **Who pays, for what unit, at what price *(planned/pilot pricing — clearly label as model)*:**
  - **Booking / Escrow Platform Fee:** Small % commission on confirmed vendor/venue bookings processed via milestone escrow.
  - **Pro Studio / Enterprise SaaS:** Monthly subscription for event agencies, corporate teams, and production houses (unlimited 3D layouts, CAD/BOM exports, MCP connectors, team approvals).
  - **Partner Growth Tier:** Optional featured placement & high-volume RFQ tools for verified venues and vendors.
- **Estimated Cost Per Completed Task *(transparent engineering estimate — OpenRouter `gpt-4o-mini` primary + Gemini fallback)*:**
  - **Avg. full event-plan run** *(intake + orchestrator + 3 parallel specialists + budget + approval summary, incl. ~1.2× retry buffer)*:
    - Input/output tokens (~25K–45K input, ~4K–8K output on `gpt-4o-mini` @ ~$0.15/1M in, $0.60/1M out): **~$0.006 – $0.012 USD (~₹0.50 – ₹1.00)** per run.
    - Escalated complex/planning fallback (Gemini Pro / higher-tier model when needed): **~$0.03 – $0.12 USD (~₹2.50 – ₹10)** per run.
    - Cloud Run + Firestore reads/writes amortized per task: **~$0.005 – $0.02 USD**.
    - **Total blended cost per completed planning task:** **~$0.015 – $0.15 USD**, yielding very strong gross margin against both SaaS subscriptions and booking commissions.
- **Scale economics:** Cached lookup metadata, deterministic code solvers for physics/budget math (zero wasted LLM tokens!), and role-based model routing (`fast` / `budget` / `planning` / `engineering`) keep COGS tiny as volume grows.
- **Funding/sustainability:** Bootstrapped MVP + competition grant capital deployed directly into UAE/India go-to-market, latency engineering, and escrow compliance.

### 11. Operational & Agent Model *(→ Slides 4–6)*
- **Models, tools & data:** OpenRouter (`openai/gpt-4o-mini` default, role-configurable per agent) with automatic **Gemini fallback** (`gemini-1.5-flash` / `gemini-1.5-pro`) on `429`/`5xx`; LangGraph `StateGraph` + `FirestoreCheckpointer`; Firebase Auth & named Firestore DB (`user-data`); Python 3 + OpenCV blueprint extractor inside Docker; Razorpay & RazorpayX webhooks; MCP Server (`/mcp`).
- **Workflow & approval points:** Hub-and-spoke orchestrator (`START → orchestrator_agent → Send[] parallel search → availability → budget → engineering/technical review → approval_agent interrupt() → booking_agent → communication_agent → END`).
- **Data protection & access control:** Strict Firebase Auth (zero anonymous access), custom role claims (`client`, `vendor`, `admin`), completely separated **User** vs. **Partner** app routing (`/partner-required`), strict **IDOR ownership checks** on RFQ/Availability/Settlement routes, scoped `evt_mcp_...` header-only API keys, fail-closed webhook signatures & `/api/metrics`, `HSTS`/`CSP-Report-Only`/rate limits/body limits.
- **Tests, failures & retests:**
  - **20/20 backend Jest suites (`262/262` tests)** passing (covering RFQ dispatch, availability, settlements, Razorpay escrow, cancellations/refunds, auth rejection, seed guard, security rules & vulnerability regressions).
  - Real QA bugs found, fixed, and merged (`PR #6`–`#13`): `completion_25` milestone status bug, Partner unauthenticated signup `categories` blocker, 3 RFQ GET IDOR holes, city/capacity matching & zero-budget fallback bugs, Stud duplicate bubbles & step regression, mojibake & layout fixes.

### 12. Key Partners & Scale *(→ Slide 11)*
- **Essential partners:** Google Cloud / Firebase (`user-data`, Cloud Run, Auth), OpenRouter & Google Gemini (multi-provider LLM redundancy), Razorpay / RazorpayX (escrow payments & payouts), Vercel (website & Studio hosting), Meta WhatsApp / Instagram APIs, regional venues & AV production houses.
- **Dependencies & risks:** LLM latency/rate limits (mitigated via fallback + async job worker), payment/escrow regulatory compliance across India & UAE (requires licensed local PSP partner in UAE), cold starts on Cloud Run, duplicate/incomplete catalog entries.
- **Handling scale:** Horizontal Cloud Run autoscaling, `FirestoreCheckpointer` durable workflow state, parallel LangGraph fan-out, rate limiting (`300`/15m general, `30`/15m auth), 2-min in-memory catalog metadata caching.
- **Next milestones:** Deploy PR #9/#13 on Cloud Run → shave live planner latency → live pilot bookings with test-to-live escrow → **Dubai/UAE pilot launch** → Arabic/Hindi localization.

---

## PART B — Official Agent Card (13 Prompts)

1. **Defined Task:** End-to-end event planning, live venue/vendor sourcing, availability checking, budgeting, 3D layout drafting, safety/consistency screening, human-approved RFQ dispatch, and booking/escrow tracking.
2. **Trigger:** User submits an event brief/change request in the Eventalogy AI Workspace / Stud chat, connects via WhatsApp/Instagram webhook, or invokes a tool through the Eventalogy MCP Server (`/mcp`).
3. **Workflow (Step-by-Step):**
   1. `orchestrator_agent` parses intent & detects changed requirements (invalidating stale downstream stages).
   2. `event_intake_agent` captures structured constraints (city, date, guest count, budget, event type).
   3. `event_planning_agent` structures schedule, scope, and required service categories.
   4. Parallel `Send[]` fan-out runs `venue_agent`, `vendor_agent`, and `service_agent` against live Firestore inventory.
   5. `availability_agent` checks vendor operating days, hours, buffers, blackout dates & capacity.
   6. `budget_agent` computes itemized category budgets deterministically (no zero-rate placeholders).
   7. `space_planner_agent` / `engineering_verification_agent` / `technical_review_agent` validate layout, power, rigging, wind/ballast & egress rules.
   8. `logistics_agent` builds run-of-show & load-in plan.
   9. `approval_agent` runs `EventCuratorOversightService` consistency checks and executes a **true LangGraph `interrupt()`** to wait for human approval.
   10. Upon `POST /api/agent/approve`, `booking_agent` / RFQ dispatcher executes approved packages and `communication_agent` returns the final structured summary.
4. **Tools & Integrations:** OpenRouter (`gpt-4o-mini` default, role-configurable), Google Gemini fallback, LangGraph + `FirestoreCheckpointer`, Firebase Admin/Auth/Firestore (`user-data`), Razorpay / RazorpayX, Python 3 + OpenCV blueprint extractor, MCP SDK (Streamable HTTP & SSE), WhatsApp / Instagram webhooks, optional Resend email.
5. **Data Sources:** Named Firestore DB `user-data` (**32,292 venues**, **9,257 vendors**, **212 cities (238 active locations)**, packages, categories, equipment specs/kits, availability configs, bookings, enquiries, settlements, audit logs) + user-uploaded venue blueprints/spec sheets.
6. **Shape (Multi-Agent Roles):** **15 LangGraph nodes** in a hub-and-spoke + parallel fan-out graph (`orchestrator_agent` + 14 specialist nodes listed in #3).
7. **Human Approval Points:**
   - **Plan approval gate (`approval_agent` `interrupt()`):** No booking or commitment proceeds without explicit human resume (`POST /api/agent/approve`).
   - **Curator safety hold:** Automatically blocks approval and routes to `technical_review_agent` if safety/engineering conflicts exist.
   - **RFQ quotation acceptance & decline:** Explicit human workflow owner confirmation required.
   - **Settlement payout approval & refund execution:** Explicit admin approval required before disbursement or refund.
   - **Vendor gear & profile verification:** Draft submissions stay inactive until admin approves.
8. **When Unsure or It Fails:**
   - Retryable LLM `429`/`5xx` errors automatically fall back from OpenRouter to Gemini via `wrapWithGeminiFallback`.
   - Invalid/unparseable change requests fail gracefully asking the user to clarify rather than corrupting state.
   - Unapproved/conflicting plans are blocked by `EventCuratorOversightService` and routed back for technical review.
   - Webhook failures fail closed (invalid signatures rejected with `400`).
9. **Data Handling:** Strict Firebase Auth (anonymous access rejected), role-based custom claims (`client`, `vendor`, `admin`), separate User & Partner app routing, IDOR ownership checks on RFQ/Availability/Settlement APIs, scoped header-only MCP keys (`evt_mcp_...`), `HSTS`, rate limiting, `1MB` default body limit, immutable `audit_logs`, and first-party analytics consent banner.
10. **Cost Per Task (Estimate):**
    - Primary LLM (`gpt-4o-mini` via OpenRouter, ~25K–45K in / 4K–8K out incl. retries): **~$0.006 – $0.012**
    - Fallback / complex planning LLM (Gemini Pro when triggered): **~$0.03 – $0.12**
    - Cloud Run + Firestore reads/writes amortized: **~$0.005 – $0.02**
    - **Blended total per completed plan:** **~$0.015 – $0.15 USD**
11. **Built vs. Planned:**
    - **Built:** 15-node LangGraph runtime, `FirestoreCheckpointer`, `interrupt()` approval gate, live catalog (`32,292` venues / `9,257` vendors / `238` locations), `eventalogy.com` website, 3D Web Studio, separated Partner Portal (Dashboard, Quotes, Bookings, Payments, RFQ Inbox, Availability, Gear, Profile), MCP Server (`/mcp`), security hardening & IDOR fixes, `20/20` passing Jest suites (`262/262` tests), complete Brand Kit (`eventalogy-brand-kit.vercel.app`).
    - **Planned:** Live Cloud Run redeploy of latest `main` (`PR #9` & `PR #13`), sub-30s end-to-end streaming latency optimization, live UAE/Dubai venue & vendor onboarding + local PSP integration, Arabic & Hindi UI localization, live production RazorpayX payout activation, physical Android Play Store launch.
12. **Limitations *(honest disclosure for judges)*:**
    - Live production planner runs currently experience latency spikes (`80–120s` full run; follow-up chat timeouts observed during QA) while backend streaming/deployment optimization is underway.
    - Payment checkout and RazorpayX payouts run in **test/escrow-boundary mode** during competition judging (no real-money settlement executed by judges).
    - Some Firestore categories contain duplicates (`Caterers`/`Catering`, `Transportation`/`Travel & Transport`) scheduled for taxonomy cleanup.
    - Partner app currently runs as a separate Android APK / local web build (`eventalogy.com` hosts Website + 3D Studio publicly).
13. **Links:**
    - Live Website: `https://eventalogy.com`
    - 3D Event Studio: `https://eventalogy.com/studio/index.html`
    - Brand Kit & Visuals: `https://eventalogy-brand-kit.vercel.app`
    - Main Repo (private/shared as appropriate): `https://github.com/DeepannkarGupta0/Eventalogy`
    - Demo Video (2 min): *[Add unlisted YouTube/Vimeo/Canva URL — embed on Slide 4]*
    - Pitch Video (6 min): *[Add unlisted YouTube/Vimeo/Canva URL]*
    - Judge Test Credentials: *[Provide dedicated Client + Verified Partner test logins active through 6 May 2027]*
