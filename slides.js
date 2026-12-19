/* ================================================
   YCI PRESENTATION — ALL 20 SLIDES
   slides.js — Professional Edition (No emojis / No AI generic symbols)
   Fully mobile responsive + Vector SVG Icon System
   ================================================ */

const YCI_ICONS = {
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><rect x="4" y="4" width="16" height="16" rx="2.5"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  trendingUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="9"/><path d="M12 6v12M15 9.5H10a2.5 2.5 0 0 0 0 5h4a2.5 2.5 0 0 1 0 5H8"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="22" x2="9" y2="18"/><line x1="15" y1="22" x2="15" y2="18"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><rect x="2" y="7" width="20" height="14" rx="2.5"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  messageSquare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><rect x="3" y="4" width="18" height="18" rx="2.5"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
  bookOpen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  barChart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>`,
  landmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><line x1="2" y1="22" x2="22" y2="22"/><line x1="12" y1="2" x2="20" y2="7"/><line x1="12" y1="2" x2="4" y2="7"/><line x1="4" y1="7" x2="20" y2="7"/><line x1="6" y1="11" x2="6" y2="18"/><line x1="10" y1="11" x2="10" y2="18"/><line x1="14" y1="11" x2="14" y2="18"/><line x1="18" y1="11" x2="18" y2="18"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  handshake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M11 15h2"/><path d="M7 15h0.01"/><path d="M16 15h0.01"/><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9h8"/><path d="M8 12h8"/></svg>`,
  graduation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polyline points="9 18 15 12 9 6"/></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polyline points="6 9 12 15 18 9"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full"><polyline points="20 6 9 17 4 12"/></svg>`
};

function icon(name, customClass = 'w-4 h-4') {
  const svg = YCI_ICONS[name] || YCI_ICONS.box;
  return `<span class="inline-flex items-center justify-center flex-shrink-0 ${customClass}" aria-hidden="true">${svg}</span>`;
}

const YCI_SLIDES = [

  /* ============================================
     SLIDE 01 — COVER
  ============================================ */
  {
    id: 'cover',
    title: 'Youth Community of India',
    shortTitle: 'Cover',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner justify-between relative" style="background:linear-gradient(135deg,#151515 60%,#1c1208 100%)">
        <svg class="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 1000 562" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="400" x2="250" y2="200" stroke="#FF6B2C" stroke-width="0.8"/>
          <line x1="250" y1="200" x2="450" y2="300" stroke="#FF6B2C" stroke-width="0.8"/>
          <line x1="450" y1="300" x2="650" y2="100" stroke="#FF6B2C" stroke-width="0.8"/>
          <line x1="650" y1="100" x2="850" y2="250" stroke="#FF6B2C" stroke-width="0.8"/>
          <line x1="850" y1="250" x2="1000" y2="150" stroke="#FF6B2C" stroke-width="0.8"/>
          <line x1="100" y1="500" x2="350" y2="350" stroke="#FF6B2C" stroke-width="0.5"/>
          <line x1="350" y1="350" x2="550" y2="450" stroke="#FF6B2C" stroke-width="0.5"/>
          <line x1="550" y1="450" x2="750" y2="300" stroke="#FF6B2C" stroke-width="0.5"/>
          <line x1="750" y1="300" x2="950" y2="400" stroke="#FF6B2C" stroke-width="0.5"/>
          <circle cx="250" cy="200" r="4" fill="#FF6B2C"/>
          <circle cx="450" cy="300" r="3" fill="#FF6B2C"/>
          <circle cx="650" cy="100" r="5" fill="#FF6B2C"/>
          <circle cx="850" cy="250" r="3" fill="#FF6B2C"/>
          <circle cx="0" cy="400" r="4" fill="#FF6B2C" opacity="0.5"/>
          <circle cx="350" cy="350" r="3" fill="#FF6B2C" opacity="0.4"/>
          <circle cx="550" cy="450" r="4" fill="#FF6B2C" opacity="0.4"/>
          <circle cx="750" cy="300" r="3" fill="#FF6B2C" opacity="0.5"/>
        </svg>

        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg border border-[#FF6B2C]/40 flex items-center justify-center bg-[#FF6B2C]/10 text-[#FF6B2C]">
              ${icon('box', 'w-4 h-4')}
            </div>
            <span class="text-white/60 text-xs font-semibold tracking-widest uppercase">Youth Community of India</span>
          </div>
          <span class="text-white/40 text-[10px] tracking-widest uppercase border border-white/10 rounded px-3 py-1 font-semibold">Vision &amp; Partnership Deck</span>
        </div>

        <div class="flex flex-col md:flex-row items-start md:items-end gap-6 md:gap-12 flex-1 py-6 md:py-0 justify-end">
          <div class="flex-1 animate-up">
            <div class="mb-3 md:mb-5">
              <div class="text-[#FF6B2C] font-black tracking-tight leading-none" style="font-size:clamp(48px,9vw,120px);line-height:0.9">
                YCI
              </div>
            </div>
            <div class="text-white/95 font-bold leading-tight mb-3" style="font-size:clamp(20px,3.2vw,44px)">
              From Learning Skills<br/>to <span style="color:#FF6B2C">Creating Opportunities.</span>
            </div>
            <p class="text-white/55 font-normal leading-relaxed max-w-xl" style="font-size:clamp(12px,1.35vw,16px)">
              A structured community where students build real products, learn how business actually works, and unlock opportunities before they graduate.
            </p>

            <div class="flex flex-wrap gap-2 mt-5">
              <span class="text-[9.5px] font-bold tracking-wider uppercase text-white/70 border border-white/15 rounded-md px-3 py-1.5 bg-white/5">Build Real Things</span>
              <span class="text-[9.5px] font-bold tracking-wider uppercase text-[#FF6B2C] border border-[#FF6B2C]/35 rounded-md px-3 py-1.5 bg-[#FF6B2C]/10">Learn From Practitioners</span>
              <span class="text-[9.5px] font-bold tracking-wider uppercase text-white/70 border border-white/15 rounded-md px-3 py-1.5 bg-white/5">Create Proven Outcomes</span>
            </div>
          </div>

          <div class="animate-up delay-2 flex-shrink-0 hidden md:flex flex-col text-right">
            <div class="text-white/10 font-black tracking-tight select-none" style="font-size:clamp(14px,1.8vw,20px);writing-mode:vertical-rl;letter-spacing:0.35em">
              YOUTH &nbsp; COMMUNITY &nbsp; OF &nbsp; INDIA
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between border-t border-white/10 pt-4">
          <div class="flex items-center gap-3">
            <div class="text-[#FF6B2C] font-black text-sm tracking-wider">OPPORTUNITY LAB</div>
            <span class="text-white/30 text-xs hidden sm:inline">·</span>
            <span class="text-white/40 text-[10px] hidden sm:inline tracking-wider uppercase">Pilot Initiative</span>
          </div>
          <div class="text-white/30 text-[9.5px] tracking-wider uppercase font-medium">Build · Learn · Validate · Progress</div>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 02 — THE REAL PROBLEM
  ============================================ */
  {
    id: 'problem',
    title: 'The Real Problem',
    shortTitle: 'The Gap',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up" style="color:#FF6B2C">The Gap</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(18px,2.8vw,36px)">
          Students are learning.<br/>But are they getting the chance to <span style="color:#FF6B2C">prove what they know?</span>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 flex-1 animate-up delay-2">
          <!-- Left: what students CAN access -->
          <div class="compare-col" style="background:#fff;border:1px solid #EAE6E2">
            <div class="flex items-center justify-between mb-3 pb-3 border-b border-[#EAE6E2]">
              <div class="text-[10px] font-bold tracking-widest uppercase text-[#777]">What Students Can Access</div>
              <span class="text-[9px] font-semibold text-[#888] bg-black/5 px-2 py-0.5 rounded">High Supply</span>
            </div>
            <div class="flex flex-col gap-2.5">
              ${[
                'Online courses & video tutorials',
                'AI developer platforms & APIs',
                'Certificates & completion badges',
                'Weekend hackathons & campus workshops',
                'Student tech clubs & chat groups',
                'Simulated practice assignments'
              ].map(item => `
                <div class="flex items-center gap-2.5">
                  <div class="w-2 h-2 rounded-full bg-[#ccc] flex-shrink-0"></div>
                  <span style="font-size:clamp(11px,1.15vw,14px);color:#555">${item}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Right: what is harder -->
          <div class="compare-col" style="background:#FFF1E8;border:1px solid #FFD2BB">
            <div class="flex items-center justify-between mb-3 pb-3 border-b border-[#FFD2BB]">
              <div class="text-[10px] font-bold tracking-widest uppercase text-[#FF6B2C]">What Is Often Harder To Access</div>
              <span class="text-[9px] font-semibold text-[#FF6B2C] bg-[#FF6B2C]/15 px-2 py-0.5 rounded">High Value</span>
            </div>
            <div class="flex flex-col gap-2.5">
              ${[
                ['Real users to build for','Working on problems for actual people with genuine stakes'],
                ['Real-world responsibility','Owning a deliverable end-to-end under real constraints'],
                ['Consistent mentorship','Getting regular architectural and strategic feedback'],
                ['Client communication','Scoping requirements, setting expectations, and demoing'],
                ['Business mechanics','Understanding margins, unit economics, and value delivery'],
                ['Evidence of practical ability','Demonstrable proof of work beyond conventional resumes'],
              ].map(([title, desc]) => `
                <div class="flex items-start gap-2.5">
                  <div class="w-2 h-2 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                  <div>
                    <div style="font-size:clamp(11px,1.15vw,14px);font-weight:700;color:#171717">${title}</div>
                    <div class="hide-mobile" style="font-size:clamp(8.5px,0.9vw,11.5px);color:#777">${desc}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <p class="animate-up delay-3 mt-4 text-[#888] italic" style="font-size:clamp(9.5px,1vw,12px)">
          Note: Many colleges and courses provide valuable foundations. YCI aims to bridge the gap between classroom theory and real execution.
        </p>
      </div>
    `
  },

  /* ============================================
     SLIDE 03 — THE OPPORTUNITY GAP
  ============================================ */
  {
    id: 'opportunity-gap',
    title: 'The Opportunity Gap',
    shortTitle: 'Missing Link',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner justify-between" style="background:#151515">
        <div class="section-label animate-up" style="color:#FF6B2C">The Opportunity</div>
        <h2 class="animate-up delay-1 font-bold text-white leading-tight" style="font-size:clamp(18px,2.8vw,36px)">
          The missing link is not just knowledge.<br/>It's the <span style="color:#FF6B2C">experience of doing the work.</span>
        </h2>

        <!-- 3-stage diagram -->
        <div class="flex-1 flex items-center justify-center animate-up delay-2 py-4">
          <div class="w-full max-w-3xl">
            <div class="flex flex-col md:flex-row items-stretch gap-2 md:gap-0">
              ${[
                { num:'01', label:'LEARN', title:'Understand', desc:'Concepts, tools, and technical fundamentals — the foundational knowledge.' },
                { num:'02', label:'BUILD', title:'Apply', desc:'Take knowledge and solve a real problem with genuine users and technical constraints.' },
                { num:'03', label:'PROVE', title:'Demonstrate', desc:'Show measurable results through user feedback, running code, and documented metrics.' },
              ].map((s, i) => `
                <div class="flex flex-col md:flex-row items-stretch flex-1">
                  <div class="flex flex-col items-center gap-2.5 text-center flex-1 px-4 py-5 rounded-xl border ${i===1?'border-[#FF6B2C]/40 bg-[#FF6B2C]/10':'border-white/10 bg-white/5'}">
                    <div class="text-[#FF6B2C] text-[10px] font-bold tracking-widest uppercase">Stage ${s.num}</div>
                    <div class="font-black text-white" style="font-size:clamp(24px,3.8vw,48px);line-height:1">${s.label}</div>
                    <div class="text-white/80 font-bold" style="font-size:clamp(11px,1.15vw,14px)">${s.title}</div>
                    <div class="text-white/45 leading-relaxed" style="font-size:clamp(9.5px,0.95vw,12px)">${s.desc}</div>
                    ${i===1 ? '<div class="mt-2 px-3 py-1 bg-[#FF6B2C]/20 border border-[#FF6B2C]/40 rounded text-[9px] font-bold text-[#FF6B2C] uppercase tracking-wider">YCI Core Focus</div>' : ''}
                  </div>
                  ${i < 2 ? `
                    <div class="flex items-center justify-center py-1 md:py-0 md:px-2 text-[#FF6B2C] flex-shrink-0">
                      <span class="hidden md:inline">${icon('chevronRight', 'w-5 h-5')}</span>
                      <span class="inline md:hidden">${icon('chevronDown', 'w-4 h-4')}</span>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>

            <div class="mt-6 flex items-center gap-3">
              <div class="flex-1 h-px bg-[#FF6B2C]/25"></div>
              <div class="text-[9.5px] font-bold tracking-widest uppercase text-[#FF6B2C] px-4 py-2 border border-[#FF6B2C]/35 rounded-full bg-[#FF6B2C]/10">
                YCI Connects Knowledge to Demonstration
              </div>
              <div class="flex-1 h-px bg-[#FF6B2C]/25"></div>
            </div>
          </div>
        </div>

        <p class="animate-up delay-3 text-white/45 italic" style="font-size:clamp(9.5px,1vw,12px)">
          "YCI is designed to make practical, portfolio-grade experience accessible to every aspiring builder before graduation."
        </p>
      </div>
    `
  },

  /* ============================================
     SLIDE 04 — THE YCI VISION
  ============================================ */
  {
    id: 'vision',
    title: 'The YCI Vision',
    shortTitle: 'Vision',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">Our Vision</div>
        <h2 class="animate-up delay-1 font-black text-[#171717] leading-tight mb-2" style="font-size:clamp(17px,2.6vw,34px)">
          "A generation that doesn't wait until graduation<br/>to start <span style="color:#FF6B2C">creating value.</span>"
        </h2>
        <p class="animate-up delay-2 text-[#666] leading-relaxed mb-4" style="font-size:clamp(10.5px,1.2vw,15px);max-width:700px">
          Help young people turn raw skills into demonstrable capability, working products, dependable relationships, and concrete career or startup opportunities.
        </p>

        <!-- 4 outcomes -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 flex-1 animate-up delay-3">
          ${[
            { icon:'zap', title:'Confidence Through Execution', desc:'Students gain confidence by completing real tasks with real stakes — not just passive courses.' },
            { icon:'terminal', title:'Skills Through Real Projects', desc:'Deep, applicable engineering and product skills emerge from solving actual problems.' },
            { icon:'users', title:'Networks Through Contribution', desc:'Relationships built through joint work and contribution outlast casual networking.' },
            { icon:'trendingUp', title:'Opportunities Through Ability', desc:'Demonstrated work opens direct doors to internships, freelance projects, and co-founders.' },
          ].map(o => `
            <div class="flex flex-col gap-2 p-4 rounded-xl border border-[#EAE6E2] bg-[#FAF9F6] hover:border-[#FF6B2C]/50 hover:shadow-md transition-all duration-200">
              <div class="w-9 h-9 rounded-lg bg-[#FF6B2C]/10 text-[#FF6B2C] flex items-center justify-center flex-shrink-0">
                ${icon(o.icon, 'w-4 h-4')}
              </div>
              <div class="font-bold text-[#171717] mt-1" style="font-size:clamp(11.5px,1.25vw,15px)">${o.title}</div>
              <div class="text-[#666] leading-relaxed" style="font-size:clamp(9.5px,0.95vw,12px)">${o.desc}</div>
            </div>
          `).join('')}
        </div>

        <div class="animate-up delay-4 mt-3 flex items-center gap-3 p-3 rounded-xl" style="background:#FFF1E8;border:1px solid #FFD2BB">
          <div class="w-8 h-8 rounded-lg bg-[#FF6B2C] flex items-center justify-center text-white flex-shrink-0">
            ${icon('compass', 'w-4 h-4')}
          </div>
          <p class="font-bold italic text-[#171717]" style="font-size:clamp(10px,1.15vw,13.5px)">
            "Build while you learn. Explore while you study. Create value before you graduate."
          </p>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 05 — WHAT YCI ACTUALLY IS
  ============================================ */
  {
    id: 'model',
    title: 'What YCI Actually Is',
    shortTitle: 'Our Model',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up">Our Architecture</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.5vw,32px)">
          More than a club.<br/>A <span style="color:#FF6B2C">structured pathway from learning to opportunity.</span>
        </h2>

        <div class="flex-1 flex flex-col gap-3 animate-up delay-2">
          ${[
            {
              num:'01', label:'COMMUNITY', sub:'The Foundation',
              bg:'#fff', border:'#EAE6E2', icon:'users',
              items:['Peer builder network','Campus chapters & shared spaces','Open workshops & discussions','Community events'],
              outcome:'Belonging, inspiration, and shared builder identity.'
            },
            {
              num:'02', label:'FELLOWSHIP', sub:'The Core Engine',
              bg:'#FFF1E8', border:'#FFD2BB', icon:'wrench',
              items:['Structured project sprints','Industry mentor feedback','Weekly milestone reviews','Demo Day presentation'],
              outcome:'Practical deliverables and a portfolio of verified work.'
            },
            {
              num:'03', label:'OPPORTUNITY NETWORK', sub:'Outcome Pathways',
              bg:'#1E1E1E', border:'#333', icon:'trendingUp',
              items:['Real client problem statements','Direct founder introductions','Portfolio reviews by senior leads','Internships, contracts & venture tracks'],
              outcome:'Access to tangible career and founder opportunities.',
              dark:true
            },
          ].map(layer => `
            <div class="flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-xl transition-all duration-200" style="background:${layer.bg};border:1px solid ${layer.border}">
              <div class="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm" style="background:${layer.dark?'#FF6B2C':'rgba(255,107,44,0.12)'};color:${layer.dark?'#fff':'#FF6B2C'}">
                ${icon(layer.icon, 'w-5 h-5')}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-baseline gap-2 flex-wrap">
                  <span class="font-black text-xs tracking-wider uppercase ${layer.dark?'text-white':'text-[#171717]'}">${layer.label}</span>
                  <span class="text-[10px] font-medium ${layer.dark?'text-white/60':'text-[#888]'}">· ${layer.sub}</span>
                </div>
                <div class="flex flex-wrap gap-1.5 mt-2">
                  ${layer.items.map(it => `
                    <span class="text-[9.5px] px-2 py-0.5 rounded font-medium" style="background:${layer.dark?'rgba(255,255,255,0.08)':'rgba(0,0,0,0.04)'};color:${layer.dark?'rgba(255,255,255,0.85)':'#555'}">${it}</span>
                  `).join('')}
                </div>
                <div class="mt-2 text-[10px] font-bold ${layer.dark?'text-[#FF6B2C]':'text-[#FF6B2C]'}">Outcome: ${layer.outcome}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <p class="animate-up delay-4 mt-3 text-[#888] text-[9.5px] italic">
          These tiers work together: community provides scale, fellowship provides rigorous execution, and the opportunity network unlocks outcomes.
        </p>
      </div>
    `
  },

  /* ============================================
     SLIDE 06 — SIX PILLARS
  ============================================ */
  {
    id: 'pillars',
    title: 'Six Pillars of YCI',
    shortTitle: 'Six Pillars',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">Our Value</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Six ways we help students become <span style="color:#FF6B2C">capable builders.</span>
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 flex-1 animate-up delay-2">
          ${[
            { n:'01', title:'Build For Real Users', icon:'box',
              desc:'Students tackle scoped problems sourced from businesses, startups, NGOs, and communities.',
              outcome:'Working code, real feedback, and a published case study.' },
            { n:'02', title:'First Real-World Experience', icon:'clipboard',
              desc:'Requirements gathering, stakeholder communication, planning, testing, and delivery.',
              outcome:'Direct experience students can articulate in technical interviews.' },
            { n:'03', title:'Personal Mentorship', icon:'compass',
              desc:'Small student pods receive recurring reviews from senior engineers and founders.',
              outcome:'Accountability, course corrections, and actionable growth.' },
            { n:'04', title:'Learn to Earn', icon:'spark',
              desc:'Problem discovery, proposal framing, pricing models, and understanding business economics.',
              outcome:'Preparation to pursue real-world paid projects.' },
            { n:'05', title:'Action-Based Networking', icon:'globe',
              desc:'Build durable relationships through collaborative sprints, peer reviews, and code demos.',
              outcome:'A professional network built on shared contribution.' },
            { n:'06', title:'Proof of Ability', icon:'folder',
              desc:'Document technical architecture, git history, user tests, and individual contributions.',
              outcome:'A verified portfolio that proves what a student can build.' },
          ].map(p => `
            <div class="pillar-card flex flex-col gap-2">
              <div class="flex items-center justify-between mb-1">
                <span class="font-black text-[#FF6B2C] text-[10px] tracking-wider uppercase">Pillar ${p.n}</span>
                <div class="w-7 h-7 rounded-md bg-[#FF6B2C]/10 text-[#FF6B2C] flex items-center justify-center">
                  ${icon(p.icon, 'w-3.5 h-3.5')}
                </div>
              </div>
              <div class="font-bold text-[#171717]" style="font-size:clamp(11.5px,1.2vw,15px)">${p.title}</div>
              <div class="text-[#666] leading-relaxed flex-1" style="font-size:clamp(9.5px,0.95vw,12px)">${p.desc}</div>
              <div class="mt-1 pt-2 border-t border-[#EAE6E2] text-[9.5px] font-bold text-[#FF6B2C]">${p.outcome}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 07 — YCI OPPORTUNITY LAB
  ============================================ */
  {
    id: 'opportunity-lab',
    title: 'YCI Opportunity Lab',
    shortTitle: 'Opportunity Lab',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner" style="background:#151515">
        <div class="flex items-center justify-between">
          <div class="section-label animate-up">Flagship Initiative</div>
          <div class="text-[9.5px] font-bold tracking-widest text-[#FF6B2C]/60 uppercase">The Opportunity Lab</div>
        </div>
        <h2 class="animate-up delay-1 font-bold text-white leading-tight mb-2" style="font-size:clamp(18px,2.8vw,38px)">
          Introducing the <span style="color:#FF6B2C">YCI Opportunity Lab.</span>
        </h2>
        <p class="animate-up delay-2 text-white/55 mb-4 max-w-xl" style="font-size:clamp(11px,1.2vw,15px)">
          A structured laboratory where students discover meaningful problems, architect solutions, validate with real users, and graduate with tangible proof.
        </p>

        <!-- Cycle diagram -->
        <div class="flex-1 flex items-center justify-center animate-up delay-3">
          <div class="w-full">
            <div class="lab-cycle">
              ${[
                { num:'01', label:'DISCOVER', desc:'Research real problem spaces and understand user needs.' },
                { num:'02', label:'LEARN', desc:'Acquire specialized technical skills required to build the solution.' },
                { num:'03', label:'BUILD', desc:'Architect and develop a functional, testable application.' },
                { num:'04', label:'VALIDATE', desc:'Test with users and measure actual feedback against hypotheses.' },
                { num:'05', label:'DELIVER', desc:'Document code, conduct security review, and deploy live.' },
                { num:'06', label:'PROGRESS', desc:'Leverage demonstrated results to unlock internships or clients.' },
              ].map((s, i) => `
                <div class="flex items-center">
                  <div class="lab-step">
                    <div class="lab-step-circle" style="${i===2?'background:#FF6B2C;color:#fff;border-color:#FF6B2C':''}">
                      ${s.label}
                    </div>
                    <div class="lab-step-desc">${s.desc}</div>
                  </div>
                  ${i < 5 ? '<div class="lab-arrow font-mono">→</div>' : ''}
                </div>
              `).join('')}
            </div>

            <div class="flex items-center gap-3 mt-6">
              <div class="flex-1 h-px bg-[#FF6B2C]/25"></div>
              <div class="text-[9.5px] font-bold tracking-widest uppercase text-[#FF6B2C] px-4 py-2 border border-[#FF6B2C]/35 rounded-full bg-[#FF6B2C]/10 flex-shrink-0">
                End-to-End Execution Cycle
              </div>
              <div class="flex-1 h-px bg-[#FF6B2C]/25"></div>
            </div>
          </div>
        </div>

        <p class="animate-up delay-4 text-white/40 italic mt-3" style="font-size:clamp(9.5px,1vw,12px)">
          "Not another course to passively complete. A structured framework to <strong class='text-white/80'>learn through direct execution.</strong>"
        </p>
      </div>
    `
  },

  /* ============================================
     SLIDE 08 — WHAT MAKES IT DIFFERENT
  ============================================ */
  {
    id: 'differentiation',
    title: 'What Makes It Different',
    shortTitle: 'Differentiation',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up">Our Differentiation</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.5vw,34px)">
          The goal isn't to finish a curriculum.<br/>It's to produce <span style="color:#FF6B2C">verifiable evidence of capability.</span>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 flex-1 animate-up delay-2">
          <div class="compare-col" style="background:#fff;border:1px solid #EAE6E2">
            <div class="text-[10px] font-bold tracking-widest uppercase text-[#888] mb-3 pb-3 border-b border-[#EAE6E2]">
              Traditional Student Experience
            </div>
            ${[
              'Theoretical knowledge and syntax tutorials',
              'Isolated coding exercises without real users',
              'Certificates that signal completion, not ability',
              'Fictional classroom projects with no stakes',
              'One-off hackathons without ongoing iteration',
              'Generic resumes with unverified bullet points'
            ].map(item => `
              <div class="flex items-center gap-2 py-1.5">
                <div class="w-1.5 h-1.5 rounded-full bg-[#ccc] flex-shrink-0"></div>
                <span style="font-size:clamp(10.5px,1.15vw,13.5px);color:#666">${item}</span>
              </div>
            `).join('')}
          </div>

          <div class="compare-col" style="background:#FFF1E8;border:1px solid #FFD2BB">
            <div class="text-[10px] font-bold tracking-widest uppercase text-[#FF6B2C] mb-3 pb-3 border-b border-[#FFD2BB]">
              What YCI Opportunity Lab Delivers
            </div>
            ${[
              'Problem discovery with actual stakeholders',
              'Full-stack applications deployed to production',
              'Architectural and code reviews from practitioners',
              'Iterative improvements driven by user analytics',
              'Clear understanding of product delivery economics',
              'Published project case studies with verified contributions',
              'Direct introduction to hiring managers and co-founders'
            ].map(item => `
              <div class="flex items-center gap-2 py-1.5">
                <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C] flex-shrink-0"></div>
                <span style="font-size:clamp(10.5px,1.15vw,13.5px);font-weight:600;color:#171717">${item}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="animate-up delay-3 mt-3 p-3 rounded-xl text-center" style="background:#171717;border:1px solid #333">
          <p class="text-white/80 italic" style="font-size:clamp(9.5px,1.1vw,13px)">
            "YCI does not compete with university education — it <strong class='text-white'>amplifies</strong> it with structured execution and accountability."
          </p>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 09 — FOUR PATHWAYS
  ============================================ */
  {
    id: 'pathways',
    title: 'Four Builder Pathways',
    shortTitle: 'Pathways',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">Specialized Tracks</div>
        <div class="flex items-baseline justify-between flex-wrap gap-2 mb-3">
          <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight" style="font-size:clamp(17px,2.4vw,32px)">
            Not every student wants to be a founder.<br/>YCI supports <span style="color:#FF6B2C">multiple career ambitions.</span>
          </h2>
          <span class="animate-up delay-2 text-[10px] text-[#888] italic">Students select one pathway per fellowship sprint.</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 animate-up delay-2">
          ${[
            {
              num:'01', icon:'cpu', title:'AI Systems Builder', color:'#FF6B2C',
              explores:['LLM integrations & API workflows','Retrieval-Augmented Generation (RAG)','AI agents & automation pipelines','Evaluation, latency & safety testing'],
              output:'A deployed AI web application with benchmarks, user test reports, and live demo.'
            },
            {
              num:'02', icon:'building', title:'Agency & Freelance', color:'#E85D20',
              explores:['Scoping client requirements','Packaged service definition','Proposals, contracts & pricing','Client management & delivery'],
              output:'A defined service package, sample client proposal, pricing deck, and live delivery pilot.'
            },
            {
              num:'03', icon:'trendingUp', title:'Startup Founder', color:'#D44E1A',
              explores:['Customer discovery interviews','Minimum Viable Product (MVP) build','Distribution & go-to-market testing','Unit economics & retention metrics'],
              output:'A tested MVP with documented user interviews, traction metrics, and pitch deck.'
            },
            {
              num:'04', icon:'briefcase', title:'Career & Industry', color:'#C04315',
              explores:['Production code standards & CI/CD','System design & architecture basics','Portfolio documentation & GitHub audit','Technical interview presentation'],
              output:'A production-grade portfolio project with comprehensive documentation and mock interview review.'
            },
          ].map(p => `
            <div class="pathway-card flex flex-col gap-2">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style="background:${p.color}15;color:${p.color}">
                  ${icon(p.icon, 'w-4 h-4')}
                </div>
                <div>
                  <div class="text-[9px] font-bold tracking-widest uppercase" style="color:${p.color}">Pathway ${p.num}</div>
                  <div class="font-bold text-[#171717]" style="font-size:clamp(11.5px,1.25vw,15.5px)">${p.title}</div>
                </div>
              </div>
              <div class="text-[9px] font-bold tracking-widest uppercase text-[#888] mt-1">Core Modules</div>
              <div class="flex flex-col gap-1 flex-1">
                ${p.explores.map(e => `
                  <div class="flex items-start gap-1.5">
                    <div class="w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0" style="background:${p.color}"></div>
                    <span style="font-size:clamp(8.5px,0.9vw,11.5px);color:#555">${e}</span>
                  </div>
                `).join('')}
              </div>
              <div class="mt-2 pt-2 border-t border-[#EAE6E2]">
                <div class="text-[9px] font-bold uppercase tracking-wider mb-0.5" style="color:${p.color}">Deliverable</div>
                <div class="text-[#666]" style="font-size:clamp(8px,0.85vw,11px)">${p.output}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 10 — YCI PROJECT EXCHANGE
  ============================================ */
  {
    id: 'project-exchange',
    title: 'YCI Project Exchange',
    shortTitle: 'Project Exchange',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner" style="background:#151515">
        <div class="section-label animate-up">Real Projects</div>
        <h2 class="animate-up delay-1 font-bold text-white leading-tight mb-4" style="font-size:clamp(17px,2.5vw,34px)">
          Bringing <span style="color:#FF6B2C">real business challenges</span> into the student lab.
        </h2>

        <div class="flex-1 flex flex-col lg:flex-row gap-4 animate-up delay-2">
          <!-- Flow -->
          <div class="flex-1 flex flex-col gap-2 justify-center">
            ${[
              { label:'INDUSTRY PARTNERS / FOUNDERS / NGOS', desc:'Submit a practical, scoped challenge with clear acceptance criteria', icon:'building', bg:'rgba(255,255,255,0.04)' },
              { label:'YCI PROJECT VETTING', desc:'Review technical feasibility, student suitability, and IP protections', icon:'search', bg:'rgba(255,107,44,0.1)', highlight:true },
              { label:'STUDENT FELLOW TEAMS', desc:'Form dedicated 3–4 person pods guided by a technical mentor', icon:'users', bg:'rgba(255,255,255,0.04)' },
              { label:'SPRINT DELIVERY', desc:'Build, test, deploy, and document production-ready solutions', icon:'send', bg:'rgba(255,255,255,0.04)' },
              { label:'PARTNER REVIEW & SHOWCASE', desc:'Conduct live demonstrations and evaluate future collaboration or hiring', icon:'messageSquare', bg:'rgba(255,255,255,0.04)' },
            ].map((step, i) => `
              <div class="flex items-center gap-3">
                <div class="flex flex-col items-center flex-shrink-0" style="width:32px">
                  <div class="w-8 h-8 rounded-lg flex items-center justify-center ${step.highlight?'bg-[#FF6B2C] text-white':'bg-white/10 text-white/70'}">
                    ${icon(step.icon, 'w-4 h-4')}
                  </div>
                  ${i < 4 ? '<div class="w-px flex-1 bg-white/10 my-0.5" style="height:10px"></div>' : ''}
                </div>
                <div class="flex-1 p-2.5 rounded-lg" style="background:${step.bg};border:1px solid ${step.highlight?'rgba(255,107,44,0.3)':'rgba(255,255,255,0.06)'}">
                  <div class="text-[9.5px] font-bold tracking-wider uppercase ${step.highlight?'text-[#FF6B2C]':'text-white/60'} mb-0.5">${step.label}</div>
                  <div class="text-white/70" style="font-size:clamp(9.5px,1vw,12px)">${step.desc}</div>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Right column: types + safeguards -->
          <div class="lg:w-64 flex flex-col gap-3">
            <div class="p-3 rounded-xl" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08)">
              <div class="text-[9.5px] font-bold tracking-widest uppercase text-[#FF6B2C] mb-2 flex items-center gap-1.5">
                ${icon('box', 'w-3.5 h-3.5')} Typical Project Types
              </div>
              ${['Internal workflow automation','Custom AI knowledge bases & retrieval','Operational dashboard prototypes','Community tools & NGO portals','API integrations & web scrapers'].map(t => `
                <div class="flex items-center gap-1.5 py-1 border-b border-white/5 last:border-0">
                  <div class="w-1 h-1 rounded-full bg-[#FF6B2C] flex-shrink-0"></div>
                  <span class="text-white/60" style="font-size:clamp(8.5px,0.9vw,11px)">${t}</span>
                </div>
              `).join('')}
            </div>

            <div class="p-3 rounded-xl" style="background:rgba(255,107,44,0.06);border:1px solid rgba(255,107,44,0.18)">
              <div class="text-[9.5px] font-bold tracking-widest uppercase text-[#FF6B2C] mb-2 flex items-center gap-1.5">
                ${icon('shield', 'w-3.5 h-3.5')} Partner Safeguards
              </div>
              ${['Strictly scoped, non-critical systems only','Signed confidentiality & clear IP policies','Zero student access to proprietary user data','Milestone checkpoints before code handover','Transparent expectations on student output'].map(s => `
                <div class="flex items-start gap-1.5 py-1 border-b border-[#FF6B2C]/10 last:border-0">
                  <div class="w-1 h-1 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                  <span class="text-white/70" style="font-size:clamp(8.5px,0.85vw,10.5px)">${s}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 11 — MENTORSHIP
  ============================================ */
  {
    id: 'mentorship',
    title: 'Mentorship That Works',
    shortTitle: 'Mentor System',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">The Mentorship System</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Mentorship should generate <span style="color:#FF6B2C">measurable progress,</span> not just general advice.
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 flex-1 animate-up delay-2">
          ${[
            {
              period:'Weekly Sprint Check', icon:'calendar', color:'#FAF9F6',
              items:['Team status & blocker removal','Technical architecture review','Next-sprint milestone commitment','Tracker update in GitHub Projects']
            },
            {
              period:'Bi-Weekly Code Review', icon:'refresh', color:'#FFF1E8',
              items:['Pull request & code quality audit','User feedback evaluation','Performance & UX critique']
            },
            {
              period:'Monthly Reality Masterclass', icon:'bookOpen', color:'#FF6B2C',
              items:['Founder case study deep-dive','Failure analysis & decision trade-offs','Practical homework assignment'],
              dark:true
            },
            {
              period:'Final Portfolio Review', icon:'target', color:'#171717',
              items:['Live deployment demonstration','Rubric-based evaluation','Individual contribution verification','Next career step plan'],
              dark:true
            },
          ].map(m => `
            <div class="rounded-xl p-4 flex flex-col gap-3" style="background:${m.color};border:1px solid ${m.dark?'transparent':'#EAE6E2'}">
              <div class="flex items-center gap-2 pb-2 border-b ${m.dark?'border-white/10':'border-[#EAE6E2]'}">
                <div class="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0" style="background:${m.dark?'rgba(255,255,255,0.15)':'rgba(255,107,44,0.1)'};color:${m.dark?'#fff':'#FF6B2C'}">
                  ${icon(m.icon, 'w-3.5 h-3.5')}
                </div>
                <span class="font-bold ${m.dark?'text-white':'text-[#171717]'}" style="font-size:clamp(11px,1.2vw,14px)">${m.period}</span>
              </div>
              <div class="flex flex-col gap-1.5 flex-1">
                ${m.items.map(it => `
                  <div class="flex items-start gap-1.5">
                    <div class="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style="background:${m.dark?'rgba(255,255,255,0.4)':'#FF6B2C'}"></div>
                    <span style="font-size:clamp(9.5px,0.95vw,12px);color:${m.dark?'rgba(255,255,255,0.8)':'#555'}">${it}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="animate-up delay-3 mt-4 p-3 rounded-xl flex flex-wrap gap-4 items-center" style="background:#FAF9F6;border:1px solid #EAE6E2">
          <div class="text-[9.5px] font-bold uppercase tracking-wider text-[#888] w-full">Every Student Pod Receives:</div>
          ${['Dedicated Lead Mentor','Explicit Milestones & SLA','Public Progress Dashboard','Documented PR Feedback','Signed Review Summary'].map(it => `
            <div class="flex items-center gap-1.5">
              <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C]"></div>
              <span style="font-size:clamp(9.5px,0.95vw,11.5px);color:#555;font-weight:500">${it}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 12 — FOUNDER REALITY SESSIONS
  ============================================ */
  {
    id: 'founder-sessions',
    title: 'Founder Reality Sessions',
    shortTitle: 'Reality Sessions',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up">Practical Experience</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Real stories. Real decisions. <span style="color:#FF6B2C">Practical lessons students can apply immediately.</span>
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 flex-1 animate-up delay-2">
          ${[
            { n:'01', title:'Acquiring the First 10 Users', desc:'How early founders got initial customers without marketing budgets. What actually worked vs what was vanity.', assign:'Conduct 5 user discovery calls and synthesize patterns.' },
            { n:'02', title:'Why Products Actually Fail', desc:'Flawed assumptions, premature scaling, distribution bottlenecks — and how to spot them early.', assign:'Analyze an early-stage failure and map where distribution stalled.' },
            { n:'03', title:'Building Reliable AI Products', desc:'Transitioning from brittle prompt prototypes to resilient production systems with fallback logic.', assign:'Estimate inference costs and SLA thresholds for a demo app.' },
            { n:'04', title:'Operating a Modern Service Agency', desc:'Service positioning, scoping proposals, pricing models, and managing client expectations.', assign:'Draft a structured 2-page project proposal for a real business.' },
            { n:'05', title:'Unit Economics & Margins', desc:'Hosting overhead, API unit pricing, margins, customer acquisition cost, and sustainable runway.', assign:'Build a basic unit economic model for an AI tool.' },
            { n:'06', title:'From Code to Market Distribution', desc:'Product positioning, cold outreach, community advocacy, and iterative product validation.', assign:'Rewrite a product landing page headline after feedback testing.' },
          ].map(s => `
            <div class="bg-white rounded-xl p-4 border border-[#EAE6E2] hover:border-[#FF6B2C]/40 hover:shadow-md transition-all duration-200 flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="font-black text-[#FF6B2C] text-[10px] tracking-wider uppercase">Session ${s.n}</span>
                <span class="text-[9px] font-semibold text-[#888] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#EAE6E2]">Case Study</span>
              </div>
              <div class="font-bold text-[#171717]" style="font-size:clamp(11px,1.2vw,14.5px)">${s.title}</div>
              <p class="text-[#666] flex-1 leading-relaxed" style="font-size:clamp(9px,0.95vw,12px)">${s.desc}</p>
              <div class="pt-2 border-t border-[#EAE6E2]">
                <div class="text-[9px] font-bold uppercase tracking-wider text-[#FF6B2C] mb-0.5">Applied Assignment</div>
                <p class="text-[#777] italic" style="font-size:clamp(8.5px,0.85vw,11px)">${s.assign}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <p class="animate-up delay-3 mt-3 text-[#999] text-[9.5px] italic">
          Sessions feature confirmed guest operators and practitioners. Practical homework follows every session.
        </p>
      </div>
    `
  },

  /* ============================================
     SLIDE 13 — STUDENT JOURNEY
  ============================================ */
  {
    id: 'student-journey',
    title: 'The Student Journey',
    shortTitle: 'Student Journey',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">From Potential To Proof</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          One progressive roadmap. <span style="color:#FF6B2C">Clear deliverables at every milestone.</span>
        </h2>

        <div class="flex-1 flex items-center animate-up delay-2">
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 w-full">
            ${[
              { n:'01', stage:'EXPLORE', desc:'Map student skills, interests, and target roles.', deliverable:'Skill Map' },
              { n:'02', stage:'DISCOVER', desc:'Identify and scope a verified problem statement.', deliverable:'Problem Brief' },
              { n:'03', stage:'FORM TEAM', desc:'Assemble cross-functional pods with assigned roles.', deliverable:'Team Charter' },
              { n:'04', stage:'BUILD', desc:'Architect, develop, and test functional software.', deliverable:'Working MVP' },
              { n:'05', stage:'VALIDATE', desc:'Run usability sessions with real end-users.', deliverable:'Test Report' },
              { n:'06', stage:'DELIVER', desc:'Security check, deployment, and documentation.', deliverable:'Live App + PR' },
              { n:'07', stage:'SHOWCASE', desc:'Present outcomes to mentors, founders, and peers.', deliverable:'Demo Day' },
              { n:'08', stage:'PROGRESS', desc:'Transition demonstrated work into internships or clients.', deliverable:'Roadmap' },
            ].map((s, i) => `
              <div class="flex flex-col items-center gap-2 text-center p-2 rounded-lg bg-[#FAF9F6] border border-[#EAE6E2]">
                <div class="w-8 h-8 rounded-full flex items-center justify-center font-black text-white flex-shrink-0" style="background:${i < 3 ? '#999' : i < 6 ? '#FF6B2C' : '#171717'};font-size:clamp(10px,1.1vw,12px)">
                  ${s.n}
                </div>
                <div class="font-bold text-[#171717]" style="font-size:clamp(9.5px,0.9vw,11.5px);line-height:1.2">${s.stage}</div>
                <div class="text-[#777] leading-tight hidden sm:block" style="font-size:clamp(8px,0.8vw,10px)">${s.desc}</div>
                <div class="mt-auto px-2 py-0.5 rounded text-[8px] font-bold tracking-wide uppercase bg-[#FFF1E8] text-[#FF6B2C] border border-[#FFD2BB]">
                  ${s.deliverable}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="animate-up delay-3 flex items-center gap-0 mt-3 mb-2">
          <div class="flex-1 h-1 bg-gradient-to-r from-[#999] via-[#FF6B2C] to-[#171717] rounded-full"></div>
        </div>
        <div class="animate-up delay-4 flex justify-between text-[9px] font-bold uppercase tracking-wider text-[#888]">
          <span>Phase 1: Foundation</span>
          <span class="text-[#FF6B2C]">Phase 2: Sprint Execution</span>
          <span class="text-[#171717]">Phase 3: Outcome Showcase</span>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 14 — 12-WEEK PILOT
  ============================================ */
  {
    id: 'pilot',
    title: 'The 12-Week Pilot',
    shortTitle: '12-Week Pilot',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner" style="background:#151515">
        <div class="section-label animate-up">Pilot Programme</div>
        <h2 class="animate-up delay-1 font-bold text-white leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Start lean. Deliver verified results. <span style="color:#FF6B2C">Scale through evidence.</span>
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 animate-up delay-2">
          ${[
            {
              weeks:'WEEKS 01–02', phase:'DISCOVER', icon:'search',
              activities:['Student skill assessment & onboarding','Problem statement sourcing & selection','Customer discovery calls','Team pod assembly'],
              deliverable:'Clear problem definition & validation rubric'
            },
            {
              weeks:'WEEKS 03–06', phase:'BUILD', icon:'wrench',
              activities:['System architecture & tech stack review','Iterative sprint cycles & PR reviews','Mentor checkpoints','Alpha build deployment'],
              deliverable:'Functional prototype with live staging URL'
            },
            {
              weeks:'WEEKS 07–10', phase:'VALIDATE', icon:'barChart',
              activities:['End-user usability sessions','Analytics collection & defect triage','Performance optimization','Business model and pricing exploration'],
              deliverable:'User feedback report & iterated release'
            },
            {
              weeks:'WEEKS 11–12', phase:'SHOWCASE', icon:'target',
              activities:['Final production demo & technical review','Partner evaluations & feedback','Case study documentation','Individual continuation roadmap'],
              deliverable:'Demo Day presentation & published portfolio'
            },
          ].map((w) => `
            <div class="week-card flex flex-col gap-2">
              <div class="week-badge self-start">${w.weeks}</div>
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-md bg-[#FF6B2C]/15 text-[#FF6B2C] flex items-center justify-center">
                  ${icon(w.icon, 'w-3.5 h-3.5')}
                </div>
                <span class="font-black text-white" style="font-size:clamp(13px,1.4vw,18px)">${w.phase}</span>
              </div>
              <div class="flex flex-col gap-1 flex-1">
                ${w.activities.map(a => `
                  <div class="flex items-start gap-1.5 py-0.5 border-b border-white/5 last:border-0">
                    <div class="w-1 h-1 rounded-full bg-[#FF6B2C]/80 flex-shrink-0 mt-1.5"></div>
                    <span style="font-size:clamp(8.5px,0.9vw,11.5px);color:rgba(255,255,255,0.65)">${a}</span>
                  </div>
                `).join('')}
              </div>
              <div class="mt-2 pt-2 border-t border-white/10">
                <div class="text-[8.5px] font-bold uppercase tracking-wider text-[#FF6B2C] mb-0.5">Key Deliverable</div>
                <p class="text-white/60 italic" style="font-size:clamp(8.5px,0.85vw,10.5px)">${w.deliverable}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <p class="animate-up delay-3 mt-3 text-white/40 text-[9.5px] italic">
          Continuous testing and user feedback occur across every week of the pilot — ensuring solutions are built for actual adoption.
        </p>
      </div>
    `
  },

  /* ============================================
     SLIDE 15 — OPPORTUNITY NETWORK
  ============================================ */
  {
    id: 'opportunity-network',
    title: 'The Opportunity Network',
    shortTitle: 'Opportunity Network',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up">Outcome Pathways</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Every completed project unlocks a <span style="color:#FF6B2C">tangible next milestone.</span>
        </h2>

        <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 animate-up delay-2">
          ${[
            { from:'Verified Project Portfolio', to:'Direct technical interviews & hiring pipelines', icon:'folder' },
            { from:'Real Stakeholder Delivery', to:'Industry referrals & contract engagements', icon:'handshake' },
            { from:'Validated User Discovery', to:'Pre-seed startup experiments & angel discussions', icon:'search' },
            { from:'Packaged Service MVP', to:'Freelance client engagements & agency launch', icon:'building' },
            { from:'Pod Collaboration History', to:'Potential co-founder pairings & persistent teams', icon:'users' },
            { from:'Mentor Review Logs', to:'Actionable skills roadmap & senior engineering references', icon:'compass' },
          ].map(item => `
            <div class="bg-white rounded-xl p-4 border border-[#EAE6E2] hover:border-[#FF6B2C]/40 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <div class="w-7 h-7 rounded-md bg-[#FF6B2C]/10 text-[#FF6B2C] flex items-center justify-center">
                    ${icon(item.icon, 'w-3.5 h-3.5')}
                  </div>
                  <span class="font-bold text-[#171717]" style="font-size:clamp(11px,1.2vw,14px)">${item.from}</span>
                </div>
                <div class="text-[#FF6B2C] font-mono text-sm py-1">→</div>
                <div class="text-[#555] font-medium" style="font-size:clamp(9.5px,1vw,12.5px)">${item.to}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="animate-up delay-3 mt-4 p-3 rounded-xl flex items-start gap-3" style="background:#FFF1E8;border:1px solid #FFD2BB">
          <div class="text-[#FF6B2C] mt-0.5">
            ${icon('alert', 'w-4 h-4')}
          </div>
          <p class="text-[#666] text-[10px] leading-relaxed">
            <strong class="text-[#171717]">Commitment to Transparency:</strong> YCI expands access to real opportunities. Internships, client contracts, and funding are dependent upon student effort, capability, and external market factors, and are never guaranteed.
          </p>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 16 — COMPETITIVE LANDSCAPE
  ============================================ */
  {
    id: 'landscape',
    title: 'Market Benchmark',
    shortTitle: 'Benchmark',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">Ecosystem Context</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-3" style="font-size:clamp(16px,2.2vw,30px)">
          Positioning YCI within India's <span style="color:#FF6B2C">student builder ecosystem.</span>
        </h2>

        <div class="sm:hidden text-[9px] font-semibold text-[#FF6B2C] mb-1 flex items-center gap-1">
          ${icon('refresh', 'w-3 h-3')} <span>Scroll horizontally to view full matrix →</span>
        </div>

        <div class="table-scroll-wrap flex-1 overflow-x-auto overflow-y-auto animate-up delay-2">
          <table class="matrix-table w-full">
            <thead>
              <tr>
                <th style="min-width:140px">Organization</th>
                <th style="min-width:180px">Primary Offering</th>
                <th class="text-center">Live Projects</th>
                <th class="text-center">Active Mentors</th>
                <th class="text-center">Business Models</th>
                <th class="text-center">Career Proof</th>
              </tr>
            </thead>
            <tbody>
              ${[
                { name:'Mesa School', url:'https://www.mesaschool.co/', desc:'Startup-focused business curriculum and founder sessions.', p:'Yes', m:'Yes', b:'Yes', c:'Yes' },
                { name:'Adya Launch Lab', url:'https://website.adya.ai/launch-lab/', desc:'Campus AI-builder hubs focused on AI application creation.', p:'Yes', m:'Yes', b:'Limited', c:'Limited' },
                { name:'The Future Council', url:'https://www.thefuturecouncil.in/', desc:'Student accelerator helping teams build early startup products.', p:'Yes', m:'Yes', b:'Limited', c:'Limited' },
                { name:'SkillGarage', url:'https://www.skillgarage.in/', desc:'Campus communities, hackathons, and developer networking.', p:'Limited', m:'Limited', b:'Limited', c:'Yes' },
                { name:'Indus AI Academy', url:'https://indusai.academy/programs/ai-automation-agents-bootcamp', desc:'Technical training bootcamp focused on AI agents and automation.', p:'Limited', m:'Limited', b:'Limited', c:'Yes' },
                { name:'YCI (Proposed)', url:'#', desc:'Curated partner problem statements + full delivery cycles + business economics + verified portfolio proof.', p:'Yes', m:'Yes', b:'Yes', c:'Yes', highlight:true },
              ].map(r => `
                <tr ${r.highlight ? 'style="background:#FFF1E8;font-weight:600"' : ''}>
                  <td>
                    ${r.url && r.url !== '#' ?
                      `<a href="${r.url}" target="_blank" rel="noopener" class="font-bold hover:underline" style="color:${r.highlight?'#FF6B2C':'#171717'};font-size:clamp(10px,1vw,13px)">${r.name} ↗</a>` :
                      `<span class="font-black" style="color:#FF6B2C;font-size:clamp(10px,1vw,13px)">${r.name}</span>`
                    }
                  </td>
                  <td style="font-size:clamp(9px,0.9vw,11.5px);color:#555">${r.desc}</td>
                  <td class="text-center check">${r.p === 'Yes' ? icon('check', 'w-3.5 h-3.5 mx-auto text-[#FF6B2C]') : '<span class="text-[#bbb] font-mono text-xs">·</span>'}</td>
                  <td class="text-center check">${r.m === 'Yes' ? icon('check', 'w-3.5 h-3.5 mx-auto text-[#FF6B2C]') : '<span class="text-[#bbb] font-mono text-xs">·</span>'}</td>
                  <td class="text-center check">${r.b === 'Yes' ? icon('check', 'w-3.5 h-3.5 mx-auto text-[#FF6B2C]') : '<span class="text-[#bbb] font-mono text-xs">·</span>'}</td>
                  <td class="text-center check">${r.c === 'Yes' ? icon('check', 'w-3.5 h-3.5 mx-auto text-[#FF6B2C]') : '<span class="text-[#bbb] font-mono text-xs">·</span>'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <p class="animate-up delay-3 mt-3 text-[#999] text-[8.5px] italic">
          Data based on publicly accessible materials for strategic benchmarking. YCI complements peer programs by specializing in verified delivery for external partners.
        </p>
      </div>
    `
  },

  /* ============================================
     SLIDE 17 — PARTNER ECOSYSTEM
  ============================================ */
  {
    id: 'partners',
    title: 'The Partner Ecosystem',
    shortTitle: 'Partners',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner" style="background:#151515">
        <div class="section-label animate-up">Mutual Value Creation</div>
        <h2 class="animate-up delay-1 font-bold text-white leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          A sustainable ecosystem where <span style="color:#FF6B2C">every partner gains tangible value.</span>
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 flex-1 animate-up delay-2">
          ${[
            {
              icon:'landmark', title:'Colleges', color:'#FF6B2C',
              give:['Host student builder chapters','Provide facility & club spaces','Facilitate student participation','Curriculum alignment'],
              receive:['Enhanced placement statistics','Demonstrable accreditation proof','Hands-on industry exposure for students']
            },
            {
              icon:'terminal', title:'Industry Leads', color:'#E85D20',
              give:['Conduct technical architecture reviews','Provide mock interview coaching','Share real engineering best practices'],
              receive:['Vetted pipeline of top young builders','Contribution to India tech ecosystem','Early look at emerging talent']
            },
            {
              icon:'trendingUp', title:'Founders & Agencies', color:'#D44E1A',
              give:['Submit scoped problem statements','Provide real customer requirements','Evaluate prototypes'],
              receive:['Fast prototyping of secondary ideas','Low-risk feature exploration','Future full-time hires or contractors']
            },
            {
              icon:'code', title:'Student Fellows', color:'#C04315',
              give:['Commit 10-15 hours weekly','Own end-to-end deliverables','Collaborate transparently with team'],
              receive:['Production-grade portfolio','Direct mentor guidance','Confidence through real accomplishment']
            },
            {
              icon:'handshake', title:'Sponsors', color:'#AA3C12',
              give:['API and cloud compute credits','Tool licenses & development grants','Prize pool and event support'],
              receive:['Direct developer mindshare','Student developer adoption of tools','Brand goodwill across universities']
            },
          ].map(p => `
            <div class="partner-card flex flex-col gap-2">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0" style="background:${p.color}25;color:${p.color}">
                  ${icon(p.icon, 'w-4 h-4')}
                </div>
                <span class="font-bold text-white" style="font-size:clamp(11px,1.2vw,14px)">${p.title}</span>
              </div>
              <div>
                <div class="text-[8.5px] font-bold uppercase tracking-wider text-[#FF6B2C] mb-1">What They Contribute</div>
                ${p.give.map(g => `
                  <div class="flex items-start gap-1 py-0.5">
                    <div class="w-1 h-1 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                    <span style="font-size:clamp(8px,0.82vw,10.5px);color:rgba(255,255,255,0.7)">${g}</span>
                  </div>
                `).join('')}
              </div>
              <div class="pt-2 border-t border-white/10 mt-auto">
                <div class="text-[8.5px] font-bold uppercase tracking-wider text-white/50 mb-1">What They Gain</div>
                ${p.receive.map(r => `
                  <div class="flex items-start gap-1 py-0.5">
                    <div class="w-1 h-1 rounded-full bg-white/30 flex-shrink-0 mt-1.5"></div>
                    <span style="font-size:clamp(8px,0.82vw,10.5px);color:rgba(255,255,255,0.55)">${r}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <p class="animate-up delay-3 mt-3 text-white/30 text-[9px] italic">Partnership terms are defined via structured MOUs prior to cohort launch.</p>
      </div>
    `
  },

  /* ============================================
     SLIDE 18 — PILOT OPERATING MODEL
  ============================================ */
  {
    id: 'pilot-model',
    title: 'Pilot Operating Model',
    shortTitle: 'Start Lean',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up">Cohort 01 Blueprint</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Prove the model with a focused cohort before <span style="color:#FF6B2C">scaling nationwide.</span>
        </h2>

        <div class="flex-1 flex flex-col lg:flex-row gap-4 animate-up delay-2">
          <!-- Left: stats -->
          <div class="flex flex-col gap-3 lg:w-72">
            <div class="p-4 rounded-xl bg-white border border-[#EAE6E2]">
              <div class="text-[9.5px] font-bold uppercase tracking-widest text-[#FF6B2C] mb-3">Cohort 01 Configuration</div>
              <div class="grid grid-cols-2 gap-2">
                ${[
                  { value:'20–25', label:'Selected Fellows' },
                  { value:'5', label:'Project Pods' },
                  { value:'5', label:'Lead Mentors' },
                  { value:'12', label:'Weeks Timeline' },
                  { value:'1', label:'Live Demo Day' },
                ].map(s => `
                  <div class="text-center p-2 rounded-lg" style="background:#FFF1E8">
                    <div class="font-black text-[#FF6B2C]" style="font-size:clamp(18px,2.2vw,28px);line-height:1.1">${s.value}</div>
                    <div class="text-[8.5px] font-bold text-[#777] uppercase tracking-wide mt-1">${s.label}</div>
                  </div>
                `).join('')}
              </div>
              <p class="text-[8.5px] text-[#888] italic mt-3 text-center">Rigorous small-scale pilot to calibrate curriculum and mentor SLA.</p>
            </div>
          </div>

          <!-- Right: principles + launch requirements -->
          <div class="flex-1 flex flex-col gap-3">
            <div class="p-4 rounded-xl bg-white border border-[#EAE6E2] flex-1">
              <div class="text-[9.5px] font-bold uppercase tracking-widest text-[#666] mb-2.5">Operating Principles</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                ${[
                  'Merit and commitment-based fellow selection',
                  'Clear deliverables defined before sprint start',
                  'Rigorous problem vetting to prevent scope creep',
                  'Mentors commit fixed weekly hours with calendar lock',
                  'Weekly public sprint demo videos',
                  'Strict code repository hygiene and CI/CD tests',
                  'Transparent student feedback loops',
                  'Post-cohort retrospective before next admissions',
                ].map(p => `
                  <div class="flex items-start gap-1.5 py-1 border-b border-[#EAE6E2] last:border-0">
                    <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                    <span style="font-size:clamp(9.5px,1vw,12px);color:#555">${p}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="p-3.5 rounded-xl border" style="background:#FFF1E8;border-color:#FFD2BB">
              <div class="text-[9.5px] font-bold uppercase tracking-widest text-[#FF6B2C] mb-1.5">Pre-Launch Checklist</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                ${[
                  '5 confirmed partner problem statements',
                  '5 confirmed lead mentors with schedule lock',
                  'Student application rubric & technical assessment',
                  'IP, privacy, and confidentiality governance agreements',
                ].map(n => `
                  <div class="flex items-center gap-1.5 py-0.5">
                    <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C] flex-shrink-0"></div>
                    <span style="font-size:clamp(9.5px,0.95vw,12px);color:#444;font-weight:600">${n}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 19 — HOW WE MEASURE SUCCESS
  ============================================ */
  {
    id: 'metrics',
    title: 'How We Measure Success',
    shortTitle: 'Metrics',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">Accountability</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Measuring what students can <span style="color:#FF6B2C">actually accomplish.</span>
        </h2>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 animate-up delay-2">
          ${[
            {
              category:'Student Growth', icon:'graduation', color:'#FF6B2C',
              items:['Sprint attendance & milestone completion rate','Pre vs post self-efficacy & technical assessment','Verified GitHub contribution frequency','Student satisfaction Net Promoter Score']
            },
            {
              category:'Product Quality', icon:'box', color:'#E85D20',
              items:['Working deployment with zero critical bugs','Real user testing sessions conducted','Code review pass rate on pull requests','Documentation depth & architecture clarity']
            },
            {
              category:'Outcome Pathways', icon:'trendingUp', color:'#D44E1A',
              items:['Interviews secured through fellowship portfolio','Freelance contracts or paid client offers','Startup MVP continuation into incubators','Direct partner hiring inquiries']
            },
            {
              category:'Cohort Health', icon:'barChart', color:'#171717',
              items:['Mentor attendance & feedback timeliness','Partner willingness to submit next cohort project','Operational cost per active student','Completion rate to final Demo Day']
            },
          ].map(g => `
            <div class="score-group flex flex-col gap-2">
              <div class="flex items-center gap-2 pb-2 border-b border-[#EAE6E2]">
                <div class="w-7 h-7 rounded-md flex items-center justify-center text-white" style="background:${g.color}">
                  ${icon(g.icon, 'w-4 h-4')}
                </div>
                <span class="font-bold text-[#171717]" style="font-size:clamp(11px,1.2vw,14px)">${g.category}</span>
              </div>
              <div class="flex flex-col gap-1 flex-1">
                ${g.items.map(item => `
                  <div class="score-item">
                    <div class="score-dot" style="background:${g.color}"></div>
                    <span>${item}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="animate-up delay-3 mt-4 flex items-center gap-2.5 p-3 rounded-xl" style="background:#FAF9F6;border:1px solid #EAE6E2">
          <div class="text-[#FF6B2C]">
            ${icon('info', 'w-4 h-4')}
          </div>
          <p class="text-[#666] text-[10px] italic">
            Metrics are tracked transparently in real-time. Cohort retrospective reports will be published openly for partners, sponsors, and colleges.
          </p>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 20 — AI SKOOL: REAL NUMBERS
  ============================================ */
  {
    id: 'ai-skool-numbers',
    title: 'AI Skool — Plan on Real Numbers',
    shortTitle: 'AI Skool: Numbers',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up">AI Skool · Launch Event</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-2" style="font-size:clamp(17px,2.4vw,32px)">
          One-day buildathon: <span style="color:#FF6B2C">plan on real numbers.</span>
        </h2>
        <p class="animate-up delay-2 text-[#666] mb-4 max-w-3xl" style="font-size:clamp(10.5px,1.15vw,14px)">
          Free events usually lose a large share of registrants on the day, so targeting <strong>150+ registrations</strong> ensures roughly <strong>60–70+ students</strong> show up.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1 animate-up delay-2">
          ${[
            {
              metric:'150+ Target + Waitlist', label:'Registrations', icon:'clipboard',
              desc:'Target 150+ registrations and maintain a waitlist so day-of dropouts and cancellations are covered.'
            },
            {
              metric:'60–70 Students (~16 Teams)', label:'Attendance Target', icon:'users',
              desc:'Plan operations, seating, and lunch for 60–70 actual attendees forming roughly 16 teams of 4.'
            },
            {
              metric:'5–6 Real Problems', label:'Client Challenges', icon:'building',
              desc:'Assign 3 teams to each problem statement so every participating client sees three distinct approaches.'
            },
            {
              metric:'6–8 Mentors', label:'Technical Guidance', icon:'compass',
              desc:'Recruit 6–8 active mentors — roughly one mentor dedicated per two student teams.'
            },
            {
              metric:'Curated Team Placement', label:'Selection Application', icon:'target',
              desc:'Short application (college, year, skill level, "why do you want to build?") to mix beginners and experienced builders rather than first-come-first-served.'
            },
          ].map((item, i) => `
            <div class="bg-white rounded-xl p-4 border border-[#EAE6E2] hover:border-[#FF6B2C]/50 transition-all flex flex-col gap-2 ${i === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}">
              <div class="flex items-center justify-between">
                <span class="text-[9.5px] font-bold uppercase tracking-widest text-[#FF6B2C]">${item.label}</span>
                <div class="w-7 h-7 rounded-md bg-[#FF6B2C]/10 text-[#FF6B2C] flex items-center justify-center">
                  ${icon(item.icon, 'w-3.5 h-3.5')}
                </div>
              </div>
              <div class="font-black text-[#171717]" style="font-size:clamp(14px,1.5vw,20px)">${item.metric}</div>
              <p class="text-[#666] leading-relaxed" style="font-size:clamp(9.5px,1vw,12.5px)">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 21 — AI SKOOL: SPEAKER STRATEGY
  ============================================ */
  {
    id: 'ai-skool-speaker',
    title: 'AI Skool — The Speaker Question',
    shortTitle: 'AI Skool: Speaker',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner" style="background:#151515">
        <div class="section-label animate-up">AI Skool · Speaker Strategy</div>
        <h2 class="animate-up delay-1 font-bold text-white leading-tight mb-2" style="font-size:clamp(17px,2.4vw,32px)">
          Use a speaker as a <span style="color:#FF6B2C">hook and mentor</span> — not a celebrity keynote.
        </h2>
        <p class="animate-up delay-2 text-white/55 mb-3 max-w-3xl" style="font-size:clamp(10px,1.1vw,13.5px)">
          For a first event with 150+ registrations, a familiar name helps sign-ups but does little for the build — and the build is what you'll be remembered for.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1 animate-up delay-2">
          <div class="rounded-xl p-4 flex flex-col gap-2" style="background:rgba(255,107,44,0.08);border:1px solid rgba(255,107,44,0.3)">
            <div class="text-[10px] font-bold tracking-widest uppercase text-[#FF6B2C] pb-2 border-b border-[#FF6B2C]/20">Do This</div>
            ${[
              'One speaker, 20 minutes max at the very start — pick someone who has shipped an AI product or built a company (students believe a builder more than a name).',
              'Have them walk the room as a mentor and sit on the final judging panel — far more value than the talk alone.',
              'A local founder from Nagpur or Vidarbha works well: students see you can build here without moving to a metro, which is the YCI promise.',
              'Add someone from IIM Nagpur (faculty, incubator, or alumni) on the panel for credibility with both students and clients.'
            ].map(item => `
              <div class="flex items-start gap-2 py-1">
                <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                <span class="text-white/85 leading-relaxed" style="font-size:clamp(9.5px,1vw,12px)">${item}</span>
              </div>
            `).join('')}
          </div>

          <div class="flex flex-col gap-3">
            <div class="rounded-xl p-4 flex flex-col gap-2" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1)">
              <div class="text-[10px] font-bold tracking-widest uppercase text-white/60 pb-2 border-b border-white/10">Avoid</div>
              ${[
                'Paying an honorarium or flying someone in — for a first event, spend that budget on lunch and a good venue.',
                'Building the marketing around one name — if they cancel, you lose your pitch. The event must stand without them; choose a backup speaker as well.'
              ].map(item => `
                <div class="flex items-start gap-2 py-1">
                  <div class="w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0 mt-1.5"></div>
                  <span class="text-white/70 leading-relaxed" style="font-size:clamp(9.5px,1vw,12px)">${item}</span>
                </div>
              `).join('')}
            </div>

            <div class="rounded-xl p-4 flex-1 flex flex-col justify-center" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1)">
              <div class="text-[9.5px] font-bold tracking-widest uppercase text-[#FF6B2C] mb-1.5 flex items-center gap-1.5">
                ${icon('messageSquare', 'w-3.5 h-3.5')} How To Ask
              </div>
              <p class="text-white/85 italic leading-relaxed" style="font-size:clamp(9.5px,1vw,12px)">
                "You'll meet about 70 builders from several Nagpur colleges. 20-minute opener, then mentor and judge. We handle logistics, and you get the recording and credit."
              </p>
              <p class="text-white/50 mt-1.5" style="font-size:clamp(8.5px,0.9vw,11px)">
                Mention that the day ends with real client demos — builders accept this invitation more readily than "give a keynote."
              </p>
            </div>
          </div>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 22 — AI SKOOL: RUN OF SHOW
  ============================================ */
  {
    id: 'ai-skool-schedule',
    title: 'AI Skool — Run of Show',
    shortTitle: 'AI Skool: Schedule',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">AI Skool · Run of Show</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-3" style="font-size:clamp(17px,2.4vw,30px)">
          One-day schedule: <span style="color:#FF6B2C">8:30 AM – 5:45 PM.</span>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1 animate-up delay-2">
          ${[
            [
              ['8:30', 'Check-in (allow time for campus entry formalities)'],
              ['9:15', 'Welcome, rules, rubric (10 min)'],
              ['9:30', 'Speaker opener (20 min)'],
              ['10:00', 'Clients pitch their problems (3 min each); teams choose'],
              ['10:30', 'Clean start: new empty repo, build sprint 1'],
              ['11:45', 'Mentor scope check (5 min per team)'],
              ['1:00', 'Lunch'],
            ],
            [
              ['1:45', 'Twist: each client adds a surprise requirement; sprint 2'],
              ['3:30', 'Break-it round: teams swap and attack each other\'s agents'],
              ['4:00', 'Parallel demos: each client judges their 3 teams in a separate room or corner'],
              ['4:45', 'Finale: best team per client, plus a wildcard, demo on stage (4 min each)'],
              ['5:15', 'Winners, announcement of AI Skool, application link'],
              ['5:45', 'Close and photos'],
            ]
          ].map(col => `
            <div class="rounded-xl border border-[#EAE6E2] bg-[#FAF9F6] p-3 flex flex-col justify-between">
              ${col.map(([time, segment]) => `
                <div class="flex items-start gap-3 py-1.5 border-b border-[#EAE6E2] last:border-0">
                  <span class="font-bold text-[#FF6B2C] tabular-nums flex-shrink-0 w-11" style="font-size:clamp(10px,1vw,12.5px)">${time}</span>
                  <span class="text-[#171717] font-medium leading-snug" style="font-size:clamp(9.5px,1vw,12.5px)">${segment}</span>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>

        <div class="animate-up delay-3 mt-3 p-3 rounded-xl flex items-start gap-2.5" style="background:#FFF1E8;border:1px solid #FFD2BB">
          <div class="text-[#FF6B2C] mt-0.5">${icon('info', 'w-4 h-4')}</div>
          <p class="text-[#555]" style="font-size:clamp(9.5px,1vw,12px)">
            <strong class="text-[#171717]">Why parallel demos:</strong> Sixteen 3-minute demos in one room would take close to an hour and bore everyone. Splitting by client keeps the energy up, and only the best 5–6 reach the stage.
          </p>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 23 — AI SKOOL: RULES & PRIZES
  ============================================ */
  {
    id: 'ai-skool-rules-prizes',
    title: 'AI Skool — Rules & Prizes',
    shortTitle: 'AI Skool: Rules',
    bgClass: 'slide-light',
    render: () => `
      <div class="slide-inner" style="background:#FAF9F6">
        <div class="section-label animate-up">AI Skool · Rules &amp; Incentives</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-4" style="font-size:clamp(17px,2.4vw,32px)">
          Rules that make it credible. <span style="color:#FF6B2C">Prizes without much budget.</span>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 animate-up delay-2">
          <div class="bg-white rounded-xl p-4 border border-[#EAE6E2] flex flex-col gap-2.5">
            <div class="flex items-center gap-2 pb-2 border-b border-[#EAE6E2]">
              <div class="w-7 h-7 rounded-md bg-[#FF6B2C]/10 text-[#FF6B2C] flex items-center justify-center">
                ${icon('shield', 'w-4 h-4')}
              </div>
              <span class="font-bold text-[#171717] text-sm">Rules That Make It Credible</span>
            </div>
            ${[
              ['Clean start', 'Repos are created at 10:30 and commit history is checked, so nobody arrives with a finished project.'],
              ['Problems released early', 'Share the problem list 2–3 days before so teams can think about it, with no building until the start. Teams pick on the day.'],
              ['AI tools allowed', 'Judge on whether it works live, whether the client would use it, how it held up in the break-it round, and whether the team can explain and change what they built.'],
              ['Dummy or public data only', 'Include a short confidentiality note signed by clients, consistent with the YCI deck.']
            ].map(([title, desc]) => `
              <div class="flex items-start gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                <div>
                  <div class="font-bold text-[#171717]" style="font-size:clamp(10.5px,1.1vw,13px)">${title}</div>
                  <div class="text-[#666] leading-relaxed" style="font-size:clamp(9px,0.95vw,11.5px)">${desc}</div>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="rounded-xl p-4 flex flex-col gap-2.5" style="background:#FFF1E8;border:1px solid #FFD2BB">
            <div class="flex items-center gap-2 pb-2 border-b border-[#FFD2BB]">
              <div class="w-7 h-7 rounded-md bg-[#FF6B2C] text-white flex items-center justify-center">
                ${icon('star', 'w-4 h-4')}
              </div>
              <span class="font-bold text-[#171717] text-sm">Prizes Without Much Budget</span>
            </div>
            ${[
              ['Fellowship seats in AI Skool', 'Awarded to winners and standout teams — your strongest prize because it is the real thing and costs nothing extra.'],
              ['Client follow-ups', 'A pilot, an introduction, or an internship conversation, where the client agrees in advance.'],
              ['Tool credits or licenses', 'Provided if you can secure a tool or compute sponsor.'],
              ['Small cash prizes', 'Offered only if a sponsor covers them.']
            ].map(([title, desc]) => `
              <div class="flex items-start gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                <div>
                  <div class="font-bold text-[#171717]" style="font-size:clamp(10.5px,1.1vw,13px)">${title}</div>
                  <div class="text-[#555] leading-relaxed" style="font-size:clamp(9px,0.95vw,11.5px)">${desc}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 24 — AI SKOOL: EXECUTION & SUCCESS
  ============================================ */
  {
    id: 'ai-skool-ops',
    title: 'AI Skool — Operations & Success',
    shortTitle: 'AI Skool: Ops',
    bgClass: 'slide-white',
    render: () => `
      <div class="slide-inner" style="background:#fff">
        <div class="section-label animate-up">AI Skool · Execution &amp; Goals</div>
        <h2 class="animate-up delay-1 font-bold text-[#171717] leading-tight mb-3" style="font-size:clamp(17px,2.4vw,30px)">
          Getting to 150+ registrations, <span style="color:#FF6B2C">4-person core team &amp; success targets.</span>
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 flex-1 animate-up delay-2">
          <!-- Registrations -->
          <div class="rounded-xl p-3.5 border border-[#EAE6E2] bg-[#FAF9F6] flex flex-col gap-1.5">
            <div class="text-[9.5px] font-bold uppercase tracking-widest text-[#FF6B2C] mb-1">Getting to 150+ Registrations</div>
            ${[
              ['Coordinators are your channel:', 'Target 10–15 registrants each via unique links + live college leaderboard.'],
              ['Beginner-friendly message:', 'No AI experience needed, mixed teams, free tools.'],
              ['Promo assets:', 'Short client problem reels, speaker post, and "spots left" countdown.'],
              ['Exam calendars:', 'Check college schedules first. Sat Feb 6 gives ~7 weeks (comfortable); Sat Jan 30 is tight.']
            ].map(([k, v]) => `
              <div class="py-1 border-b border-[#EAE6E2] last:border-0" style="font-size:clamp(9px,0.92vw,11.5px)">
                <strong class="text-[#171717]">${k}</strong> <span class="text-[#666]">${v}</span>
              </div>
            `).join('')}
          </div>

          <!-- Core Team -->
          <div class="rounded-xl p-3.5 border border-[#EAE6E2] bg-[#FAF9F6] flex flex-col gap-1.5">
            <div class="text-[9.5px] font-bold uppercase tracking-widest text-[#FF6B2C] mb-1">Four-Person Core Team</div>
            ${[
              ['1. Clients & Mentors Lead:', 'Secures 5–6 problems, 6–8 mentors, and the speaker.'],
              ['2. Registration & Colleges Lead:', 'Manages coordinators, form, selection, waitlist, and reminders.'],
              ['3. Venue & Operations Lead:', 'IIM Nagpur approval, entry list, Wi-Fi, lunch, seating, and printouts.'],
              ['4. Content & Judging Lead:', 'Rubric, scoring sheets, social media coverage, and post-event showcase.']
            ].map(([k, v]) => `
              <div class="py-1 border-b border-[#EAE6E2] last:border-0" style="font-size:clamp(9px,0.92vw,11.5px)">
                <strong class="text-[#171717]">${k}</strong> <span class="text-[#666]">${v}</span>
              </div>
            `).join('')}
            <div class="mt-auto p-2 rounded-lg text-[9px] font-semibold text-[#171717]" style="background:#FFF1E8;border:1px solid #FFD2BB">
              Critical path: Start IIM Nagpur venue approval this week (ask which student club or incubator sponsors outside events).
            </div>
          </div>

          <!-- Success Metrics -->
          <div class="rounded-xl p-3.5 border border-[#333] bg-[#171717] text-white flex flex-col gap-2">
            <div class="text-[9.5px] font-bold uppercase tracking-widest text-[#FF6B2C] mb-1">What Success Looks Like</div>
            ${[
              '60+ students actually attend',
              'At least 70% of teams have a working demo',
              '5–6 clients say they\'d work with YCI again',
              '30+ attendees apply for AI Skool',
              'Photos, video, and 3–4 short case notes captured to market the cohort'
            ].map(s => `
              <div class="flex items-start gap-2 py-1 border-b border-white/10 last:border-0">
                <div class="text-[#FF6B2C] mt-0.5">${icon('check', 'w-3.5 h-3.5')}</div>
                <span class="text-white/85" style="font-size:clamp(9.5px,0.95vw,12px)">${s}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 25 — AI SKOOL: WHAT WE HAVE TO FIND
  ============================================ */
  {
    id: 'ai-skool-sourcing',
    title: 'AI Skool — Key Roles & Sponsors to Secure',
    shortTitle: 'AI Skool: Sourcing',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner justify-between" style="background:#151515">
        <div>
          <div class="section-label animate-up">AI Skool · Sourcing Plan</div>
          <h2 class="animate-up delay-1 font-bold text-white leading-tight mb-2" style="font-size:clamp(17px,2.4vw,32px)">
            What we have to find to <span style="color:#FF6B2C">make the event happen.</span>
          </h2>
          <p class="animate-up delay-2 text-white/55 mb-4 max-w-3xl" style="font-size:clamp(10px,1.1vw,13.5px)">
            Four core pillars to lock in ahead of launch — focused on builders, practical mentorship, and zero-waste sponsorship.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 items-stretch animate-up delay-2">
          ${[
            {
              n:'01', icon:'user', title:'A Speaker (+ Backup)',
              items:[
                'Local founder from Nagpur or Vidarbha who has shipped an AI product or built a company',
                '20-minute opener, then stays to mentor teams and sit on the judging panel',
                'Zero honorarium / travel spend — pitch the builder audience & recording',
                'Lock in 1 backup speaker in case of last-minute cancellation'
              ]
            },
            {
              n:'02', icon:'compass', title:'Mentors & Judges',
              items:[
                '6–8 active technical mentors (~1 per 2 teams) for sprint scope checks & debugging',
                'IIM Nagpur faculty, incubator lead, or alumni for the judging panel',
                'Practitioners who can evaluate live demos, architecture, and usability',
                '5–6 client representatives to pitch problems and judge their 3 assigned teams'
              ]
            },
            {
              n:'03', icon:'star', title:'Prize Sponsors',
              items:[
                'AI tool credits, API grants, or software licenses for winning teams',
                'Small cash prize pool only if covered by an external sponsor',
                'Client-backed follow-ups: pilot projects, intros, or internship interviews',
                'Core non-cash prize: AI Skool fellowship seats for winners & standout teams'
              ]
            },
            {
              n:'04', icon:'handshake', title:'Event Sponsors',
              items:[
                'Venue partner at IIM Nagpur (student club or incubator sponsorship)',
                'Food & beverage sponsor to cover lunch for ~70+ attendees & mentors',
                'Operations & print sponsor for badges, rubrics, banners, and basic swag',
                'In-return value: direct developer mindshare, campus visibility, and demo showcase'
              ]
            },
          ].map(card => `
            <div class="rounded-xl p-4 flex flex-col gap-2.5" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1)">
              <div class="flex items-center justify-between pb-2 border-b border-white/10">
                <span class="text-[#FF6B2C] font-black text-xs tracking-widest">${card.n}</span>
                <div class="w-7 h-7 rounded-md bg-[#FF6B2C]/15 text-[#FF6B2C] flex items-center justify-center">
                  ${icon(card.icon, 'w-4 h-4')}
                </div>
              </div>
              <div class="font-bold text-white" style="font-size:clamp(12px,1.25vw,15px)">${card.title}</div>
              <div class="flex flex-col gap-1.5 flex-1">
                ${card.items.map(it => `
                  <div class="flex items-start gap-1.5">
                    <div class="w-1.5 h-1.5 rounded-full bg-[#FF6B2C] flex-shrink-0 mt-1.5"></div>
                    <span class="text-white/70 leading-relaxed" style="font-size:clamp(8.5px,0.9vw,11.5px)">${it}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="animate-up delay-3 mt-4 p-3.5 rounded-xl flex items-center gap-3" style="background:rgba(255,107,44,0.1);border:1px solid rgba(255,107,44,0.3)">
          <div class="text-[#FF6B2C]">${icon('flag', 'w-4 h-4')}</div>
          <p class="text-white/85" style="font-size:clamp(9.5px,1vw,12.5px)">
            <strong>Immediate Priority:</strong> Start IIM Nagpur venue approval this week — every speaker, mentor, and sponsor outreach depends on locking the event date.
          </p>
        </div>
      </div>
    `
  },

  /* ============================================
     SLIDE 26 — CLOSING / CALL TO ACTION
  ============================================ */
  {
    id: 'vision-cta',
    title: 'Long-Term Vision',
    shortTitle: 'Vision & CTA',
    bgClass: 'slide-dark',
    render: () => `
      <div class="slide-inner justify-between" style="background:linear-gradient(135deg,#151515 0%,#1c1007 100%)">
        <svg class="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 1000 562" preserveAspectRatio="xMidYMid slice">
          <circle cx="800" cy="100" r="200" stroke="#FF6B2C" stroke-width="1" fill="none"/>
          <circle cx="800" cy="100" r="300" stroke="#FF6B2C" stroke-width="0.5" fill="none"/>
          <circle cx="150" cy="450" r="120" stroke="#FF6B2C" stroke-width="0.5" fill="none"/>
        </svg>

        <div class="section-label animate-up">The Long-Term Vision</div>

        <div class="flex-1 flex flex-col justify-center animate-up delay-1 my-2">
          <h1 class="font-black text-white leading-tight mb-3" style="font-size:clamp(22px,3.8vw,50px)">
            Imagine what India's youth could build<br/>with the <span style="color:#FF6B2C">right environment.</span>
          </h1>
          <p class="text-white/65 leading-relaxed max-w-3xl mb-5" style="font-size:clamp(11.5px,1.35vw,16.5px)">
            We want young people to graduate with more than a degree. We want them to have created working software, understood business fundamentals, and earned the capability to unlock their own opportunities.
          </p>

          <!-- 4 stages progression -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2 mb-5">
            ${[
              { label:'COMMUNITY', desc:'Students connect, share knowledge, and discover builder peers.' },
              { label:'FELLOWSHIP', desc:'Intensive 12-week build cycles solving real problem statements.' },
              { label:'OPPORTUNITY LAB', desc:'Direct pathways to clients, hiring managers, and co-founders.' },
              { label:'NATIONAL NETWORK', desc:'An enduring ecosystem powering India\'s next-generation talent.' },
            ].map((s, i) => `
              <div class="p-3 rounded-lg border ${i===1?'border-[#FF6B2C] bg-[#FF6B2C]/15':'border-white/10 bg-white/5'}">
                <div class="font-black text-[9.5px] tracking-widest uppercase ${i===1?'text-[#FF6B2C]':'text-white/90'} mb-1">${s.label}</div>
                <div style="font-size:clamp(8px,0.85vw,11px);color:rgba(255,255,255,0.6)">${s.desc}</div>
              </div>
            `).join('')}
          </div>

          <p class="text-white/90 font-bold italic" style="font-size:clamp(13px,1.6vw,20px)">
            "Let's help India's young builders move from <span style="color:#FF6B2C">potential to proof.</span>"
          </p>
        </div>

        <!-- Partnership invitations -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 animate-up delay-2">
          ${[
            { icon:'compass', title:'Become a Mentor', desc:'Guide a dedicated student pod through sprint milestones and technical architecture.' },
            { icon:'box', title:'Submit a Real Challenge', desc:'Provide an operational or technical problem statement for a team to prototype.' },
            { icon:'handshake', title:'Partner With YCI', desc:'Co-create campus chapters, sponsor compute credits, or hire verified student fellows.' },
          ].map(p => `
            <div class="p-3.5 rounded-xl border border-[#FF6B2C]/25 hover:border-[#FF6B2C] hover:bg-[#FF6B2C]/10 transition-all cursor-default" style="background:rgba(255,107,44,0.06)">
              <div class="w-8 h-8 rounded-lg bg-[#FF6B2C]/20 text-[#FF6B2C] flex items-center justify-center mb-2">
                ${icon(p.icon, 'w-4 h-4')}
              </div>
              <div class="font-bold text-white mb-1" style="font-size:clamp(11px,1.2vw,14px)">${p.title}</div>
              <div class="text-white/60" style="font-size:clamp(8.5px,0.9vw,11.5px)">${p.desc}</div>
            </div>
          `).join('')}
        </div>

        <!-- Footer -->
        <div class="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
          <div class="flex items-center gap-3">
            <div class="w-7 h-7 rounded-lg bg-[#FF6B2C] flex items-center justify-center text-white">
              ${icon('box', 'w-4 h-4')}
            </div>
            <div>
              <div class="text-white font-bold text-xs tracking-wider">YOUTH COMMUNITY OF INDIA</div>
              <div class="text-white/40 text-[8.5px] tracking-widest uppercase">Build · Learn · Validate · Progress</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-[#FF6B2C] text-[10px] font-bold">join@yci.in</div>
            <div class="text-white/30 text-[8px]">Partnership &amp; Cohort Inquiries</div>
          </div>
        </div>
      </div>
    `
  },

];
