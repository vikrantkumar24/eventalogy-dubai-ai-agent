// Eventalogy — Dubai AI Agents Championship 2027 Interactive Client
// Aligned with eventalogy.com design philosophy: simple, warm, honest, zero jargon walls.

const CURRENCY = {
  AED: { sym: 'AED ', rate: 0.044 },
  INR: { sym: '₹', rate: 1 },
  USD: { sym: '$', rate: 0.012 },
};

const DEFAULT_CITY_BUDGET_INR = {
  Dubai: 5000000,
  'Abu Dhabi': 4500000,
  Raipur: 1200000,
  Mumbai: 2800000,
  'Delhi NCR': 2400000,
  Jaipur: 3000000,
  Bengaluru: 2000000,
};

const PARTNER_LOGOS = [
  { name: 'NIT Raipur', src: 'assets/partners/nitrr.jpg' },
  { name: 'Startup India', src: 'assets/partners/startup-india.png' },
  { name: 'DST-NIDHI', src: 'assets/partners/dst-nidhi.jpg' },
  { name: 'Google', src: 'assets/partners/google.png' },
  { name: 'AIIMS', src: 'assets/partners/aiims.jpg' },
  { name: 'Odoo', src: 'assets/partners/odoo.png' },
  { name: 'CCPL', src: 'assets/partners/ccpl.png' },
  { name: 'CSCS', src: 'assets/partners/cscs.jpg' },
  { name: 'DST India', src: 'assets/partners/dst-india.jpg' },
  { name: 'Khelo India', src: 'assets/partners/khelo-india.png' },
  { name: 'Startup CG', src: 'assets/partners/startup-chhattisgarh.jpg' },
  { name: 'AI Impact Summit', src: 'assets/partners/ai-impact-summit.jpg' },
];

let currentCurrency = 'AED';
let currentView = 'layout2d'; // layout2d | simple | trace
let layoutMode = 'host'; // host | vendor
let layoutView = 'top'; // top | front | flow
let layoutFinalized = false;
let selectedZoneId = 'stage';
let layoutZones = [
  { id: 'stage', label: 'Main Stage & LED', x: 0, y: -3.5, w: 6.4, d: 2.3, h: 1.1, color: '#D4AF37', cap: 'Keynote & AV', kw: 48 },
  { id: 'seating', label: 'Guest Seating', x: 0, y: 0.3, w: 6.6, d: 3.8, h: 0.35, color: '#64748B', cap: '350 pax', kw: 0 },
  { id: 'vip', label: 'VIP Lounge', x: -5.7, y: 0.3, w: 3.1, d: 3.2, h: 0.6, color: '#7C3AED', cap: '40 seats', kw: 6 },
  { id: 'catering', label: 'Dining & Buffet', x: 5.7, y: 0.3, w: 3.4, d: 3.2, h: 0.65, color: '#059669', cap: 'Hospitality', kw: 18 },
  { id: 'av', label: 'FOH Sound', x: 1.2, y: 3.85, w: 3.5, d: 1.9, h: 0.85, color: '#2563EB', cap: 'Control desk', kw: 12 },
  { id: 'entry', label: 'Entry Gate', x: -4.4, y: 3.85, w: 3.5, d: 1.9, h: 1.4, color: '#D97706', cap: 'Check-in', kw: 4 },
];
let lastResponse = null;
let approvalState = 'pending'; // pending | approved
let activeRunToken = 0;

function buildShare3dUrl(p) {
  const base = window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'preview.html';
  const params = new URLSearchParams({
    title: `${p.parsed.city} ${p.parsed.eventType}`,
    city: p.parsed.city,
    guests: String(p.parsed.guests),
    venue: p.selectedVenue.name,
    status: layoutFinalized ? 'Finalized (Vendor Work Order Issued)' : 'Host Draft (Editable)',
    zones: JSON.stringify(layoutZones.map((z) => ({ id: z.id, label: z.label, x: z.x, y: z.y, w: z.w, d: z.d, h: z.h, color: z.color, cap: z.id === 'seating' ? `${p.parsed.guests} pax` : z.cap }))),
  });
  return `${base}?${params.toString()}`;
}

function build2dSvg(p) {
  const isVendor = layoutMode === 'vendor';
  const bgLine = isVendor ? 'rgba(148,163,184,0.16)' : 'rgba(24,24,27,0.06)';
  const txtCol = isVendor ? '#E2E8F0' : '#18181B';
  const subCol = isVendor ? '#93C5FD' : '#52525B';

  if (layoutView === 'front') {
    const stageZ = layoutZones.find((z) => z.id === 'stage') || layoutZones[0];
    const bars = layoutZones.map((z) => {
      const px = 310 + z.x * 32;
      const pw = z.w * 24;
      const ph = z.h * 90;
      const sel = z.id === selectedZoneId && !isVendor;
      return `<g data-zpick="${z.id}" style="cursor:${isVendor ? 'default' : 'pointer'};">
        <rect x="${px - pw / 2}" y="${250 - ph}" width="${pw}" height="${ph}" rx="6" fill="${isVendor ? 'rgba(56,189,248,0.14)' : z.color}" fill-opacity="${isVendor ? 1 : 0.82}" stroke="${sel ? '#141518' : isVendor ? '#38BDF8' : 'rgba(255,255,255,0.6)'}" stroke-width="${sel ? 3 : 1.5}" />
        <text x="${px}" y="${242 - ph}" text-anchor="middle" fill="${txtCol}" font-size="10.5" font-weight="700" font-family="Outfit, sans-serif">${escapeHtml(z.label.split(' ')[0])}${isVendor ? ` (${(z.h * 3).toFixed(1)}m)` : ''}</text>
      </g>`;
    }).join('');
    return `<svg class="canvas2d-svg" viewBox="0 0 620 300" aria-label="2D stage front elevation">
      <line x1="20" y1="250" x2="600" y2="250" stroke="${isVendor ? '#38BDF8' : '#18181B'}" stroke-width="2" />
      <text x="26" y="24" fill="${subCol}" font-size="11" font-weight="700" font-family="monospace">${isVendor ? 'VENDOR ELEVATION · STAGE CLEARANCE & RIGGING' : 'HOST VIEW · FRONT ELEVATION'}</text>
      ${isVendor ? `<line x1="30" y1="68" x2="590" y2="68" stroke="#F59E0B" stroke-dasharray="6 4" stroke-width="1.5"/><text x="590" y="60" text-anchor="end" fill="#FCD34D" font-size="10" font-family="monospace">TRUSS CLEARANCE 5.8m</text>` : ''}
      ${bars}
      <text x="310" y="278" text-anchor="middle" fill="${subCol}" font-size="10.5" font-family="monospace">${isVendor ? `WIDTH 24.0m · TOTAL LOAD ${p.engineering.totalPowerKw} kW · ${stageZ.w.toFixed(1)}m STAGE` : 'Drag/select zones in Top Plan to reposition'}</text>
    </svg>`;
  }

  // Top Plan & Guest Flow
  const gridLines = [];
  for (let gx = 40; gx <= 580; gx += 45) gridLines.push(`<line x1="${gx}" y1="28" x2="${gx}" y2="288" stroke="${bgLine}" />`);
  for (let gy = 28; gy <= 288; gy += 40) gridLines.push(`<line x1="40" y1="${gy}" x2="580" y2="${gy}" stroke="${bgLine}" />`);

  const rects = layoutZones.map((z) => {
    const cx = 310 + z.x * 32;
    const cy = 158 + z.y * 24;
    const rw = z.w * 28;
    const rh = z.d * 21;
    const sel = z.id === selectedZoneId && !isVendor;
    return `<g data-zpick="${z.id}" style="cursor:${isVendor ? 'default' : 'pointer'};">
      <rect x="${cx - rw / 2}" y="${cy - rh / 2}" width="${rw}" height="${rh}" rx="${isVendor ? 4 : 10}"
        fill="${isVendor ? 'rgba(56,189,248,0.12)' : z.color}" fill-opacity="${isVendor ? 1 : 0.86}"
        stroke="${sel ? '#141518' : isVendor ? '#38BDF8' : '#FFFFFF'}" stroke-width="${sel ? 3 : 1.5}" />
      <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="${isVendor ? '#F8FAFC' : '#FFFFFF'}" font-size="9.5" font-weight="700" font-family="Outfit, sans-serif">${escapeHtml(z.label)}</text>
      <text x="${cx}" y="${cy + 10}" text-anchor="middle" fill="${isVendor ? '#7DD3FC' : 'rgba(255,255,255,0.88)'}" font-size="8.5" font-family="monospace">${isVendor ? `${(z.w * 1.5).toFixed(1)}×${(z.d * 1.5).toFixed(1)}m · ${z.kw}kW` : (z.id === 'seating' ? `${p.parsed.guests} pax` : escapeHtml(z.cap))}</text>
    </g>`;
  }).join('');

  const flowArrows = layoutView === 'flow' ? `
    <defs><marker id="fArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#D4AF37"/></marker></defs>
    <path d="M176 262 Q210 210 290 175" fill="none" stroke="#D4AF37" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#fArr)" />
    <path d="M176 262 Q130 220 135 190" fill="none" stroke="#A78BFA" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#fArr)" />
    <path d="M350 170 Q425 168 455 168" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#fArr)" />
    <text x="565" y="46" text-anchor="end" fill="#6EE7B7" font-size="9.5" font-weight="700" font-family="monospace">EXIT A ↗ · EXIT B ↘</text>
  ` : '';

  return `<svg class="canvas2d-svg" viewBox="0 0 620 316" aria-label="2D editable event layout">
    ${gridLines.join('')}
    <rect x="40" y="28" width="540" height="260" rx="12" fill="none" stroke="${isVendor ? '#38BDF8' : '#C59B27'}" stroke-width="2" stroke-dasharray="${isVendor ? '8 4' : 'none'}" />
    <text x="48" y="20" fill="${subCol}" font-size="10.5" font-weight="700" font-family="monospace">${isVendor ? `VENDOR PRODUCTION DRAWING · ${p.selectedVenue.name.toUpperCase()} · ${p.engineering.exits} EXITS` : `HOST 2D CONCEPT (${layoutView === 'flow' ? 'GUEST FLOW' : 'TOP PLAN'}) · CLICK A ZONE TO EDIT`}</text>
    ${rects}
    ${flowArrows}
    ${isVendor ? `<text x="310" y="305" text-anchor="middle" fill="#7DD3FC" font-size="10" font-family="monospace">24.0m × 18.0m BOUNDARY · TOTAL LOAD ${p.engineering.totalPowerKw}/${p.engineering.venuePowerKw} kW · LOCKED FOR WORK ORDER</text>` : ''}
  </svg>`;
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (m) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]
  ));
}

function fmtMoney(inr) {
  const c = CURRENCY[currentCurrency];
  const val = Math.round((Number(inr) || 0) * c.rate);
  const locale = currentCurrency === 'INR' ? 'en-IN' : 'en-US';
  return `${c.sym}${val.toLocaleString(locale)}`;
}

function fmtShort(inr) {
  const val = (Number(inr) || 0) * CURRENCY[currentCurrency].rate;
  if (currentCurrency === 'INR') {
    if (val >= 1e7) return `₹${(val / 1e7).toFixed(1)} Cr`;
    return `₹${(val / 1e5).toFixed(1)}L`;
  }
  if (val >= 1e6) return `${CURRENCY[currentCurrency].sym}${(val / 1e6).toFixed(1)}M`;
  if (val >= 1e3) return `${CURRENCY[currentCurrency].sym}${Math.round(val / 1e3)}K`;
  return fmtMoney(inr);
}

function parseNumber(raw) {
  return Number(String(raw || '').replace(/,/g, ''));
}

// Local browser fallback mirrors api/plan.js so static previews work without serverless runtime
function runLocalFallback(prompt, overrides = {}, simulateSafetyHold = false, invalidatedStages = []) {
  const text = String(prompt || '').replace(/\s+/g, ' ').trim().slice(0, 1200);
  const lower = text.toLowerCase();
  const safeInvalidated = Array.isArray(invalidatedStages)
    ? invalidatedStages.slice(0, 10).map((s) => String(s).slice(0, 40))
    : [];

  let city = SUPPORTED_CITIES.find((c) => c.toLowerCase() === String(overrides.city || '').trim().toLowerCase()) || '';
  if (!city) {
    if (lower.includes('dubai')) city = 'Dubai';
    else if (lower.includes('abu dhabi')) city = 'Abu Dhabi';
    else if (lower.includes('raipur')) city = 'Raipur';
    else if (lower.includes('mumbai') || lower.includes('bombay')) city = 'Mumbai';
    else if (lower.includes('delhi') || lower.includes('ncr') || lower.includes('gurgaon') || lower.includes('noida')) city = 'Delhi NCR';
    else if (lower.includes('jaipur')) city = 'Jaipur';
    else if (lower.includes('bengaluru') || lower.includes('bangalore')) city = 'Bengaluru';
    else city = 'Dubai';
  }

  let guests = Number(overrides.guests);
  if (!Number.isFinite(guests) || guests <= 0) {
    const gm = text.match(/\b(\d{1,3}(?:,\d{3})+|\d{2,4})\s*[- ]?\s*(?:guests?|people|pax|attendees?|persons?)\b/i);
    guests = gm ? parseNumber(gm[1]) : (city === 'Dubai' ? 350 : 300);
  }
  guests = Math.max(20, Math.min(5000, Math.round(guests)));

  let budgetInr = Number(overrides.budgetInr);
  if (!Number.isFinite(budgetInr) || budgetInr <= 0) {
    const aed = text.match(/\b(?:aed|dirhams?)\s*([\d,]+(?:\.\d+)?)\s*(k|m|million|thousand)?\b|\b([\d,]+(?:\.\d+)?)\s*(k|m|million|thousand)?\s*(?:aed|dirhams?)\b/i);
    const usd = text.match(/(?:\$|usd)\s*([\d,]+(?:\.\d+)?)\s*(k|m|million|thousand)?\b|\b([\d,]+(?:\.\d+)?)\s*(k|m|million|thousand)?\s*(?:usd|dollars?)\b/i);
    const inrUnit = text.match(/(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)\s*(lakhs?|lacs?|crores?|cr)\b/i);
    const inrShortL = text.match(/(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*l\b/i);
    const inrExact = text.match(/(?:₹|rs\.?|inr)\s*([\d,]{5,})\b/i);

    if (aed) {
      const n = parseNumber(aed[1] || aed[3]);
      const u = aed[2] || aed[4] || '';
      budgetInr = Math.round((n * (/^m/i.test(u) ? 1e6 : /^(?:k|th)/i.test(u) ? 1e3 : 1)) / CURRENCY.AED.rate);
    } else if (usd) {
      const n = parseNumber(usd[1] || usd[3]);
      const u = usd[2] || usd[4] || '';
      budgetInr = Math.round((n * (/^m/i.test(u) ? 1e6 : /^(?:k|th)/i.test(u) ? 1e3 : 1)) / CURRENCY.USD.rate);
    } else if (inrUnit) {
      budgetInr = Math.round(parseNumber(inrUnit[1]) * (/^c/i.test(inrUnit[2]) ? 1e7 : 1e5));
    } else if (inrShortL) {
      budgetInr = Math.round(parseNumber(inrShortL[1]) * 1e5);
    } else if (inrExact) {
      budgetInr = Math.round(parseNumber(inrExact[1]));
    } else {
      budgetInr = DEFAULT_CITY_BUDGET_INR[city] || 2000000;
    }
  }
  budgetInr = Math.max(100000, Math.min(200000000, Math.round(budgetInr)));

  const eventType = /\b(?:wedding|sangeet|reception|mehendi|nikah)\b/.test(lower)
    ? 'Destination Wedding'
    : /\b(?:concert|music|fest|festival|live show)\b/.test(lower)
      ? 'Concert / Live Show'
      : /\b(?:birthday|anniversary|private party|celebration)\b/.test(lower)
        ? 'Private Celebration'
        : 'Corporate Summit / Gala';

  const dm = text.match(/\b(\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*(?:\s+\d{4})?)\b/i);
  const dateStr = dm ? dm[1].trim() : '20 Feb 2027';

  const sameCityFit = CATALOG_VENUES.filter((v) => v.city === city && v.capacityPax >= guests);
  const pool = sameCityFit.length ? sameCityFit : CATALOG_VENUES.filter((v) => v.city === city);
  const candidates = (pool.length ? [...pool] : [CATALOG_VENUES[0]])
    .sort((a, b) => Math.abs(a.baseInr - budgetInr * 0.28) - Math.abs(b.baseInr - budgetInr * 0.28));
  const selectedVenue = candidates[0];
  const capacityOverflow = guests > selectedVenue.capacityPax;

  const regionFallback = { 'Abu Dhabi': 'Dubai', 'Delhi NCR': 'Mumbai' };
  const vendorCity = CATALOG_VENDORS.some((v) => v.city === city)
    ? city
    : regionFallback[city] || (selectedVenue.country === 'UAE' ? 'Dubai' : 'Mumbai');
  const vendorCityIsRegional = vendorCity !== city;

  const vendors = ['av', 'catering', 'decor', 'photography'].map((cat) => {
    const m = CATALOG_VENDORS.find((v) => v.city === vendorCity && v.category === cat)
      || CATALOG_VENDORS.find((v) => v.category === cat);
    return { ...m, estimatedInr: m.perGuestInr ? Math.round(m.perGuestInr * guests) : Math.round(m.dayRateInr) };
  });

  const lineItems = [
    { key: 'venue', label: `Venue · ${selectedVenue.name}`, shortLabel: 'Venue & Space', amountInr: selectedVenue.baseInr, color: '#996515' },
    { key: 'catering', label: `${vendors[1].label} · ${vendors[1].name}`, shortLabel: 'Catering & Hospitality', amountInr: vendors[1].estimatedInr, color: '#18181B' },
    { key: 'av', label: `${vendors[0].label} · ${vendors[0].name}`, shortLabel: 'Audio, Lighting & LED', amountInr: vendors[0].estimatedInr, color: '#D4AF37' },
    { key: 'decor', label: `${vendors[2].label} · ${vendors[2].name}`, shortLabel: 'Stage & Decor', amountInr: vendors[2].estimatedInr, color: '#B8860B' },
    { key: 'photography', label: `${vendors[3].label} · ${vendors[3].name}`, shortLabel: 'Photo & Film', amountInr: vendors[3].estimatedInr, color: '#78350F' },
  ];
  const subtotalInr = lineItems.reduce((s, x) => s + x.amountInr, 0);
  const contingencyInr = Math.round(subtotalInr * 0.08);
  const totalInr = subtotalInr + contingencyInr;
  const varianceInr = budgetInr - totalInr;

  const totalPowerKw = vendors.reduce((s, v) => s + (v.powerDrawKw || 0), 0) + (simulateSafetyHold ? 185 : 18);
  const powerOverload = totalPowerKw > selectedVenue.powerKw;
  const conflicts = [];
  if (capacityOverflow) conflicts.push({ category: 'capacity', severity: 'high', message: `Requested ${guests.toLocaleString('en-US')} guests exceeds ${selectedVenue.name}'s listed limit of ${selectedVenue.capacityPax.toLocaleString('en-US')} guests.` });
  if (powerOverload || simulateSafetyHold) conflicts.push({ category: 'technical_safety', severity: 'high', message: `Estimated power draw (${totalPowerKw} kW) exceeds listed venue supply (${selectedVenue.powerKw} kW). Plan a dedicated generator or load balance before approving.` });

  const canPresentApproval = conflicts.length === 0;
  const workflowId = `wf_${Date.now().toString(36)}`;

  const milestones = [
    { pct: 25, label: 'Booking', amountInr: Math.round(totalInr * 0.25), note: 'When scope is approved' },
    { pct: 50, label: 'Production', amountInr: Math.round(totalInr * 0.50), note: 'After layout & prep checks' },
    { pct: 25, label: 'Event day', amountInr: totalInr - Math.round(totalInr * 0.25) - Math.round(totalInr * 0.50), note: 'After your sign-off' },
  ];

  return {
    success: true,
    mode: 'sandbox_deterministic',
    provider: 'Demo Sandbox (Sample Data)',
    executiveSummary: canPresentApproval
      ? `Drafted a ${eventType.toLowerCase()} plan in ${city} for ${guests.toLocaleString('en-US')} guests at ${selectedVenue.name}, paired with ${vendors.length} sample service partners. Nothing is sent or booked yet — review the budget and click Approve when you are ready.`
      : `Paused before approval: ${conflicts.length} issue(s) flagged for ${selectedVenue.name}. Adjust guest count or clear the power hold before creating draft quote requests.`,
    plan: {
      workflowId,
      parsed: { prompt: text, city, guests, budgetInr, eventType, dateStr },
      selectedVenue,
      vendorCity,
      vendorCityIsRegional,
      vendors,
      budget: { lineItems, subtotalInr, contingencyInr, totalInr, targetInr: budgetInr, varianceInr },
      milestones,
      engineering: { totalPowerKw, venuePowerKw: selectedVenue.powerKw, exits: selectedVenue.exits, capacityOk: !capacityOverflow, powerOk: !powerOverload && !simulateSafetyHold },
      oversight: { canPresentApproval, conflicts },
      approvalStatus: canPresentApproval ? 'pending_human_approval' : 'technical_hold',
      steps: [
        { node: 'orchestrator_agent', status: 'completed', ms: 160, detail: safeInvalidated.length ? `Detected requirement change → invalidated [${safeInvalidated.join(', ')}] and re-planned.` : `Parsed brief and routed hub-and-spoke workflow for ${city} (${guests} guests).` },
        { node: 'event_intake_agent', status: 'completed', ms: 120, detail: `Extracted structured fields: ${eventType}, ${dateStr}, ${city}, ${guests} guests.` },
        { node: 'event_planning_agent', status: 'completed', ms: 140, detail: 'Scoped 4 service categories and milestone timeline (25% / 50% / 25%).' },
        { node: 'venue_agent', status: 'completed', parallel: true, ms: 240, detail: `Matched ${selectedVenue.name} (listed cap ${selectedVenue.capacityPax}, ${selectedVenue.powerKw} kW, ${selectedVenue.exits} exits).` },
        { node: 'vendor_agent', status: 'completed', parallel: true, ms: 260, detail: `Matched 4 sample partners in ${vendorCity}${vendorCityIsRegional ? ' (regional hub fallback)' : ''}.` },
        { node: 'service_agent', status: 'completed', parallel: true, ms: 190, detail: 'Built itemized scope across AV, catering, decor, and photo/film.' },
        { node: 'availability_agent', status: 'completed', ms: 150, detail: `Checked sample schedule buffers and open slots for ${dateStr}.` },
        { node: 'budget_agent', status: 'completed', ms: 130, detail: `Calculated totals deterministically (+8% contingency). ${varianceInr >= 0 ? 'Within' : 'Above'} target budget.` },
        { node: 'space_planner_agent', status: 'completed', ms: 170, detail: 'Drafted stage, seating, aisle & entry zone requirements (planning aid).' },
        { node: 'engineering_verification_agent', status: conflicts.length ? 'warning' : 'completed', ms: 200, detail: conflicts.length ? `Flagged ${conflicts.length} issue(s): ${conflicts[0].message}` : `No threshold flags: ${totalPowerKw}/${selectedVenue.powerKw} kW power, ${selectedVenue.exits} exits, capacity fits.` },
        { node: 'technical_review_agent', status: conflicts.length ? 'warning' : 'skipped', ms: conflicts.length ? 150 : 20, detail: conflicts.length ? 'Active: reviewing flagged power/capacity conflict before approval can unlock.' : 'Not needed — no layout or power flags raised.' },
        { node: 'logistics_agent', status: 'completed', ms: 130, detail: 'Generated load-in to closeout run-of-show (09:00–22:30).' },
        { node: 'approval_agent', status: canPresentApproval ? 'awaiting_human' : 'blocked_by_curator', ms: 110, detail: canPresentApproval ? 'LangGraph interrupt() ACTIVE — paused until explicit human approval.' : 'Blocked by EventCuratorOversightService until safety/capacity flags clear.' },
        { node: 'booking_agent', status: 'pending_approval', ms: 0, detail: 'Waiting — creates structured draft RFQs only after human sign-off.' },
        { node: 'communication_agent', status: 'pending_approval', ms: 0, detail: 'Waiting — sends summary & next steps only after human sign-off.' },
      ],
      rfqPackages: vendors.map((v, i) => ({
        rfqId: `RFQ-${workflowId.slice(-4).toUpperCase()}-0${i + 1}`,
        category: v.label,
        vendor: v.name,
        estimatedInr: v.estimatedInr,
        status: 'draft_awaiting_approval',
      })),
      telemetry: { nodeCount: 15, estimatedInputTokens: 28400, estimatedOutputTokens: 4200, estimatedCostUsd: 0.0068, retries: safeInvalidated.length ? 1 : 0 },
    },
  };
}

async function callAgent(prompt, overrides = {}, simulateSafetyHold = false, invalidatedStages = []) {
  try {
    const r = await fetch('/api/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, overrides, simulateSafetyHold, invalidatedStages }),
    });
    if (r.ok) return await r.json();
  } catch (_) {}
  return runLocalFallback(prompt, overrides, simulateSafetyHold, invalidatedStages);
}

function buildDonutSvg(items, contingencyInr, totalInr) {
  const segments = [
    ...items.map((x) => ({ key: x.key, label: x.shortLabel || x.label, amountInr: x.amountInr, color: x.color || '#996515' })),
    { key: 'contingency', label: 'Buffer (8%)', amountInr: contingencyInr, color: '#059669' },
  ];
  const r = 71;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const circles = segments.map((s) => {
    const len = totalInr > 0 ? (s.amountInr / totalInr) * circ : 0;
    const svg = `<circle class="donut-seg" data-slice="${escapeHtml(s.key)}" data-label="${escapeHtml(s.label)}" data-amt="${escapeHtml(fmtShort(s.amountInr))}" data-pct="${totalInr > 0 ? Math.round((s.amountInr / totalInr) * 100) : 0}" cx="94" cy="94" r="${r}" fill="none" stroke="${s.color}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${circ.toFixed(2)}" data-final-offset="${(-offset).toFixed(2)}" stroke-dashoffset="${circ.toFixed(2)}" />`;
    offset += len;
    return svg;
  }).join('');

  return `
    <div class="donut-wrap">
      <svg viewBox="0 0 188 188" style="width:188px;height:188px;transform:rotate(-90deg);" aria-label="Estimated budget breakdown chart">
        <circle cx="94" cy="94" r="${r}" fill="none" stroke="#E8E2D5" stroke-width="18" />
        ${circles}
      </svg>
      <div class="donut-center">
        <span id="donutLbl" class="small">Est. total</span>
        <span id="donutVal" class="big">${escapeHtml(fmtShort(totalInr))}</span>
        <span id="donutSub" style="font-size:10.5px;color:var(--text-muted);margin-top:2px;">${currentCurrency}</span>
      </div>
    </div>
  `;
}

function getEffectiveSteps(p) {
  return p.steps.map((s) => {
    if (approvalState === 'approved') {
      if (s.node === 'approval_agent') return { ...s, status: 'completed', detail: 'Approved by human reviewer — graph resumed.' };
      if (s.node === 'booking_agent') return { ...s, status: 'completed', ms: 145, detail: `Created ${p.rfqPackages.length} structured draft RFQ packages (test mode).` };
      if (s.node === 'communication_agent') return { ...s, status: 'completed', ms: 95, detail: 'Summary prepared — share via generated public 3D Preview link (no exports).' };
    }
    return s;
  });
}

function renderResult(resp, showStepsCount = 99) {
  const out = document.getElementById('outputArea');
  const badge = document.getElementById('modeBadge');
  const wfTag = document.getElementById('workflowTag');
  const p = resp.plan;

  badge.textContent = resp.mode === 'live_llm' ? `Live LLM · ${resp.provider}` : resp.provider;
  badge.classList.toggle('live', resp.mode === 'live_llm');
  wfTag.textContent = `${p.workflowId} · ${p.parsed.city}`;

  const steps = getEffectiveSteps(p);
  const doneAll = showStepsCount >= steps.length;

  let gateHtml = '';
  if (doneAll) {
    if (!p.oversight.canPresentApproval && approvalState !== 'approved') {
      gateHtml = `
        <div class="gate-card blocked">
          <strong style="color:var(--danger);">⛔ Approval blocked by safety check</strong>
          <p>${escapeHtml(p.oversight.conflicts.map((c) => c.message).join(' '))}</p>
          <div class="gate-actions">
            <button type="button" class="btn btn-outline btn-sm" id="btnResolveHold">Fix &amp; re-run safety check</button>
          </div>
        </div>`;
    } else if (approvalState === 'approved') {
      gateHtml = `
        <div class="gate-card approved">
          <strong style="color:var(--emerald);">✓ Approved — Work Order &amp; ${p.rfqPackages.length} draft RFQs ready (test mode)</strong>
          <p>Workflow <code>${escapeHtml(p.workflowId)}</code> resumed after your sign-off. Share via the public <strong>3D Preview link</strong> (designs are not exportable).</p>
          <div class="gate-actions">
            <a class="btn btn-ink btn-sm" href="${escapeHtml(buildShare3dUrl(p))}" target="_blank" rel="noopener">Open 3D Preview Link ↗</a>
            <button type="button" class="btn btn-outline btn-sm" id="btnResetDemo">Plan another event</button>
          </div>
        </div>`;
    } else {
      gateHtml = `
        <div class="gate-card">
          <strong style="color:#78350F;">⏸ Waiting for your approval (Human-in-the-Loop)</strong>
          <p>Nothing is sent to any venue or vendor yet. Review the estimate, finalize your 2D layout, or test a safety hold.</p>
          <div class="gate-actions">
            <button type="button" class="btn btn-success btn-sm" id="btnApprovePlan">✓ Approve &amp; prepare ${p.rfqPackages.length} draft RFQs</button>
            <button type="button" class="btn btn-danger-outline btn-sm" id="btnTestHold">Test safety hold</button>
          </div>
        </div>`;
    }
  }

  const targetDisplay = Math.round(p.budget.targetInr * CURRENCY[currentCurrency].rate);

  if (currentView === 'layout2d') {
    const shareUrl = buildShare3dUrl(p);
    const activeZone = layoutZones.find((z) => z.id === selectedZoneId) || layoutZones[0];
    const workOrderHtml = layoutMode === 'vendor' ? `
      <div style="margin-top:14px;background:#FFFFFF;border:1px solid var(--border);border-radius:16px;padding:14px 16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong style="font-size:13.5px;">Vendor Production Work Order (${escapeHtml(p.workflowId.toUpperCase())})</strong>
          <span class="micro-tag live">✓ Issued after Host Finalize</span>
        </div>
        <table class="wo-table">
          <thead><tr><th>WO #</th><th>Vendor Scope</th><th>Assigned Partner (Sample)</th><th>Power</th></tr></thead>
          <tbody>
            ${p.vendors.map((v, idx) => `<tr><td><code>WO-0${idx + 1}</code></td><td>${escapeHtml(v.label)}</td><td>${escapeHtml(v.name)}</td><td>${v.powerDrawKw || 0} kW</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    out.innerHTML = `
      <div class="planner2d-toolbar">
        <div class="seg-switch" role="group" aria-label="2D Drawing Type">
          <button type="button" id="modeHostBtn" class="${layoutMode === 'host' ? 'active' : ''}">Host View (Editable)</button>
          <button type="button" id="modeVendorBtn" class="${layoutMode === 'vendor' ? 'active' : ''} ${layoutFinalized ? '' : 'locked'}">${layoutFinalized ? 'Vendor Work Order' : '🔒 Vendor Layout (Finalize first)'}</button>
        </div>
        <div class="seg-switch" role="group" aria-label="2D Camera View">
          <button type="button" data-lview="top" class="${layoutView === 'top' ? 'active' : ''}">Top Plan</button>
          <button type="button" data-lview="front" class="${layoutView === 'front' ? 'active' : ''}">Stage Front</button>
          <button type="button" data-lview="flow" class="${layoutView === 'flow' ? 'active' : ''}">Guest Flow</button>
        </div>
      </div>

      <div class="canvas2d-wrap ${layoutMode === 'vendor' ? 'vendor-mode' : ''}">
        ${build2dSvg(p)}
        ${layoutMode === 'host' ? `
          <div class="zone-nudge-bar">
            <span>Selected: <strong>${escapeHtml(activeZone.label)}</strong> · Click any zone or nudge:</span>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="nudge-btns">
                <button type="button" class="nudge-btn" data-nudge="-0.6,0" aria-label="Move left">←</button>
                <button type="button" class="nudge-btn" data-nudge="0,-0.5" aria-label="Move up">↑</button>
                <button type="button" class="nudge-btn" data-nudge="0,0.5" aria-label="Move down">↓</button>
                <button type="button" class="nudge-btn" data-nudge="0.6,0" aria-label="Move right">→</button>
              </div>
              <button type="button" id="btnFinalizeLayout" class="btn btn-cta btn-sm">${layoutFinalized ? '✓ Finalized — Open Vendor View' : 'Finalize Concept & Layout →'}</button>
            </div>
          </div>
        ` : ''}
      </div>

      ${workOrderHtml}

      <div class="share3d-row">
        <div style="min-width:0;flex:1;">
          <div style="font-size:10px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#D4AF37;">Public Shareable 3D Preview Link</div>
          <div class="share3d-url" title="${escapeHtml(shareUrl)}">${escapeHtml(shareUrl)}</div>
        </div>
        <button type="button" id="btnCopy3dLink" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#FFFFFF !important;border-color:rgba(255,255,255,0.2);">Copy Link</button>
        <a class="btn btn-cta btn-sm" href="${escapeHtml(shareUrl)}" target="_blank" rel="noopener">Open 3D Preview ↗</a>
      </div>

      <div class="no-export-bar">
        <span><strong>🔒 View-Only Policy:</strong> 2D designs &amp; 3D layouts are <strong>not exportable</strong>. Share only via the generated 3D Preview link above.</span>
      </div>
    `;
  } else if (currentView === 'trace') {
    const traceHtml = steps.slice(0, showStepsCount).map((s, idx) => `
      <div class="trace-step ${escapeHtml(s.status)}">
        <div style="min-width:190px;">
          <span style="font-size:11px;color:var(--text-muted);margin-right:4px;">${String(idx + 1).padStart(2, '0')}</span>
          <span class="trace-node">${escapeHtml(s.node)}</span>
          ${s.parallel ? '<span class="tag-par">Send[]</span>' : ''}
        </div>
        <div style="flex:1;color:var(--text-secondary);">
          ${escapeHtml(s.detail)}
          ${s.ms ? `<span style="color:var(--text-muted);font-size:11px;"> (${s.ms}ms)</span>` : ''}
        </div>
      </div>
    `).join('');

    out.innerHTML = `
      <div class="trace-list">${traceHtml}</div>
      ${doneAll ? `<div style="margin-top:16px;">${gateHtml}</div>` : ''}
      <div class="telemetry-bar">
        <span>nodes: ${p.telemetry.nodeCount}</span>
        <span>tokens: ~${p.telemetry.estimatedInputTokens.toLocaleString()} in / ${p.telemetry.estimatedOutputTokens.toLocaleString()} out</span>
        <span>est. cost: ~$${p.telemetry.estimatedCostUsd.toFixed(4)}</span>
        <span>retries: ${p.telemetry.retries}</span>
      </div>
    `;
  } else {
    const budgetRows = p.budget.lineItems.map((li) => `
      <div class="budget-row interactive" data-slice-row="${escapeHtml(li.key)}">
        <span class="dot-lbl"><span class="color-dot" style="background:${escapeHtml(li.color || '#996515')};"></span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(li.label)}</span></span>
        <strong style="white-space:nowrap;">${escapeHtml(fmtMoney(li.amountInr))}</strong>
      </div>
    `).join('');

    const milestonesHtml = (p.milestones || []).map((m) => `
      <div style="flex:1;min-width:105px;background:#FFFFFF;border:1px solid var(--border);border-radius:12px;padding:10px 12px;">
        <div style="font-size:10.5px;font-weight:800;color:var(--accent-dark);text-transform:uppercase;letter-spacing:0.08em;">${m.pct}% · ${escapeHtml(m.label)}</div>
        <div style="font-family:'Sora',sans-serif;font-size:14.5px;font-weight:800;margin-top:2px;">${escapeHtml(fmtMoney(m.amountInr))}</div>
        <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(m.note)}</div>
        <div style="font-size:9px;font-weight:800;color:#92400E;text-transform:uppercase;letter-spacing:0.06em;margin-top:4px;">Test mode · no real charge</div>
      </div>
    `).join('');

    out.innerHTML = `
      <div class="summary-box">
        <div class="kicker" style="font-size:10px;margin-bottom:5px;">Plain-English Summary · ${escapeHtml(p.parsed.city)} · ${p.parsed.guests.toLocaleString('en-US')} guests · ${escapeHtml(p.parsed.dateStr)}</div>
        <p style="font-size:14.5px;color:var(--text);line-height:1.55;">${escapeHtml(resp.executiveSummary)}</p>
      </div>

      <div class="info-pair">
        <div class="info-tile">
          <div class="lbl">Suggested venue (sample)</div>
          <div class="val">${escapeHtml(p.selectedVenue.name)}</div>
          <div class="sub">${escapeHtml(p.selectedVenue.spaceType)} · Listed cap ${p.selectedVenue.capacityPax} · ${p.selectedVenue.powerKw} kW · ${p.selectedVenue.exits} exits</div>
          <div style="font-size:10.5px;color:var(--text-muted);margin-top:4px;">Listing details are shared by venues and partners - confirm availability, pricing, documents and terms before paying any advance.</div>
        </div>
        <div class="info-tile">
          <div class="lbl">Layout &amp; load check (planning aid only — not a replacement for licensed engineers)</div>
          <div class="val ${p.oversight.canPresentApproval ? 'status-ok' : 'status-warn'}">${p.oversight.canPresentApproval ? 'No flags raised' : 'Review needed'}</div>
          <div class="sub">Power: ${p.engineering.totalPowerKw}/${p.engineering.venuePowerKw} kW · Capacity: ${p.engineering.capacityOk ? 'Fits' : 'Exceeded'}</div>
        </div>
      </div>

      <div class="donut-grid">
        ${buildDonutSvg(p.budget.lineItems, p.budget.contingencyInr, p.budget.totalInr)}
        <div>
          <div class="kicker" style="font-size:10px;margin-bottom:6px;">Itemized estimate (${currentCurrency})</div>
          ${budgetRows}
          <div class="budget-row interactive" data-slice-row="contingency">
            <span class="dot-lbl"><span class="color-dot" style="background:#059669;"></span>Contingency buffer (8%)</span>
            <strong>${escapeHtml(fmtMoney(p.budget.contingencyInr))}</strong>
          </div>
          <div class="budget-row total">
            <span>Estimated total</span>
            <span>${escapeHtml(fmtMoney(p.budget.totalInr))}</span>
          </div>
          <div style="font-size:12px;font-weight:600;text-align:right;margin-top:4px;color:${p.budget.varianceInr >= 0 ? 'var(--emerald)' : 'var(--amber)'};">
            Target ${escapeHtml(fmtMoney(p.budget.targetInr))} · ${p.budget.varianceInr >= 0 ? 'Under by ' : 'Over by '}${escapeHtml(fmtMoney(Math.abs(p.budget.varianceInr)))}
          </div>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 16px;">${milestonesHtml}</div>

      <div class="replan-bar">
        <div>
          <label for="replanGuests">Change guests</label>
          <input id="replanGuests" type="number" min="20" max="5000" value="${p.parsed.guests}" />
        </div>
        <div>
          <label for="replanCity">City</label>
          <select id="replanCity">
            ${SUPPORTED_CITIES.map((c) => `<option ${c === p.parsed.city ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label for="replanBudget">Target (${currentCurrency})</label>
          <input id="replanBudget" type="number" min="1000" value="${targetDisplay}" />
        </div>
        <button id="btnReplan" type="button" class="btn btn-outline btn-sm" style="height:42px;">Re-plan ↻</button>
      </div>

      ${gateHtml}

      <p style="font-size:11.5px;color:var(--text-muted);margin-top:12px;">
        ${p.vendorCityIsRegional ? `Partner note: sample partners shown from nearby hub (${escapeHtml(p.vendorCity)}). ` : ''}
        Sample demo data only — listing details are shared by venues and partners; confirm real availability, pricing, documents and terms before paying any advance. Planning aid only — not a replacement for licensed engineers.
      </p>
    `;
  }

  // Animate SVG donut arc draw-in + wire hover slice interactivity (matching eventalogy.com EventVisuals)
  const donutSegs = Array.from(document.querySelectorAll('.donut-seg'));
  const sliceRows = Array.from(document.querySelectorAll('[data-slice-row]'));
  const donutLbl = document.getElementById('donutLbl');
  const donutVal = document.getElementById('donutVal');
  const donutSub = document.getElementById('donutSub');
  if (donutSegs.length) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      donutSegs.forEach((seg) => { seg.style.strokeDashoffset = seg.dataset.finalOffset; });
    }));
    const setActiveSlice = (key) => {
      donutSegs.forEach((seg) => {
        const hit = seg.dataset.slice === key;
        seg.setAttribute('stroke-width', hit ? '24' : '18');
        seg.classList.toggle('dim', Boolean(key) && !hit);
        if (hit && donutLbl && donutVal && donutSub) {
          donutLbl.textContent = `${seg.dataset.pct}% share`;
          donutVal.textContent = seg.dataset.amt;
          donutSub.textContent = seg.dataset.label;
        }
      });
      sliceRows.forEach((row) => row.classList.toggle('active', Boolean(key) && row.dataset.sliceRow === key));
      if (!key && donutLbl && donutVal && donutSub) {
        donutLbl.textContent = 'Est. total';
        donutVal.textContent = fmtShort(p.budget.totalInr);
        donutSub.textContent = currentCurrency;
      }
    };
    donutSegs.forEach((seg) => {
      seg.addEventListener('mouseenter', () => setActiveSlice(seg.dataset.slice));
      seg.addEventListener('mouseleave', () => setActiveSlice(null));
    });
    sliceRows.forEach((row) => {
      row.addEventListener('mouseenter', () => setActiveSlice(row.dataset.sliceRow));
      row.addEventListener('mouseleave', () => setActiveSlice(null));
    });
  }

  // Bind dynamic 2D/3D planner buttons cleanly
  document.getElementById('modeHostBtn')?.addEventListener('click', () => {
    layoutMode = 'host';
    renderResult(lastResponse, 99);
  });
  document.getElementById('modeVendorBtn')?.addEventListener('click', () => {
    if (!layoutFinalized) {
      layoutFinalized = true;
    }
    layoutMode = 'vendor';
    renderResult(lastResponse, 99);
  });
  document.querySelectorAll('[data-lview]').forEach((b) => {
    b.addEventListener('click', () => {
      layoutView = b.dataset.lview;
      renderResult(lastResponse, 99);
    });
  });
  document.querySelectorAll('[data-zpick]').forEach((g) => {
    g.addEventListener('click', () => {
      if (layoutMode === 'vendor') return;
      selectedZoneId = g.dataset.zpick;
      renderResult(lastResponse, 99);
    });
  });
  document.querySelectorAll('[data-nudge]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [dx, dy] = btn.dataset.nudge.split(',').map(Number);
      const z = layoutZones.find((x) => x.id === selectedZoneId);
      if (!z) return;
      z.x = Math.max(-6.2, Math.min(6.2, +(z.x + dx).toFixed(2)));
      z.y = Math.max(-4.5, Math.min(4.5, +(z.y + dy).toFixed(2)));
      layoutFinalized = false; // editing resets vendor lock until finalized again!
      renderResult(lastResponse, 99);
    });
  });
  document.getElementById('btnFinalizeLayout')?.addEventListener('click', () => {
    layoutFinalized = true;
    layoutMode = 'vendor';
    renderResult(lastResponse, 99);
  });
  document.getElementById('btnCopy3dLink')?.addEventListener('click', async (e) => {
    const url = buildShare3dUrl(p);
    try { await navigator.clipboard.writeText(url); e.currentTarget.textContent = '✓ Copied!'; }
    catch (_) { e.currentTarget.textContent = 'Use Open ↗'; }
    setTimeout(() => { e.target.textContent = 'Copy Link'; }, 2000);
  });

  // Bind dynamic buttons cleanly (no inline onclick globals needed)
  document.getElementById('btnApprovePlan')?.addEventListener('click', () => {
    approvalState = 'approved';
    renderResult(lastResponse, 99);
  });
  document.getElementById('btnTestHold')?.addEventListener('click', () => {
    document.getElementById('safetyToggle').checked = true;
    runWorkflow(
      { city: p.parsed.city, guests: p.parsed.guests, budgetInr: p.parsed.budgetInr },
      ['engineering_verification', 'technical_review', 'approval']
    );
  });
  document.getElementById('btnResolveHold')?.addEventListener('click', () => {
    document.getElementById('safetyToggle').checked = false;
    runWorkflow(
      { city: p.parsed.city, guests: Math.min(p.parsed.guests, p.selectedVenue.capacityPax), budgetInr: p.parsed.budgetInr },
      ['engineering_verification', 'technical_review', 'approval']
    );
  });
  document.getElementById('btnReplan')?.addEventListener('click', () => {
    const newGuests = Math.max(20, Math.min(5000, Number(document.getElementById('replanGuests').value) || p.parsed.guests));
    const newCity = document.getElementById('replanCity').value;
    const budgetChangedCity = newCity !== p.parsed.city;
    const rawTarget = Number(document.getElementById('replanBudget').value);
    const nextBudgetInr = (!budgetChangedCity && Number.isFinite(rawTarget) && rawTarget > 0)
      ? Math.round(rawTarget / CURRENCY[currentCurrency].rate)
      : (DEFAULT_CITY_BUDGET_INR[newCity] || p.parsed.budgetInr);
    runWorkflow(
      { city: newCity, guests: newGuests, budgetInr: nextBudgetInr },
      ['specialist_search', 'availability', 'budget', 'engineering', 'approval']
    );
  });
  document.getElementById('btnResetDemo')?.addEventListener('click', () => {
    document.getElementById('safetyToggle').checked = false;
    layoutFinalized = false;
    layoutMode = 'host';
    runWorkflow();
  });
}

function buildPromptFrom5Inputs() {
  const type = document.getElementById('reqType')?.value || 'Corporate Summit / Gala';
  const city = document.getElementById('reqCity')?.value || 'Dubai';
  const date = document.getElementById('reqDate')?.value.trim() || '18 Feb 2027';
  const guests = Math.max(20, Math.min(5000, Number(document.getElementById('reqGuests')?.value) || 350));
  const rawBudget = Number(document.getElementById('reqBudget')?.value) || 220000;
  const cur = currentCurrency;
  const budgetStr = cur === 'AED' ? `AED ${rawBudget}` : cur === 'USD' ? `$${rawBudget}` : `₹${rawBudget}`;
  const brief = `Plan a ${guests}-guest ${city} ${type} on ${date} with a ${budgetStr} budget.`;
  const briefEl = document.getElementById('briefInput');
  if (briefEl) briefEl.value = brief;
  return {
    brief,
    overrides: {
      eventType: type,
      city,
      date,
      guests,
      budgetInr: Math.round(rawBudget / CURRENCY[cur].rate),
    },
  };
}

async function runWorkflow(overrides = {}, invalidatedStages = []) {
  const token = ++activeRunToken;
  const built = Object.keys(overrides).length ? { brief: document.getElementById('briefInput').value.trim(), overrides } : buildPromptFrom5Inputs();
  const prompt = built.brief;
  const useOverrides = built.overrides || overrides;
  const simHold = document.getElementById('safetyToggle').checked;
  const btn = document.getElementById('runBtn');
  btn.disabled = true;
  btn.textContent = 'Building 2D plan & budget...';
  approvalState = 'pending';

  const resp = await callAgent(prompt, useOverrides, simHold, invalidatedStages);
  if (token !== activeRunToken) return;
  lastResponse = resp;

  if (currentView === 'trace') {
    for (let i = 1; i <= resp.plan.steps.length; i++) {
      if (token !== activeRunToken) return;
      renderResult(resp, i);
      await new Promise((r) => setTimeout(r, 95));
    }
  } else {
    renderResult(resp, 99);
  }
  btn.disabled = false;
  btn.textContent = 'Generate 2D Plan & Budget →';
}

// ─── Hero Studio Preview Card (mirrors eventalogy.com auto-cycling card) ───
const PREVIEW_ORDER = ['plan', 'matches', 'budget'];
let previewIdx = 0;
let previewAuto = true;

function renderHeroPreview(tab) {
  const stage = document.getElementById('studioStage');
  stage.classList.remove('soft-fade');
  void stage.offsetWidth;
  stage.classList.add('soft-fade');
  const tabIdx = Math.max(0, PREVIEW_ORDER.indexOf(tab));
  const pill = document.getElementById('studioTabPill');
  if (pill) pill.style.transform = `translateX(${tabIdx * 100}%)`;
  document.querySelectorAll('.studio-tabs button').forEach((b) => {
    const active = b.dataset.preview === tab;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  if (tab === 'plan') {
    stage.innerHTML = `
      <div class="chat-user">Plan a 350-guest Dubai AI Summit on 18 Feb 2027 with an AED 220K budget.</div>
      <div class="chat-agent">
        <div style="font-weight:700;color:#D4AF37;margin-bottom:4px;">✦ Sample plan preview</div>
        Matched <strong>Marina Horizon Courtyard</strong>, 4 service partners, itemized AED budget &amp; load check — waiting for your approval before sending any quote request.
      </div>
      <div class="chip-row">
        <span class="chip-dark">✓ Venue matched</span>
        <span class="chip-dark">✓ Budget split</span>
        <span class="chip-dark">⏸ Human approval</span>
      </div>`;
  } else if (tab === 'matches') {
    stage.innerHTML = [
      ['Marina Horizon Courtyard', 'Dubai · Listed cap 450 · 120 kW', 'Sample venue'],
      ['Emirates Sound & Rigging Co.', 'Dubai · Audio, Lighting & LED', 'Open slot'],
      ['Saffron & Gold Culinary', 'Dubai · Catering & Hospitality', 'Open slot'],
    ].map(([t, s, tag]) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 12px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.06);margin-bottom:9px;">
        <div><div style="font-size:12.5px;font-weight:700;color:#FFFFFF;">${escapeHtml(t)}</div><div style="font-size:11px;color:rgba(255,255,255,0.58);">${escapeHtml(s)}</div></div>
        <span style="font-size:10px;font-weight:700;color:#D4AF37;white-space:nowrap;">${escapeHtml(tag)}</span>
      </div>`).join('');
  } else {
    stage.innerHTML = [
      ['Venue & space', 32, '#D4AF37'],
      ['Catering & hospitality', 28, '#FFFFFF'],
      ['Stage, audio & LED', 24, '#C59B27'],
      ['Buffer & contingency', 8, '#34D399'],
    ].map(([lbl, pct, col], i) => `
      <div class="mini-bar-row">
        <div class="top"><span>${lbl}</span><span>${pct}%</span></div>
        <div class="mini-track"><div class="mini-fill" style="--target-w:${pct}%;--bar-delay:${(i * 0.08).toFixed(2)}s;background:${col};"></div></div>
      </div>`).join('') + `<p style="font-size:11px;color:rgba(255,255,255,0.5);margin-top:8px;">Milestones: 25% booking · 50% production · 25% event day</p>`;
  }
}

// ─── Timeline (Gantt) + Escrow Callout ───
const TIMELINE = [
  { num: 'Step 01', title: 'App Lead + 5 Inputs', start: 0, width: 22, owner: 'Web / Mobile App', handles: 'Captures email & phone so our team can reach out, plus 5 basics: event type, city, date, guests, and budget.', approval: 'Share your contact details inside the app to save your plan.' },
  { num: 'Step 02', title: 'Host 2D Layout (Editable)', start: 19, width: 22, owner: 'Host + AI', handles: 'Generates an editable 2D plan across Top Plan, Stage Front, and Guest Flow views.', approval: 'Reposition zones freely until concepting feels right.' },
  { num: 'Step 03', title: 'Finalize → Vendor Work Order', start: 39, width: 22, owner: 'Host Sign-Off', handles: 'Once finalized, locks a second technical 2D drawing with dimensions, power kW & Vendor Work Order.', approval: 'Vendor production drawing unlocks only after your sign-off.' },
  { num: 'Step 04', title: 'Public 3D Preview Link', start: 59, width: 22, owner: 'Shareable Link', handles: 'Creates a separate view-only web link with Walkthrough, Experience Zones & Event-Day Simulation.', approval: 'Zero raw file exports — share safely using the 3D link.' },
  { num: 'Step 05', title: 'Event Day & Closeout', start: 79, width: 21, owner: 'Coordinator', handles: 'Tracks load-in, sound check, guest flow, and 25/50/25 milestones in one run-of-show.', approval: 'Sign off completion to unlock the final 25% milestone.' },
];
let ganttIdx = 0;

function renderGantt() {
  const listEl = document.getElementById('ganttList');
  listEl.innerHTML = TIMELINE.map((t, i) => `
    <button type="button" class="gantt-row ${i === ganttIdx ? 'active' : ''}" data-gantt="${i}">
      <div>
        <div class="gantt-phase-num">${t.num}</div>
        <div class="gantt-title">${t.title}</div>
      </div>
      <div class="gantt-track">
        <div class="gantt-bar" style="left:${t.start}%;width:${t.width}%;--gantt-delay:${(i * 0.08).toFixed(2)}s;">${t.owner}</div>
      </div>
    </button>
  `).join('');
  if (listEl.classList.contains('in-view')) listEl.classList.add('gantt-ready');
  const cur = TIMELINE[ganttIdx];
  const ganttDetail = document.getElementById('ganttDetail');
  ganttDetail.classList.remove('soft-fade');
  void ganttDetail.offsetWidth;
  ganttDetail.classList.add('soft-fade');
  ganttDetail.innerHTML = `
    <div><h4>What Eventalogy prepares</h4><p>${cur.handles}</p></div>
    <div><h4>What stays in your control</h4><p>${cur.approval}</p></div>
  `;
  document.querySelectorAll('.gantt-row').forEach((btn) => {
    btn.addEventListener('click', () => {
      ganttIdx = Number(btn.dataset.gantt);
      renderGantt();
    });
  });
}

const ESCROW_NODES = [
  { phase: 'Booking (25%)', step: '25% total', detail: 'Locked only after scope & written quotes are approved by you.' },
  { phase: 'Production (50%)', step: '75% total', detail: 'Released after layout, AV, and readiness checks pass.' },
  { phase: 'Event Day (25%)', step: '100% total', detail: 'Final payout settles only after you sign off completion.' },
];

function renderEscrowCallout(idx) {
  document.querySelectorAll('.escrow-node').forEach((g) => {
    const active = Number(g.dataset.idx) === idx;
    const rings = g.querySelectorAll('circle');
    const txt = g.querySelector('text');
    if (rings[0]) {
      rings[0].setAttribute('r', active ? '11' : '7');
      rings[0].setAttribute('fill', active ? 'rgba(212,175,55,0.32)' : 'rgba(255,255,255,0.08)');
    }
    if (rings[1]) rings[1].setAttribute('fill', active ? '#D4AF37' : '#FFFFFF');
    if (txt) {
      txt.setAttribute('fill', active ? '#D4AF37' : 'rgba(255,255,255,0.58)');
      txt.setAttribute('font-weight', active ? '700' : '500');
    }
  });
  const n = ESCROW_NODES[idx] ?? ESCROW_NODES[1];
  const callout = document.getElementById('escrowCallout');
  callout.classList.remove('soft-fade');
  void callout.offsetWidth;
  callout.classList.add('soft-fade');
  callout.innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
      <span style="color:#D4AF37;">${n.phase}</span>
      <span style="font-family:monospace;color:#FFFFFF;">${n.step}</span>
    </div>
    <p style="font-size:12.5px;color:rgba(255,255,255,0.75);margin-top:6px;">${n.detail}</p>
  `;
}

// ─── Interactive Rubric Scorecard (SVG Donut + 6 Jump Cards) ───
const RUBRIC_ITEMS = [
  { key: 'value', pct: 20, color: '#D4AF37', title: 'Real Value & Problem', short: '15 chats → 1 plan', detail: 'Solves fragmented sourcing for India & Dubai weddings, summits & concerts, backed by real on-ground event ops.', cta: 'See live experience', href: '#expTrack' },
  { key: 'tech', pct: 20, color: '#34D399', title: 'Technical Execution', short: '15-node LangGraph + 262 tests', detail: 'Parallel Send[] search, durable Firestore checkpointer, OpenRouter → Gemini fallback & 20/20 passing Jest suites.', cta: 'Inspect LangGraph', href: '#details', tab: 'agent-card' },
  { key: 'biz', pct: 20, color: '#B8860B', title: 'Business Viability', short: '$0.015–$0.15 / plan · UAE path', detail: 'Pilot/model pricing only — $0 revenue collected to date, 0 active paying users and no customer testimonials claimed. Three pilot revenue engines with India → Dubai/UAE 12-month rollout.', cta: 'View Business Canvas', href: '#details', tab: 'biz-canvas' },
  { key: 'safety', pct: 15, color: '#10B981', title: 'Trust & Human Safety', short: 'interrupt() + safety hold', detail: 'Nothing sends or books before human approval; role auth, IDOR guards & transparent sandbox disclosures.', cta: 'Test safety hold', href: '#demo' },
  { key: 'innov', pct: 15, color: '#996515', title: 'Innovation & Edge', short: 'Live DB + 3D Studio + /mcp', detail: 'Combines 41,549 active real listings, deterministic re-planning, 3D walkthroughs & an open MCP server.', cta: 'Open 3D Studio ↗', href: 'https://eventalogy.com/studio/3d', ext: true },
  { key: 'pitch', pct: 10, color: '#FDE68A', title: 'Pitch & Communication', short: 'Zero-login sandbox + 14 slides', detail: 'Simple Judge View, Technical Trace & public 14-slide Canva pitch deck.', cta: 'Open Pitch Deck ↗', href: 'https://www.canva.com/d/Tt8aBx0_CgeE_GR', ext: true },
];

(function initRubricScorecard() {
  const svg = document.getElementById('rubricDonutSvg');
  const cardsEl = document.getElementById('rubricCards');
  const spotlight = document.getElementById('rubricSpotlight');
  const centerVal = document.getElementById('rubricCenterVal');
  const centerLbl = document.getElementById('rubricCenterLbl');
  if (!svg || !cardsEl) return;

  const r = 84;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  svg.innerHTML = `<circle cx="115" cy="115" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="24" />` +
    RUBRIC_ITEMS.map((item) => {
      const len = (item.pct / 100) * circ;
      const gap = 3;
      const arc = `<circle class="rubric-seg" data-rkey="${item.key}" role="button" tabindex="0" aria-label="Open proof for ${escapeHtml(item.title)} (${item.pct}%)" cx="115" cy="115" r="${r}" fill="none" stroke="${item.color}" stroke-width="24" stroke-dasharray="${(len - gap).toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"><title>${escapeHtml(item.title)} (${item.pct}%) — click to view proof</title></circle>`;
      offset += len;
      return arc;
    }).join('');

  cardsEl.innerHTML = RUBRIC_ITEMS.map((item) => `
    <div class="rubric-card" data-rcard="${item.key}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)} ${item.pct}%">
      <div class="rubric-card-top">
        <span class="rubric-wt" style="color:${item.key === 'pitch' ? '#996515' : item.color};">${item.pct}%</span>
        <span class="rubric-dot" style="background:${item.color};"></span>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.short)}</p>
      <a class="rubric-jump" href="${escapeHtml(item.href)}" ${item.ext ? 'target="_blank" rel="noopener"' : ''} ${item.tab ? `data-jump-tab="${item.tab}"` : ''}>${escapeHtml(item.cta)}${item.ext ? '' : ' ↓'}</a>
    </div>
  `).join('');

  function openRubricTarget(key) {
    const item = RUBRIC_ITEMS.find((x) => x.key === key);
    if (!item) return;
    setRubricFocus(key);
    if (item.ext) {
      window.open(item.href, '_blank', 'noopener');
      return;
    }
    if (item.tab) {
      const targetBtn = document.querySelector(`.tab-btn[data-tab="${item.tab}"]`);
      if (targetBtn) targetBtn.click();
    }
    const targetEl = document.querySelector(item.href);
    if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (item.key === 'safety') {
      const holdBox = document.getElementById('safetyToggle');
      if (holdBox) {
        holdBox.checked = true;
        runWorkflow();
      }
    }
  }

  let activeKey = 'safety';
  function setRubricFocus(key) {
    activeKey = key;
    const item = RUBRIC_ITEMS.find((x) => x.key === key) || RUBRIC_ITEMS[0];
    svg.querySelectorAll('.rubric-seg').forEach((seg) => {
      const hit = seg.dataset.rkey === key;
      seg.setAttribute('stroke-width', hit ? '31' : '24');
      seg.classList.toggle('dim', !hit);
    });
    cardsEl.querySelectorAll('.rubric-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.rcard === key);
    });
    centerVal.textContent = `${item.pct}%`;
    centerLbl.textContent = item.title;
    spotlight.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;font-weight:700;">
        <span style="color:${item.color};">${escapeHtml(item.title)}</span>
        <span style="font-family:ui-monospace,Menlo,monospace;color:#FFFFFF;">${item.pct}%</span>
      </div>
      <p style="font-size:12.5px;color:rgba(255,255,255,0.75);margin-top:6px;line-height:1.45;">${escapeHtml(item.detail)}</p>
      <a class="rubric-spotlight-cta" id="spotlightJump" href="${escapeHtml(item.href)}" ${item.ext ? 'target="_blank" rel="noopener"' : ''}>${escapeHtml(item.cta)}${item.ext ? '' : ' →'}</a>
    `;
    const spotLink = document.getElementById('spotlightJump');
    if (spotLink && !item.ext) {
      spotLink.addEventListener('click', (e) => {
        e.preventDefault();
        openRubricTarget(item.key);
      });
    }
  }

  svg.querySelectorAll('.rubric-seg').forEach((seg) => {
    seg.addEventListener('mouseenter', () => setRubricFocus(seg.dataset.rkey));
    seg.addEventListener('click', () => openRubricTarget(seg.dataset.rkey));
    seg.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRubricTarget(seg.dataset.rkey); }
    });
  });
  cardsEl.querySelectorAll('.rubric-card').forEach((c) => {
    c.addEventListener('mouseenter', () => setRubricFocus(c.dataset.rcard));
    c.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openRubricTarget(c.dataset.rcard);
    });
    c.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRubricTarget(c.dataset.rcard); }
    });
  });
  cardsEl.querySelectorAll('[data-jump-tab]').forEach((a) => {
    a.addEventListener('click', () => {
      const targetBtn = document.querySelector(`.tab-btn[data-tab="${a.dataset.jumpTab}"]`);
      if (targetBtn) targetBtn.click();
    });
  });
  document.querySelectorAll('[data-rjump]').forEach((bar) => {
    bar.addEventListener('click', () => openRubricTarget(bar.dataset.rjump));
  });

  setRubricFocus(activeKey);
})();

// ─── 5-Second Visual Agent Card (13) & Executive Poster BMC (12) ───
const SVG_ICON = {
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>',
  nodes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M10.5 7L6.5 16.5M13.5 7l4 9.5M7.5 19h9"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
  db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c0-1 1.1-1.5 2.5-1.5s2.5.6 2.5 1.7c0 2.3-5 1.7-5 4 0 1.1 1.1 1.8 2.5 1.8s2.5-.6 2.5-1.6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11 4.9M14 11a5 5 0 0 0-7.1 0L4.1 13.8a5 5 0 0 0 7.1 7.1L13 19.1"/></svg>',
};

const AGENT_CARD = [
  { num: '01', cat: 'Core', icon: 'target', big: 'End-to-End Event Plans', sub: 'Venues, partners, budgets, 3D layout & draft RFQs.', chips: ['Plan', 'Check', 'Approve'] },
  { num: '02', cat: 'Trigger', icon: 'bolt', big: 'Chat, WhatsApp or MCP', sub: 'Starts from one brief or mid-run edit.', chips: ['AI Studio', 'WhatsApp', '/mcp'] },
  { num: '03', cat: 'Shape', icon: 'nodes', big: '15-Node Graph', sub: '1 orchestrator + 14 specialists with parallel Send[].', chips: ['LangGraph', 'Firestore State'], dark: true },
  { num: '04', cat: 'Tools', icon: 'cpu', big: 'Multi-Model + OpenCV + MCP', sub: 'OpenRouter (gpt-4o-mini) with Gemini fallback.', chips: ['OpenRouter', 'Gemini', 'Firebase', 'OpenCV', 'Razorpay Test', 'MCP SDK'], span: true },
  { num: '05', cat: 'Data', icon: 'db', big: '41,549 Live Listings', sub: '32,292 venues · 9,257 partners · 212 cities.', chips: ['Sample in sandbox'] },
  { num: '06', cat: 'Safety', icon: 'hand', big: 'Human Sign-Off First', sub: 'Nothing sends or books without explicit approval.', chips: ['interrupt()', 'Safety Hold'] },
  { num: '07', cat: 'Fallback', icon: 'refresh', big: 'Fail-Safe Recovery', sub: 'Auto-switches provider on 429/5xx; rejects bad webhooks.', chips: ['Gemini Retry', 'HTTP 400'] },
  { num: '08', cat: 'Security', icon: 'lock', big: 'Zero-Trust Access', sub: 'Role claims, separated Partner app & IDOR guards.', chips: ['Auth', 'IDOR', 'Audit Logs'] },
  { num: '09', cat: 'Workflow', icon: 'refresh', big: 'Smart Re-Planning', sub: 'Edit guests or city → re-runs only affected steps.', chips: ['Stage Invalidation'] },
  { num: '10', cat: 'Cost', icon: 'coin', big: '$0.015 – $0.15 / plan', sub: 'Blended USD est. (primary LLM ~$0.006–$0.012).', dark: true, costBar: true },
  { num: '11', cat: 'Status', icon: 'check', big: 'Live & Passing Tests', sub: 'Web, 3D Studio, /brand-deck & API fixes live.', chips: ['262/262 Jest'] },
  { num: '12', cat: 'Limits', icon: 'info', big: 'Honest Disclosures', sub: '80–120s live QA latency · test-mode payments · dedupe queued.', chips: ['Transparent'] },
  { num: '13', cat: 'Links', icon: 'link', big: 'Try Every Live Surface', sub: 'Direct links for judges:', span: true, links: [
    ['eventalogy.com', 'https://eventalogy.com'],
    ['3D Studio', 'https://eventalogy.com/studio/3d'],
    ['Brand Deck', 'https://eventalogy.com/brand-deck'],
    ['Canva Pitch Deck', 'https://www.canva.com/d/Tt8aBx0_CgeE_GR'],
  ]},
];

document.getElementById('agentCardGrid').innerHTML = AGENT_CARD.map((c) => `
  <div class="agent-tile ${c.span ? 'span-2' : ''} ${c.dark ? 'dark' : ''}">
    <div class="agent-tile-head">
      <span class="agent-icon-row">
        <span class="agent-icon">${SVG_ICON[c.icon] || ''}</span>
        <span class="agent-num">${escapeHtml(c.num)}</span>
      </span>
      <span class="agent-cat">${escapeHtml(c.cat)}</span>
    </div>
    <div class="agent-big">${escapeHtml(c.big)}</div>
    <p>${escapeHtml(c.sub)}</p>
    ${c.costBar ? `
      <div>
        <div class="mini-cost-bar">
          <div style="width:18%;background:#34D399;"></div>
          <div style="width:52%;background:#D4AF37;"></div>
          <div style="width:30%;background:#996515;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:10px;color:rgba(255,255,255,0.6);margin-top:5px;">
          <span>Primary LLM</span><span>Fallback</span><span>Infra</span>
        </div>
      </div>` : ''}
    ${c.chips ? `<div class="agent-chips">${c.chips.map((t) => `<span class="agent-chip">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
    ${c.links ? `<div class="link-pills">${c.links.map(([lbl, href]) => `<a class="link-pill" href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(lbl)} ↗</a>`).join('')}</div>` : ''}
  </div>
`).join('');

document.getElementById('bizCanvasGrid').innerHTML = `
  <div class="bmc-band-story">
    <div class="bmc-cell gold-top">
      <div class="bmc-kicker"><span>Problem</span><span>01</span></div>
      <div class="bmc-big">15 chats &amp; advance risk</div>
      <p>Quotes break on guest edits; layouts are guessed on-site.</p>
      <div class="bmc-chips"><span class="bmc-chip">WhatsApp chaos</span><span class="bmc-chip">Payment risk</span></div>
    </div>
    <div class="bmc-cell gold-top">
      <div class="bmc-kicker"><span>Opportunity</span><span>02</span></div>
      <div class="bmc-big">India ↔ Dubai events</div>
      <p>Massive fragmented MICE, concert &amp; destination-wedding spend.</p>
      <div class="bmc-chips"><span class="bmc-chip">32,292 venues</span><span class="bmc-chip">212 cities</span></div>
    </div>
    <div class="bmc-cell ink-cell">
      <div class="bmc-kicker"><span>Solution</span><span>03</span></div>
      <div class="bmc-big">One AI workspace, human-approved</div>
      <p>Live matches, code-computed budget, 3D preview &amp; interrupt() sign-off.</p>
      <div class="bmc-vs">
        <span style="color:rgba(255,255,255,0.6);">15 chats</span>
        <span style="color:#D4AF37;">→</span>
        <span style="color:#6EE7B7;">1 clear plan</span>
      </div>
    </div>
  </div>

  <div class="bmc-band-mid">
    <div class="bmc-cell">
      <div class="bmc-kicker"><span>Today</span><span>04</span></div>
      <div class="bmc-big">Manual tools</div>
      <p>Calls, PDFs &amp; spreadsheets.</p>
    </div>
    <div class="bmc-cell">
      <div class="bmc-kicker"><span>Audience</span><span>05</span></div>
      <div class="bmc-big">Two-sided</div>
      <p>Organizers + venues &amp; crews.</p>
    </div>
    <div class="bmc-cell">
      <div class="bmc-kicker"><span>Persona</span><span>06</span></div>
      <div class="bmc-big">200–1,000+ pax</div>
      <p>Teams handling 10–30 RFQs/wk.</p>
    </div>
    <div class="bmc-cell gold-top">
      <div class="bmc-kicker"><span>Our Edge</span><span>07</span></div>
      <div class="bmc-big">Full stack</div>
      <p>LangGraph + 3D + Escrow + MCP.</p>
    </div>
    <div class="bmc-cell">
      <div class="bmc-kicker"><span>Rivals</span><span>08</span></div>
      <div class="bmc-big">Siloed</div>
      <p>Directories or text-only bots.</p>
    </div>
  </div>

  <div class="bmc-band-scale">
    <div class="bmc-cell gold-top">
      <div class="bmc-kicker"><span>Go-To-Market</span><span>09</span></div>
      <div class="bmc-big">India density → Dubai</div>
      <svg class="gtm-curve-svg" viewBox="0 0 280 92" aria-label="Planned rollout phases: M1-3 India, M4-6 Dubai MICE, M7-12 Scale">
        <defs>
          <linearGradient id="gtmGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#D4AF37" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <path d="M16 74 L96 74 L96 50 L184 50 L184 22 L264 22 L264 80 L16 80 Z" fill="url(#gtmGrad)" />
        <path d="M16 74 L96 74 L96 50 L184 50 L184 22 L264 22" fill="none" stroke="#B8860B" stroke-width="2.5" stroke-linejoin="round" />
        <circle cx="56" cy="74" r="4.5" fill="#996515" />
        <circle cx="140" cy="50" r="4.5" fill="#C59B27" />
        <circle cx="224" cy="22" r="5" fill="#141518" stroke="#D4AF37" stroke-width="2" />
        <text x="56" y="64" text-anchor="middle" fill="#18181B" font-size="9.5" font-weight="700" font-family="Outfit, sans-serif">India</text>
        <text x="140" y="40" text-anchor="middle" fill="#18181B" font-size="9.5" font-weight="700" font-family="Outfit, sans-serif">Dubai MICE</text>
        <text x="224" y="13" text-anchor="middle" fill="#18181B" font-size="9.5" font-weight="700" font-family="Outfit, sans-serif">Scale</text>
        <text x="56" y="89" text-anchor="middle" fill="#71717A" font-size="8.5" font-family="monospace">M1–3</text>
        <text x="140" y="89" text-anchor="middle" fill="#71717A" font-size="8.5" font-family="monospace">M4–6</text>
        <text x="224" y="89" text-anchor="middle" fill="#71717A" font-size="8.5" font-family="monospace">M7–12</text>
      </svg>
      <p style="font-size:10.5px;color:var(--text-muted);">Planned rollout phases (illustrative)</p>
    </div>
    <div class="bmc-cell ink-cell">
      <div class="bmc-kicker"><span>Revenue Model</span><span>10</span></div>
      <div class="bmc-big">3 pilot engines · $0 revenue</div>
      <div class="cost-chart-wrap">
        <div style="font-size:10px;color:rgba(255,255,255,0.6);margin-bottom:4px;">Est. Cost / Plan: <strong style="color:#FDE68A;">$0.015 – $0.15</strong></div>
        <div class="mini-cost-bar">
          <div style="width:16%;background:#34D399;" title="Primary LLM ~$0.006-$0.012"></div>
          <div style="width:62%;background:#D4AF37;" title="Fallback buffer ~$0.03-$0.12"></div>
          <div style="width:22%;background:#996515;" title="Cloud Run & Firestore ~$0.005-$0.02"></div>
        </div>
        <div class="cost-legend">
          <span><i class="cost-dot" style="background:#34D399;"></i>LLM</span>
          <span><i class="cost-dot" style="background:#D4AF37;"></i>Fallback</span>
          <span><i class="cost-dot" style="background:#996515;"></i>Infra</span>
        </div>
      </div>
      <p style="font-size:10.5px;color:rgba(255,255,255,0.72);margin:8px 0 4px;">Pilot/model pricing only — $0 revenue to date, 0 active paying users, no customer testimonials claimed. $0.015–$0.15 is modeled cost per plan, not revenue.</p>
      <div class="bmc-chips">
        <span class="bmc-chip">Booking fee</span>
        <span class="bmc-chip">Pro SaaS</span>
        <span class="bmc-chip">Partner tier</span>
      </div>
    </div>
    <div class="bmc-cell">
      <div class="bmc-kicker"><span>Operations</span><span>11</span></div>
      <div class="bmc-big">Audited &amp; fast</div>
      <p>Fallback LLMs, IDOR guards &amp; durable state.</p>
      <div class="bmc-chips"><span class="bmc-chip">262/262 Jest</span><span class="bmc-chip">Fail-closed</span></div>
    </div>
    <div class="bmc-cell">
      <div class="bmc-kicker"><span>Partners</span><span>12</span></div>
      <div class="bmc-big">Core stack</div>
      <div class="bmc-chips">
        <span class="bmc-chip">Cloud Run</span>
        <span class="bmc-chip">Firebase</span>
        <span class="bmc-chip">OpenRouter</span>
        <span class="bmc-chip">Gemini</span>
        <span class="bmc-chip">Razorpay</span>
        <span class="bmc-chip">Vercel</span>
      </div>
    </div>
  </div>
`;

const FAQS = [
  ['Is this sandbox using live AI or sample data?', 'By default it runs a clearly labelled Demo Sandbox over curated sample data so judges get instant, zero-login results. Adding OPENROUTER_API_KEY or GEMINI_API_KEY in Vercel switches summaries to live LLM calls automatically. Live Firestore holds 32,292 active venues, 9,257 active production partners across 212 cities (238 active locations).'],
  ['What makes Eventalogy different from ChatGPT or a directory?', 'A directory only lists phone numbers; a chatbot writes text with no real workflow state. Eventalogy coordinates 15 specialized LangGraph steps, computes budgets in code, re-plans downstream when you change guests or city, and pauses at a human approval gate before anything is sent.'],
  ['Can I export or download the 2D drawings or 3D layout?', 'No — 2D designs and 3D layouts are view-only and not exportable to protect IP and partner quotes. To share with stakeholders or guests, use the generated public 3D Preview link (Walkthrough, Experience Zones & Event-Day Simulation).'],
  ['How are payments handled during judging?', 'Payments and the 25/50/25 milestone releases run strictly in test mode across #demo, the Escrow Curve, Built vs. Planned and this FAQ. No real money moves during judging.'],
  ['Are you claiming revenue, active users or testimonials?', 'No. We explicitly disclose zero fake traction: pilot/model pricing only with $0 revenue collected to date, 0 active paying users and no customer testimonials claimed. The $0.015-$0.15 per-plan figure is a modeled infrastructure cost estimate, not revenue.'],
  ['Are the safety & layout checks a substitute for licensed engineers?', 'No — they are a planning aid only and not a replacement for licensed engineers. They flag capacity, egress, and power thresholds early so teams catch surprises before booking. Always confirm final safety requirements with licensed professionals and the venue.'],
  ['Where are the 3D Event Studio and Partner app?', 'The 3D Event Studio is live at eventalogy.com/studio/3d and the Web Studio at eventalogy.com/studio/index.html. The Partner Portal runs separately with dedicated partner auth so client and vendor accounts never mix.'],
];

// ─── Initialize UI ───
document.getElementById('marqueeTrack').innerHTML = [...PARTNER_LOGOS, ...PARTNER_LOGOS].map((p) => `
  <div class="partner-tile" title="${escapeHtml(p.name)}">
    <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.name)}" />
    <span>${escapeHtml(p.name)}</span>
  </div>
`).join('');

// Rendered directly above in 5-second visual layout
document.getElementById('faqList').innerHTML = FAQS.map(([q, a], i) => `
  <div class="faq-item ${i === 0 ? 'open' : ''}">
    <button type="button" class="faq-q" aria-expanded="${i === 0}">
      <span>${escapeHtml(q)}</span><span class="faq-chev">▾</span>
    </button>
    <div class="faq-a-wrap"><div class="faq-a-inner"><div class="faq-a">${escapeHtml(a)}</div></div></div>
  </div>
`).join('');

document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

// Lightweight Past-Work Carousel + Scope Modal (exact eventalogy.com feel, all 6 real events)
const PAST_EVENTS = [
  {
    title: 'Chhattisgarh Cricket Premier League (CCPL) & CSCS',
    detail: 'Operations, gating, and infrastructure management across large-scale cricket league matchdays.',
    tags: ['Sports league', 'Gating'],
    modalTags: ['Sports league', 'Gating', 'Infrastructure'],
    image: 'assets/past-work/ccpl-cscs.jpg',
    samplePrompt: 'Plan a 1,500-guest stadium sports league matchday in Raipur on 22 Mar 2027 with a ₹25 lakh budget. Need arena setup, AV/LED, hospitality, and coverage.',
  },
  {
    title: 'Raipur Comedy Festival',
    detail: 'Central India\'s biggest comedy festival — on-ground operations and live-show production support.',
    tags: ['Live comedy', 'Production'],
    modalTags: ['Live comedy', 'Production'],
    image: 'assets/past-work/raipur-comedy-festival.jpg',
    samplePrompt: 'Plan a 900-guest live comedy & music festival in Raipur on 18 Apr 2027 with a ₹18 lakh budget. Need venue, stage/AV lighting, catering, and film crew.',
  },
  {
    title: 'E-Summit NIT Raipur & CG Startup Summit 2025',
    detail: 'Campus and startup summits handled from stage planning to delegate experience.',
    tags: ['Campus', 'Summit'],
    modalTags: ['Campus', 'Summit', 'Delegate experience'],
    image: 'assets/past-work/e-summit.jpg',
    samplePrompt: 'Plan a 600-guest university entrepreneurship summit in Raipur on 15 Mar 2027 with a ₹12 lakh budget. Need auditorium, AV/LED, catering, and photography.',
  },
  {
    title: 'ISIE Formula Imperial & Indian Karting Race 2025',
    detail: 'Ground operations for motorsport events, from gating to participant movement.',
    tags: ['Motorsport', 'Operations'],
    modalTags: ['Motorsport', 'Operations', 'Crowd flow'],
    image: 'assets/past-work/formula-imperial.jpg',
    samplePrompt: 'Plan a 1,000-guest outdoor motorsport competition in Mumbai on 10 May 2027 with a ₹28 lakh budget. Need open venue, sound, staging, catering, and film crew.',
  },
  {
    title: 'AI Impact Summit 2026 & AIIMS Raipur programmes',
    detail: 'Institutional programme operations and production execution for flagship summits.',
    tags: ['Institutional', 'AI Summit'],
    modalTags: ['Institutional', 'AI Summit'],
    image: 'assets/past-work/ai-impact-summit.jpg',
    samplePrompt: 'Plan a 350-guest Dubai Corporate AI Summit on 18 Feb 2027 with an AED 220,000 budget. Need venue, AV/LED stage, catering, and photography.',
  },
  {
    title: 'Weddings, sangeets & private celebrations',
    detail: 'Entrance decor, stage and mandap setups, hospitality flow, and on-day coordination.',
    tags: ['Weddings', 'Decor'],
    modalTags: ['Weddings', 'Decor', 'Coordination'],
    image: 'assets/past-work/wedding-setup.jpg',
    samplePrompt: 'Plan a 450-guest destination wedding in Jaipur on 12 Mar 2027 with a ₹30 lakh budget. Need courtyard venue, catering, floral decor, AV, and film.',
  },
];

const expTrack = document.getElementById('expTrack');
const expDots = document.getElementById('expDots');
const expPrev = document.getElementById('expPrev');
const expNext = document.getElementById('expNext');
const eventModal = document.getElementById('eventModal');

expTrack.innerHTML = PAST_EVENTS.map((ev, idx) => `
  <button type="button" class="work-card" data-event-idx="${idx}">
    <div class="work-img-wrap">
      <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.title)}" loading="lazy" />
      <div class="work-img-fade"></div>
      <span class="work-num">${String(idx + 1).padStart(2, '0')}</span>
    </div>
    <div class="work-card-body">
      <h3>${escapeHtml(ev.title)}</h3>
      <p>${escapeHtml(ev.detail)}</p>
      <div class="work-foot">
        <div class="work-tags">${ev.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div>
        <span class="work-scope-hint">View scope ↗</span>
      </div>
    </div>
  </button>
`).join('');

function getExpStepPx() {
  const firstCard = expTrack.querySelector('.work-card');
  return firstCard ? firstCard.getBoundingClientRect().width + 22 : 380;
}

function getExpPageCount() {
  const maxScroll = Math.max(0, expTrack.scrollWidth - expTrack.clientWidth);
  if (maxScroll <= 10) return 1;
  return Math.max(2, Math.min(PAST_EVENTS.length, Math.round(maxScroll / getExpStepPx()) + 1));
}

function renderExpDots() {
  const pages = getExpPageCount();
  const maxScroll = Math.max(1, expTrack.scrollWidth - expTrack.clientWidth);
  const current = Math.min(pages - 1, Math.round((expTrack.scrollLeft / maxScroll) * (pages - 1)));
  expDots.innerHTML = Array.from({ length: pages }, (_, i) => `
    <button type="button" class="carousel-dot ${i === current ? 'active' : ''}" data-dot="${i}" role="tab" aria-selected="${i === current}" aria-label="Show slide ${i + 1}"></button>
  `).join('');
  expDots.querySelectorAll('.carousel-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.dot);
      const target = pages > 1 ? (maxScroll * idx) / (pages - 1) : 0;
      expTrack.scrollTo({ left: target, behavior: 'smooth' });
    });
  });
}

function scrollExpBy(dir) {
  const maxScroll = Math.max(0, expTrack.scrollWidth - expTrack.clientWidth);
  const step = getExpStepPx();
  if (dir > 0 && expTrack.scrollLeft >= maxScroll - 8) {
    expTrack.scrollTo({ left: 0, behavior: 'smooth' });
  } else if (dir < 0 && expTrack.scrollLeft <= 8) {
    expTrack.scrollTo({ left: maxScroll, behavior: 'smooth' });
  } else {
    expTrack.scrollTo({ left: expTrack.scrollLeft + dir * step, behavior: 'smooth' });
  }
}

expPrev.addEventListener('click', () => scrollExpBy(-1));
expNext.addEventListener('click', () => scrollExpBy(1));
let dotRaf = 0;
expTrack.addEventListener('scroll', () => {
  cancelAnimationFrame(dotRaf);
  dotRaf = requestAnimationFrame(renderExpDots);
}, { passive: true });
window.addEventListener('resize', renderExpDots, { passive: true });
renderExpDots();

let expPaused = false;
expTrack.addEventListener('mouseenter', () => { expPaused = true; });
expTrack.addEventListener('mouseleave', () => { expPaused = false; });
expTrack.addEventListener('focusin', () => { expPaused = true; });
expTrack.addEventListener('focusout', () => { expPaused = false; });
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    if (expPaused || document.hidden || eventModal.classList.contains('open')) return;
    scrollExpBy(1);
  }, 5200);
}

function closeEventModal() {
  eventModal.classList.remove('open');
}
expTrack.querySelectorAll('.work-card[data-event-idx]').forEach((card) => {
  card.addEventListener('click', () => {
    const ev = PAST_EVENTS[Number(card.dataset.eventIdx)];
    if (!ev) return;
    document.getElementById('eventModalImg').src = ev.image;
    document.getElementById('eventModalImg').alt = ev.title;
    document.getElementById('eventModalTitle').textContent = ev.title;
    document.getElementById('eventModalDetail').textContent = ev.detail;
    document.getElementById('eventModalTags').innerHTML = ev.modalTags.map((t) => `<span style="background:rgba(20,21,24,0.82);border-color:rgba(212,175,55,0.45);color:#FDE68A;">${escapeHtml(t)}</span>`).join('');
    document.getElementById('eventModalCta').onclick = () => {
      closeEventModal();
      document.getElementById('briefInput').value = ev.samplePrompt;
      document.getElementById('safetyToggle').checked = false;
      runWorkflow();
    };
    eventModal.classList.add('open');
  });
});
document.getElementById('eventModalClose').addEventListener('click', closeEventModal);
eventModal.addEventListener('click', (e) => {
  if (e.target === eventModal) closeEventModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && eventModal.classList.contains('open')) closeEventModal();
});

// Lightweight scroll-reveal + CountUpNumber + Gantt grow-in (matches eventalogy.com MotionPrimitives)
function animateCountUp(el) {
  const target = Number(el.dataset.countup);
  if (!Number.isFinite(target) || target <= 0 || el.dataset.counted) return;
  el.dataset.counted = '1';
  const duration = 1150;
  const start = performance.now();
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const step = (now) => {
    const p = Math.min(1, (now - start) / duration);
    el.textContent = Math.round(target * easeOut(p)).toLocaleString('en-IN');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const revealEls = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reducedMotion) {
  const markVisible = (el) => {
    if (el.classList.contains('in-view')) return;
    el.classList.add('in-view');
    if (el.id === 'ganttList') el.classList.add('gantt-ready');
    el.querySelectorAll('[data-countup]').forEach(animateCountUp);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        markVisible(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });
  revealEls.forEach((el) => io.observe(el));

  const revealCheck = () => {
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      if (!el.classList.contains('in-view') && el.getBoundingClientRect().top < vh + 40) {
        markVisible(el);
        io.unobserve(el);
      }
    });
  };
  window.addEventListener('scroll', revealCheck, { passive: true });
  setTimeout(revealCheck, 120);
} else {
  revealEls.forEach((el) => {
    el.classList.add('in-view');
    if (el.id === 'ganttList') el.classList.add('gantt-ready');
  });
}

// Wire Hero Studio Preview
renderHeroPreview('plan');
setInterval(() => {
  if (!previewAuto || document.hidden) return;
  previewIdx = (previewIdx + 1) % PREVIEW_ORDER.length;
  renderHeroPreview(PREVIEW_ORDER[previewIdx]);
}, 4500);

document.querySelectorAll('.studio-tabs button').forEach((b) => {
  b.addEventListener('click', () => {
    previewAuto = false;
    document.getElementById('previewPauseBtn').textContent = '▶';
    previewIdx = PREVIEW_ORDER.indexOf(b.dataset.preview);
    renderHeroPreview(b.dataset.preview);
  });
});
document.getElementById('previewPauseBtn').addEventListener('click', (e) => {
  previewAuto = !previewAuto;
  e.currentTarget.textContent = previewAuto ? '❚❚' : '▶';
});

// Wire Gantt & Escrow
renderGantt();
renderEscrowCallout(1);
document.querySelectorAll('.escrow-node').forEach((node) => {
  node.addEventListener('click', () => renderEscrowCallout(Number(node.dataset.idx)));
});

// Wire Sandbox controls
document.getElementById('runBtn').addEventListener('click', () => runWorkflow());
document.querySelectorAll('.preset-btn').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.preset-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    if (b.dataset.type) document.getElementById('reqType').value = b.dataset.type;
    if (b.dataset.city) document.getElementById('reqCity').value = b.dataset.city;
    if (b.dataset.date) document.getElementById('reqDate').value = b.dataset.date;
    if (b.dataset.guests) document.getElementById('reqGuests').value = b.dataset.guests;
    if (b.dataset.budget) document.getElementById('reqBudget').value = b.dataset.budget;
    if (b.dataset.cur) {
      currentCurrency = b.dataset.cur;
      document.querySelectorAll('.currency-switch button').forEach((x) => x.classList.toggle('active', x.dataset.cur === currentCurrency));
    }
    document.getElementById('briefInput').value = b.dataset.prompt;
    document.getElementById('safetyToggle').checked = false;
    layoutFinalized = false;
    layoutMode = 'host';
    runWorkflow();
  });
});
document.querySelectorAll('.currency-switch button').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.currency-switch button').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    currentCurrency = btn.dataset.cur;
    if (lastResponse) renderResult(lastResponse, 99);
  });
});
document.querySelectorAll('.view-switch button').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-switch button').forEach((x) => {
      x.classList.remove('active');
      x.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    currentView = btn.dataset.view;
    if (lastResponse) renderResult(lastResponse, 99);
  });
});
function moveDetailsPill(activeBtn) {
  const pill = document.getElementById('detailsTabPill');
  if (!pill || !activeBtn) return;
  pill.style.width = `${activeBtn.offsetWidth}px`;
  pill.style.transform = `translateX(${activeBtn.offsetLeft - 5}px)`;
}
const initialDetailBtn = document.querySelector('.tab-btn.active');
if (initialDetailBtn) {
  requestAnimationFrame(() => moveDetailsPill(initialDetailBtn));
  window.addEventListener('resize', () => moveDetailsPill(document.querySelector('.tab-btn.active')), { passive: true });
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((x) => {
      x.classList.remove('active');
      x.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-pane').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    moveDetailsPill(btn);
    const pane = document.getElementById(btn.dataset.tab);
    pane.classList.add('active');
    pane.classList.remove('soft-fade');
    void pane.offsetWidth;
    pane.classList.add('soft-fade');
  });
});

// Mobile menu & scroll progress bar
const navToggle = document.getElementById('navToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
navToggle.addEventListener('click', () => {
  const open = mobileDrawer.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.textContent = open ? '✕' : '☰';
});
mobileDrawer.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = '☰';
  });
});

window.addEventListener('scroll', () => {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  document.getElementById('progressRail').style.transform = `scaleX(${pct})`;
}, { passive: true });
