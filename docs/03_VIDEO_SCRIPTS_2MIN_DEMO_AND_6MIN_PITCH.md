# Eventalogy International — Video Scripts (Official Guidelines)

> **Official Howspace Rules (Verified):**
> 1. **Demo Video:** **MAX 2:00 (120 sec)** — show working AI agent completing a **real task start-to-finish** (trigger → actions → workflow → outcome). Short cuts & sped-up waiting periods are allowed if clearly labelled. **MUST be embedded on Slide 4** of your Pitch Deck!
> 2. **Pitch Video:** **MAX 6:00 (360 sec)** = **~4:00 continuous Pitch Deck walkthrough** + **playback of the embedded 2:00 Demo Video**!
> 3. **Presenter visibility:** **YOUR FACE MUST APPEAR & REMAIN VISIBLE THROUGHOUT** the entire 6-minute Pitch Video (e.g., Loom / OBS circle or corner webcam overlay!).
> 4. **Format:** English · Clear audio · **1080p (16:9)** · **Unlisted YouTube, Vimeo, or Canva link** *(test in incognito so judges don't hit a permission wall!)*.

---

## PART 1 — 2-Minute Demo Video Script (Embed on Slide 4!)

**Exact Prompt to Use (fast, clean, verifiable):**
> *"Plan a 300-guest corporate annual gala in Raipur on 20 February 2027 with a ₹12 lakh budget. Need venue, catering, stage/AV lighting, and photography."*

| Time | On Screen | Voiceover (Natural, Crisp, ~140 wpm) |
|---|---|---|
| **0:00–0:15** | Open `eventalogy.com` AI Workspace; paste prompt and hit Send. | "Here is Eventalogy completing a real multi-vendor event brief end to end. I'm asking our agent to plan a 300-guest corporate gala in Raipur with a twelve-lakh rupee budget — venue, catering, stage, lighting, and photography." |
| **0:15–0:35** | Show agent thinking / workflow steps executing *(add small label: **"Waiting time sped up 4×"** if cutting wait time)*. | "This is not a static chatbot. Behind the scenes, our LangGraph orchestrator parses constraints, then fans out in parallel to three specialist agents — querying our live catalog of over 31,000 venues and 9,200 vendors in Firestore." |
| **0:35–0:55** | Show returned city- & capacity-matched venues, vendors & itemized budget breakdown. | "Every venue returned meets the city and 300-guest capacity floor. Next, our availability and deterministic budget agents calculate an itemized category split — zero placeholder zeros, zero invented listings." |
| **0:55–1:18** | Open **3D Event Studio** (`eventalogy.com/studio/index.html`) showing stage/seating layout & safety checks (briefly pan 3D). | "From the plan, we step straight into our 3D Event Studio to inspect stage scale, seating clearances, and equipment loads before committing a single rupee." |
| **1:18–1:40** | Show **Human Approval Gate** (`interrupt()` / Plan Approvals) + switch to **Eventalogy Partner Portal** (`Quotes`, `RFQ Inbox`, `Availability`, `Settlements`). | "Before any booking or RFQ goes out, our agent genuinely suspends via a LangGraph interrupt and waits for explicit human approval. On the supply side, verified vendors manage RFQs, availability, gear, and milestone settlements inside the dedicated Eventalogy Partner portal." |
| **1:40–2:00** | Show live terminal/screenshot of `20/20` passing Jest suites (`262/262` tests) + quick end card (`eventalogy.com`). | "All core workflows — RFQ dispatch, auth guards, escrow milestones, and security rules — are backed by 262 passing automated tests. Note: payments are in test mode for judging. One prompt, real inventory, human oversight — that's Eventalogy." |

> **Pro Recording Tip:** Record in **1080p**, make sure **`api.eventalogy.com` is freshly deployed** before recording, and if a live run takes 80s, cleanly cut or add a **visible `"Sped up 4× — live API response"`** badge so judges love the honesty!

---

## PART 2 — 4-Minute Pitch Deck Voiceover (Combine With Part 1 = 6:00 Max Pitch Video!)

**Total target:** **3:50 talking + 2:00 embedded Demo Video = `5:50` (10-second safety cushion under the 6:00 cap!)**  
*(Keep your webcam bubble/face visible the ENTIRE time — including during the 2-minute demo playback!)*

- **[0:00–0:20] Slide 1 (Cover):**  
  "Hello judges — I'm [Your Name] from Eventalogy International. Today, planning a single major event still breaks across fifteen WhatsApp chats, spreadsheets, and blind advances. We built **Eventalogy** — a multi-agent operating system that takes an event from brief to verified booking with real human oversight."

- **[0:20–0:45] Slide 2 (Problem):**  
  "Ask anyone who has organized a wedding, corporate summit, or concert: sourcing venues and crews is fragmented, stage and seating mistakes aren't caught until load-in, changing guest count breaks every quote, and hosts carry huge payment risk from unverified advances."

- **[0:45–1:10] Slide 3 (Market & India–Dubai Corridor):**  
  "This is a massive, highly fragmented market across India and the GCC. Dubai sits right at the center of international MICE, exhibitions, and destination weddings — our exact expansion corridor. Today, we already have **32,292 venues and 9,257 vendors across 212 cities (238 active locations)** indexed live in our database."

- **[1:10–3:10] Slide 4 (Play Embedded 2-Minute Demo Video):**  
  "Let me show you our working agent completing a real event brief right now." *(Play full 2:00 demo video cleanly while keeping your face visible in the corner!)*

- **[3:10–3:35] Slide 5 (Why an Agent) + Slide 6 (Architecture):**  
  "Why an agent instead of a chatbot or directory? Chatbots return guesses; directories stop at a phone number. Eventalogy runs **15 LangGraph nodes** with `FirestoreCheckpointer`, parallel `Send[]` search, deterministic stage invalidation when requirements change, OpenRouter with automatic Gemini fallback, and an open MCP Server so external AI assistants can plug straight in."

- **[3:35–4:00] Slide 7 (Trust, Safety & Oversight):**  
  "Trust isn't an afterthought. Our `approval_agent` executes a real LangGraph `interrupt()` — suspending execution until a human explicitly approves. Our curator oversight gate blocks approval if engineering safety conflicts appear. Every vendor and RFQ route enforces Firebase Auth, role claims, and IDOR ownership checks."

- **[4:00–4:25] Slide 8 (Reliability & Honest Disclosure) + Slide 9 (Moat):**  
  "We verified our core flows with **20 passing backend Jest suites — 262 tests** — and fixed real security and UX issues found in QA. We're also transparent: we're actively optimizing live end-to-end latency, and checkout runs in test mode for judging. No directory, chatbot, or legacy registration tool combines live inventory, 3D engineering, multi-agent re-planning, and escrow in one workspace."

- **[4:25–4:55] Slide 10 (Business Model & Unit Economics) + Slide 11 (Two-Sided Ecosystem):**  
  "Our revenue model pairs a small booking/escrow commission with Pro Studio SaaS and optional Partner growth tiers. Because deterministic code handles budget and engineering math — and `gpt-4o-mini` handles routine orchestration with Gemini fallback — one completed plan costs roughly **1.5 to 15 cents** including retries, giving us strong unit economics from day one."

- **[4:55–5:25] Slide 12 (Go-to-Market & UAE Plan) + Slide 13 (Team):**  
  "Over the next 12 months, we'll harden latency and close pilot events across India, then expand into **Dubai and the UAE** targeting destination weddings and corporate MICE with localized AED/VAT workflows and Arabic/Hindi intake. Our team ships fast — everything you just saw is live production code built by [Name/Team]."

- **[5:25–5:50] Slide 14 (Closing & Judge Access):**  
  "Judges can test Eventalogy live at **eventalogy.com** and our 3D Studio right through the finale in May 2027. Thank you for watching — we're excited to engineer the future of events from India to Dubai."
