# Eventalogy — Create AI Agents Championship (Dubai 2027)

Standalone competition showcase landing page & interactive multi-agent demo for the **Dubai Chamber of Digital Economy — Create AI Agents Championship 2027**.

> **Note:** Stored independently on `vikrantkumar24`'s GitHub for competition evaluation so judges have instant, zero-friction access through **May 2027**.

## What Judges Can Test
- **Interactive Multi-Agent Workspace (`#demo`):** Submit any event brief (Dubai, Abu Dhabi, Raipur, Mumbai, Delhi NCR, Jaipur, Bengaluru) and watch the **15-node LangGraph workflow** execute step by step:
  - Parallel `Send[]` search across venues, vendors & services
  - Availability verification & deterministic budget breakdown (`INR` / `AED` / `USD`)
  - Spatial / safety & engineering checks (**toggle Safety Hold** to test `EventCuratorOversightService`!)
  - **Mid-run requirement change → deterministic stage invalidation**
  - **Real Human-in-the-Loop Approval Gate** (`Approve & Dispatch RFQ` → downloadable JSON/Markdown artifact)
- **Live LLM + Transparent Sandbox Mode:** Add `OPENROUTER_API_KEY` or `GEMINI_API_KEY` in Vercel Environment Variables to enable live LLM orchestration inside `/api/plan`. Without keys, `/api/plan` runs a clearly badged **Deterministic Sandbox** over curated sample inventory (honestly disclosed per competition rules).
- **Complete 13-Prompt Agent Card & 12-Section AI Agent Business Canvas** right on the page.
- **Official Pitch Deck:** [Canva 14-Slide Deck](https://www.canva.com/d/-WdyLWksrLpDjVK) (Slide 4 reserved for embedded 2-min Demo Video).
- **Brand Kit:** [eventalogy-brand-kit.vercel.app](https://eventalogy-brand-kit.vercel.app)
- **Production Website & 3D Studio:** [eventalogy.com](https://eventalogy.com) · [3D Studio](https://eventalogy.com/studio/index.html)

## Disclosure (Per Championship Rules)
- Production Eventalogy Firestore (`user-data`) contains **31,041 venues**, **9,257 vendors**, and **238 locations**; this standalone competition sandbox uses a curated sample subset for instant, zero-login judge testing.
- Razorpay payments & escrow settlements operate in **test/escrow-boundary mode** for judging.
- Backend automated test proof: **20/20 Jest suites (262/262 tests) passing** in main codebase.

## Optional Live LLM Environment Variables (Vercel)
- `OPENROUTER_API_KEY` (optional — default model: `openai/gpt-4o-mini`)
- `GEMINI_API_KEY` (optional — automatic fallback model: `gemini-1.5-flash`)
