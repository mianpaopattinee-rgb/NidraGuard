/**
 * NidraGuard Showcase Website — Interactive Controller
 * Reads all editable content from window.NIDRAGUARD_DATA (data.js)
 */

(function () {
  const D = window.NIDRAGUARD_DATA;
  if (!D) return;

  // ---------- 1. Populate Hero & Brand ----------
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('nav-brand', D.brand.name);
  setText('hero-name', D.brand.name);
  setText('hero-thai-title', D.brand.thaiTitle);
  setText('hero-subtitle', D.brand.subtitle);
  setText('hero-desc', D.brand.heroDesc);

  const heroBadges = document.getElementById('hero-badges');
  if (heroBadges) {
    heroBadges.innerHTML = D.brand.badges
      .map(
        (b) =>
          `<span class="badge-pill"><span class="badge-dot"></span>${b}</span>`
      )
      .join('');
  }

  // ---------- 2. Populate Problems Section ----------
  setText('prob-tag', D.problems.sectionTag);
  setText('prob-title', D.problems.title);
  setText('prob-intro', D.problems.intro);
  setText('limit-title', D.problems.limitationsTitle);
  setText('limit-desc', D.problems.desc || '');

  const probStatsEl = document.getElementById('problem-stats');
  if (probStatsEl) {
    const accentMap = {
      blue: 'stat-card--blue',
      amber: 'stat-card--amber',
      indigo: 'stat-card--indigo',
    };
    probStatsEl.innerHTML = D.problems.stats
      .map(
        (s) => `
        <article class="stat-card ${accentMap[s.accent] || 'stat-card--blue'}">
          <div class="stat-number">${s.number}</div>
          <div class="stat-unit">${s.unit}</div>
          <h3 class="stat-label">${s.label}</h3>
          <p class="stat-desc">${s.desc}</p>
          ${s.riskTag ? `<div class="stat-risk-tag">${s.riskTag}</div>` : ''}
          <div class="stat-source">อ้างอิง: ${s.source}</div>
        </article>
      `
      )
      .join('');
  }

  const limitGrid = document.getElementById('limitations-grid');
  if (limitGrid && D.problems.positioningMap) {
    const pm = D.problems.positioningMap;
    limitGrid.innerHTML = `
      <div class="pm-wrapper">
        <div class="pm-mobile-hint">↔ แตะแล้วเลื่อนซ้าย-ขวาเพื่อดูกราฟแกน X-Y เต็มขนาด</div>
        <div class="pm-scroll">
          <div class="pm-canvas">
            <svg viewBox="0 0 1040 640" font-family="'IBM Plex Sans Thai', 'Inter', sans-serif">
              <defs>
                <linearGradient id="heroQuad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#EFF6FF"/>
                  <stop offset="100%" stop-color="#DBEAFE"/>
                </linearGradient>
                <marker id="arrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB"/>
                </marker>
                <marker id="arrowSlate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748B"/>
                </marker>
              </defs>

              <!-- 4 Quadrant Backgrounds -->
              <rect x="50" y="60" width="470" height="260" rx="14" fill="#F8FAFC"/>
              <rect x="520" y="60" width="470" height="260" rx="14" fill="url(#heroQuad)" stroke="#93C5FD" stroke-width="1.5"/>
              <rect x="50" y="320" width="470" height="260" rx="14" fill="#F8FAFC"/>
              <rect x="520" y="320" width="470" height="260" rx="14" fill="#F8FAFC"/>

              <!-- Subtle Dashed Grid -->
              <g stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4 4">
                <line x1="285" y1="60" x2="285" y2="580"/>
                <line x1="755" y1="60" x2="755" y2="580"/>
                <line x1="50" y1="190" x2="990" y2="190"/>
                <line x1="50" y1="450" x2="990" y2="450"/>
              </g>

              <!-- Main Intersecting Axes -->
              <line x1="520" y1="590" x2="520" y2="48" stroke="#475569" stroke-width="2.2" marker-end="url(#arrowBlue)" marker-start="url(#arrowSlate)"/>
              <line x1="38" y1="320" x2="1004" y2="320" stroke="#475569" stroke-width="2.2" marker-end="url(#arrowBlue)" marker-start="url(#arrowSlate)"/>

              <!-- Axis Labels -->
              <rect x="255" y="10" width="530" height="28" rx="14" fill="#DBEAFE" stroke="#93C5FD"/>
              <text x="520" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#1E40AF">
                ▲ ${pm.yTop}
              </text>

              <rect x="335" y="600" width="370" height="28" rx="14" fill="#F1F5F9" stroke="#CBD5E1"/>
              <text x="520" y="619" text-anchor="middle" font-size="12.5" font-weight="600" fill="#475569">
                ▼ ${pm.yBottom}
              </text>

              <text x="64" y="310" text-anchor="start" font-size="12" font-weight="700" fill="#475569">
                ◀ ${pm.xLeft}
              </text>
              <text x="976" y="310" text-anchor="end" font-size="12" font-weight="700" fill="#1D4ED8">
                ${pm.xRight} ▶
              </text>

              <!-- Quadrant Corner Labels -->
              <text x="68" y="84" font-size="11.5" font-weight="700" fill="#94A3B8">ง่าย/ไม่แพง แต่แก้สรีระไม่ได้</text>
              <text x="972" y="84" text-anchor="end" font-size="12" font-weight="800" fill="#1D4ED8">★ WHITE SPACE (ช่องว่างตลาด)</text>
              <text x="68" y="564" font-size="11.5" font-weight="700" fill="#94A3B8">ไม่ปรับสรีระ &amp; ไม่คัดกรอง</text>
              <text x="972" y="564" text-anchor="end" font-size="11.5" font-weight="700" fill="#94A3B8">แก้ปัญหา/ตรวจแม่น แต่แพงหรือยุ่งยาก</text>

              <!-- Top-Left 1: แผ่นวัดใต้ฟูกทั่วไป -->
              <circle cx="458" cy="126" r="8" fill="#64748B" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="450" y1="126" x2="438" y2="126" stroke="#94A3B8" stroke-width="1.4"/>
              <rect x="210" y="100" width="228" height="52" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
              <text x="224" y="121" font-size="12.5" font-weight="700" fill="#0F172A">แผ่นวัดใต้ฟูกทั่วไป</text>
              <text x="224" y="139" font-size="11" fill="#64748B">วัดได้อย่างเดียว ไม่คลายจุดกดทับ</text>

              <!-- Top-Left 2: เรดาร์หัวเตียง -->
              <circle cx="378" cy="200" r="8" fill="#64748B" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="370" y1="200" x2="358" y2="200" stroke="#94A3B8" stroke-width="1.4"/>
              <rect x="108" y="174" width="250" height="52" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
              <text x="122" y="195" font-size="12.5" font-weight="700" fill="#0F172A">เรดาร์หัวเตียง (mmWave)</text>
              <text x="122" y="213" font-size="11" fill="#64748B">คลื่นเพี้ยนเมื่อเจอพัดลม/ผ้าม่านไทย</text>

              <!-- Top-Left 3: Smartwatch / Ring -->
              <circle cx="96" cy="268" r="8" fill="#64748B" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="104" y1="268" x2="116" y2="268" stroke="#94A3B8" stroke-width="1.4"/>
              <rect x="116" y="242" width="248" height="52" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
              <text x="130" y="263" font-size="12.5" font-weight="700" fill="#0F172A">Smartwatch / Smart Ring</text>
              <text x="130" y="281" font-size="11" fill="#64748B">อึดอัด ลืมชาร์จ และแก้กรนไม่ได้</text>

              <!-- Bottom-Left: ฟูกทั่วไป -->
              <circle cx="122" cy="442" r="8" fill="#94A3B8" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="130" y1="442" x2="144" y2="442" stroke="#CBD5E1" stroke-width="1.4"/>
              <rect x="144" y="415" width="268" height="54" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
              <text x="158" y="437" font-size="12.5" font-weight="700" fill="#334155">ฟูกแข็ง / นิ่มคงที่ทั่วไป</text>
              <text x="158" y="456" font-size="11" fill="#64748B">เกิดจุดกดทับไหล่-สะโพก ไม่ตรวจโรค</text>

              <!-- Bottom-Right 1: ฟูก AI ต่างประเทศ -->
              <circle cx="868" cy="388" r="9" fill="#D97706" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="859" y1="388" x2="846" y2="388" stroke="#F59E0B" stroke-width="1.4"/>
              <rect x="546" y="360" width="300" height="56" rx="10" fill="#FFFFFF" stroke="#FCD34D"/>
              <text x="560" y="382" font-size="12.5" font-weight="700" fill="#92400E">ฟูก AI ต่างประเทศ (Bryte / DeRUCCI)</text>
              <text x="560" y="402" font-size="11" fill="#B45309">90,000–200,000+ บ. ต้องโละเตียงเดิม</text>

              <!-- Bottom-Right 2: ตรวจ PSG ใน รพ. -->
              <circle cx="928" cy="482" r="9" fill="#D97706" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="919" y1="482" x2="906" y2="482" stroke="#F59E0B" stroke-width="1.4"/>
              <rect x="606" y="454" width="300" height="56" rx="10" fill="#FFFFFF" stroke="#FCD34D"/>
              <text x="620" y="476" font-size="12.5" font-weight="700" fill="#92400E">ตรวจ PSG ในโรงพยาบาล</text>
              <text x="620" y="496" font-size="11" fill="#B45309">คิวยาว 10,000–25,000+ บ./คืน นอนแปลกที่</text>

              <!-- Top-Right Hero: NidraGuard -->
              <circle cx="916" cy="164" r="26" fill="#2563EB" opacity="0.16"/>
              <circle cx="916" cy="164" r="14" fill="#2563EB" stroke="#FFFFFF" stroke-width="3"/>
              <text x="916" y="169" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">★</text>
              <line x1="900" y1="164" x2="884" y2="164" stroke="#2563EB" stroke-width="2"/>

              <rect x="546" y="114" width="338" height="104" rx="14" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
              <text x="564" y="140" font-size="15" font-weight="800" fill="#1D4ED8">NidraGuard (จุดยืนของเรา)</text>
              <text x="564" y="162" font-size="12" font-weight="600" fill="#0F172A">✓ ไร้สัมผัส + App-Free + ทนพัดลม/ผ้าม่าน</text>
              <text x="564" y="182" font-size="12" font-weight="600" fill="#0F172A">✓ ถุงลม 6 โซนลดกรน/กดทับ + คัดกรองโรค</text>
              <text x="564" y="202" font-size="12" font-weight="700" fill="#059669">✓ วางทับฟูกเดิม ประหยัด 3–5 เท่า (~29k–39k บ.)</text>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- 3. Populate Assembled Showcase ----------
  setText('asm-tag', D.assembledShowcase.tag);
  setText('asm-title', D.assembledShowcase.title);
  setText('asm-desc', D.assembledShowcase.desc);

  const asmHighlights = document.getElementById('asm-highlights');
  if (asmHighlights) {
    asmHighlights.innerHTML = D.assembledShowcase.highlights
      .map(
        (h, i) => `
        <div class="feature-item">
          <div class="feature-num">0${i + 1}</div>
          <div>
            <h4 class="feature-title">${h.title}</h4>
            <p class="feature-desc">${h.detail}</p>
          </div>
        </div>
      `
      )
      .join('');
  }

  // ---------- 4. Interactive Exploded View ----------
  let selectedPartId = 'pvdf';
  let showAllCallouts = true;

  function renderExploded() {
    const svg = document.getElementById('callout-svg');
    const layer = document.getElementById('hotspots-layer');
    const detailCard = document.getElementById('part-detail-card');
    const partList = document.getElementById('part-quick-list');
    if (!svg || !layer || !detailCard || !partList) return;

    svg.innerHTML = '';
    layer.innerHTML = '';

    D.explodedParts.forEach((part) => {
      const isSelected = part.id === selectedPartId;

      if (showAllCallouts || isSelected) {
        const elbowX =
          part.align === 'left'
            ? Math.min(part.x - 6, part.lx + 10)
            : Math.max(part.x + 6, part.lx - 10);
        const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        poly.setAttribute('points', `${part.x},${part.y} ${elbowX},${part.ly} ${part.lx},${part.ly}`);
        poly.setAttribute('fill', 'none');
        poly.setAttribute('stroke', isSelected ? '#2563EB' : '#0EA5E9');
        poly.setAttribute('stroke-width', isSelected ? '0.7' : '0.4');
        poly.setAttribute('opacity', isSelected ? '1' : '0.7');
        svg.appendChild(poly);

        const labelBtn = document.createElement('button');
        labelBtn.type = 'button';
        labelBtn.className = `callout-pill ${part.align === 'left' ? 'callout-pill--left' : 'callout-pill--right'} ${isSelected ? 'is-active' : ''}`;
        labelBtn.style.left = `${part.lx}%`;
        labelBtn.style.top = `${part.ly}%`;
        labelBtn.textContent = `${part.num}. ${part.shortLabel}`;
        labelBtn.addEventListener('click', () => selectPart(part.id));
        layer.appendChild(labelBtn);
      }

      const dotBtn = document.createElement('button');
      dotBtn.type = 'button';
      dotBtn.className = `hotspot-pin ${isSelected ? 'is-active' : ''}`;
      dotBtn.style.left = `${part.x}%`;
      dotBtn.style.top = `${part.y}%`;
      dotBtn.title = `${part.num}. ${part.name}`;
      dotBtn.setAttribute('aria-label', `${part.num}. ${part.name}`);
      dotBtn.innerHTML = `
        ${isSelected ? '<span class="hotspot-pulse"></span>' : ''}
        <span class="hotspot-num">${part.num}</span>
      `;
      dotBtn.addEventListener('click', () => selectPart(part.id));
      layer.appendChild(dotBtn);
    });

    const active = D.explodedParts.find((p) => p.id === selectedPartId) || D.explodedParts[0];
    detailCard.innerHTML = `
      <div class="part-badge">ชิ้นส่วนที่ ${active.num} · ${active.layer}</div>
      <h4 class="part-title">${active.name}</h4>
      <div class="part-en">${active.en}</div>
      <div class="part-block">
        <div class="part-block-label">หน้าที่และการทำงาน</div>
        <p>${active.functionDesc}</p>
      </div>
      <div class="part-block">
        <div class="part-block-label">สเปกมาตรฐานวิศวกรรม</div>
        <ul>${active.specs.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="part-benefit">
        <strong>คุณค่าต่อผู้สูงอายุ:</strong> ${active.benefit}
      </div>
    `;

    partList.innerHTML = D.explodedParts
      .map(
        (p) => `
        <button type="button" class="part-list-btn ${p.id === selectedPartId ? 'is-active' : ''}" data-part="${p.id}" title="${p.num}. ${p.shortLabel}" aria-label="${p.num}. ${p.shortLabel}">
          ${p.num}
        </button>
      `
      )
      .join('');

    partList.querySelectorAll('[data-part]').forEach((btn) => {
      btn.addEventListener('click', () => selectPart(btn.dataset.part));
    });
  }

  function selectPart(id) {
    selectedPartId = id;
    renderExploded();
  }

  const toggleCalloutsBtn = document.getElementById('toggle-callouts-btn');
  if (toggleCalloutsBtn) {
    toggleCalloutsBtn.addEventListener('click', () => {
      showAllCallouts = !showAllCallouts;
      toggleCalloutsBtn.textContent = showAllCallouts ? 'ซ่อนเส้นชี้ทั้งหมด' : 'แสดงเส้นชี้ทั้งหมด';
      renderExploded();
    });
  }
  renderExploded();

  // ---------- 5. Interactive LINE OA + LIFF Simulator ----------
  const ALERT_STATES = {
    green: {
      headerClass: 'line-card-head--green',
      badge: '🟢 สถานะปกติ · หลับลึกดีขึ้น',
      title: 'สรุปการนอนคุณสมชายเมื่อคืน',
      note: 'สัญญาณชีพและการหายใจอยู่ในเกณฑ์ Personal Baseline 14 วันทั้งหมดครับ',
      metrics: [
        ['เวลานอน & หลับลึก', '7 ชม. 30 น. (หลับลึก 1 ชม. 28 น.)'],
        ['กรน & ถุงลมช่วยพลิกตัว', 'กรนเบา 6 น. · ดันพลิกตัว 1 ครั้ง'],
        ['ชีพจร / หายใจเฉลี่ย', '61 bpm / 14.0 ครั้ง/นาที'],
        ['คลายจุดกดทับไหล่-สะโพก', 'ปรับอัตโนมัติ 3 ครั้ง'],
      ],
    },
    amber: {
      headerClass: 'line-card-head--amber',
      badge: '🟡 เฝ้าระวัง · แนวโน้มเปลี่ยนต่อเนื่อง',
      title: 'สรุปการนอนคุณสมชายเมื่อคืน',
      note: 'พบภาวะหยุดหายใจชั่วคราวในท่านอนหงายต่อเนื่อง 5 คืน แนะนำนำใบรายงานปรึกษาแพทย์ตามนัดครับ',
      metrics: [
        ['เวลานอน & หลับลึก', '7 ชม. 15 น. (หลับลึก 1 ชม. 22 น.)'],
        ['กรน & ถุงลมช่วยพลิกตัว', 'กรน 18 น. · ดันพลิกตัว 2 ครั้ง'],
        ['หยุดหายใจท่านอนหงาย', '18.2 ครั้ง/ชม. (เกินเกณฑ์ 15) ▲'],
        ['ชีพจร / หายใจเฉลี่ย', '62 bpm / 14.2 ครั้ง/นาที (ปกติ)'],
      ],
    },
    red: {
      headerClass: 'line-card-head--red',
      badge: '🔴 แจ้งเตือนเร่งด่วน (Real-time Alert)',
      title: 'ตรวจพบสัญญาณชีพผิดปกติฉับพลัน!',
      note: 'ชีพจรและอัตราการหายใจกลางคืนพุ่งสูงกว่า Personal Baseline 14 วันอย่างมีนัยสำคัญ แนะนำวัดไข้และตรวจสอบอาการทันทีครับ',
      metrics: [
        ['ชีพจรกลางคืนล่าสุด', '76 bpm (ฐานปกติ 61 bpm) ▲'],
        ['อัตราการหายใจล่าสุด', '19.0 ครั้ง/นาที (ฐานปกติ 14) ▲'],
        ['ความต่อเนื่อง', 'สูงผิดปกติต่อเนื่อง > 3 ชม.'],
        ['คำแนะนำเบื้องต้น', 'วัดไข้ / สังเกตการติดเชื้อซ่อนเร้น'],
      ],
    },
  };

  let currentAlert = 'amber';
  let currentPhoneTab = 'chat';

  function renderLineMockup() {
    const d = ALERT_STATES[currentAlert];
    const flexEl = document.getElementById('line-flex-card');
    if (flexEl) {
      flexEl.innerHTML = `
        <div class="line-card-head ${d.headerClass}">
          <div class="line-card-badge">${d.badge}</div>
          <div class="line-card-title">${d.title}</div>
        </div>
        <div class="line-card-body">
          <p class="line-card-note">${d.note}</p>
          <div class="line-metrics">
            ${d.metrics
              .map(
                ([k, v]) => `
              <div class="line-metric-row">
                <span>${k}</span>
                <strong>${v}</strong>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="line-card-actions">
            <button type="button" class="line-btn line-btn--primary" id="open-liff-btn">📊 ดูกราฟละเอียดใน LINE LIFF</button>
            <button type="button" class="line-btn line-btn--secondary" id="focus-report-btn">📄 ดูรายงานแพทย์ 1 หน้า →</button>
          </div>
        </div>
      `;

      const liffBtn = document.getElementById('open-liff-btn');
      if (liffBtn) liffBtn.addEventListener('click', () => switchPhoneTab('liff'));

      const reportBtn = document.getElementById('focus-report-btn');
      if (reportBtn) {
        reportBtn.addEventListener('click', () => {
          const rep = document.getElementById('doctor-report-card');
          if (rep) {
            rep.classList.add('report-highlight');
            rep.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            setTimeout(() => rep.classList.remove('report-highlight'), 1400);
          }
        });
      }
    }

    document.querySelectorAll('[data-alert]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.alert === currentAlert);
    });
  }

  function switchPhoneTab(tab) {
    currentPhoneTab = tab;
    const chatEl = document.getElementById('phone-tab-chat');
    const liffEl = document.getElementById('phone-tab-liff');
    if (chatEl && liffEl) {
      chatEl.hidden = tab !== 'chat';
      liffEl.hidden = tab !== 'liff';
    }
    document.querySelectorAll('[data-phone-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.phoneTab === tab);
    });
  }

  document.querySelectorAll('[data-alert]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentAlert = btn.dataset.alert;
      switchPhoneTab('chat');
      renderLineMockup();
    });
  });

  document.querySelectorAll('[data-phone-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchPhoneTab(btn.dataset.phoneTab));
  });

  const backToChatBtn = document.getElementById('back-to-chat-btn');
  if (backToChatBtn) {
    backToChatBtn.addEventListener('click', () => switchPhoneTab('chat'));
  }

  renderLineMockup();

  // ---------- 6. Populate Timeline (Accordion - Closed by Default) & Budget ----------
  const timelineEl = document.getElementById('timeline-list');
  if (timelineEl) {
    timelineEl.innerHTML = D.timeline
      .map(
        (t, idx) => `
        <div class="tl-item">
          <div class="tl-marker">
            <span class="tl-step">${idx + 1}</span>
          </div>
          <div class="tl-card">
            <button type="button" class="tl-trigger" aria-expanded="false">
              <div class="tl-head-content">
                <div class="tl-meta">
                  <span class="tl-period">${t.period}</span>
                  <span class="tl-weeks">${t.weeks}</span>
                </div>
                <h3 class="tl-title">${t.title}</h3>
              </div>
              <span class="tl-chevron" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
            </button>
            <div class="tl-panel">
              <p class="tl-tasks">${t.tasks}</p>
              <div class="tl-deliverable"><strong>ผลลัพธ์ (Deliverable):</strong> ${t.deliverable}</div>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    timelineEl.querySelectorAll('.tl-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.tl-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  setText('budget-total', D.budget.total);
  setText('budget-note', D.budget.note);

  const budgetChartEl = document.getElementById('budget-chart');
  const budgetLegendEl = document.getElementById('budget-legend');
  if (budgetChartEl && budgetLegendEl && D.budget.items) {
    const colors = ['#2563EB', '#0EA5E9', '#06B6D4', '#6366F1', '#10B981', '#F59E0B'];
    const r = 82;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    const slicesSvg = D.budget.items
      .map((b, i) => {
        const segLen = (b.pct / 100) * circ;
        const gap = 2.2;
        const dash = Math.max(2, segLen - gap);
        const slice = `<circle class="budget-slice" data-bidx="${i}" cx="120" cy="120" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="34" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 120 120)"><title>${b.category}: ${b.amount} บาท (${b.pct.toFixed(1)}%)</title></circle>`;
        offset += segLen;
        return slice;
      })
      .join('');

    budgetChartEl.innerHTML = `
      <svg viewBox="0 0 240 240" class="budget-donut-svg" aria-label="กราฟวงกลมสัดส่วนงบประมาณ">
        <circle cx="120" cy="120" r="${r}" fill="none" stroke="#f1f5f9" stroke-width="34"/>
        ${slicesSvg}
        <text x="120" y="114" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a" font-family="'Inter','IBM Plex Sans Thai',sans-serif">${D.budget.total.replace(' บาท', '')}</text>
        <text x="120" y="135" text-anchor="middle" font-size="11.5" font-weight="600" fill="#64748b" font-family="'IBM Plex Sans Thai',sans-serif">บาท (งบรวม 6 เดือน)</text>
      </svg>
    `;

    budgetLegendEl.innerHTML = D.budget.items
      .map(
        (b, i) => `
        <div class="budget-acc-item" data-bidx="${i}">
          <button type="button" class="budget-acc-trigger" aria-expanded="false">
            <span class="budget-acc-left">
              <span class="budget-dot" style="background:${colors[i % colors.length]}"></span>
              <span class="budget-acc-cat">${b.category}</span>
            </span>
            <span class="budget-acc-right">
              <span class="budget-acc-amt">
                <strong>${b.amount} บ.</strong>
                <small>${b.pct.toFixed(1)}%</small>
              </span>
              <span class="budget-acc-chevron" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </span>
            </span>
          </button>
          <div class="budget-acc-panel">${b.detail}</div>
        </div>
      `
      )
      .join('');

    const toggleBudgetItem = (idx) => {
      const item = budgetLegendEl.querySelector(`.budget-acc-item[data-bidx="${idx}"]`);
      const slice = budgetChartEl.querySelector(`.budget-slice[data-bidx="${idx}"]`);
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      const btn = item.querySelector('.budget-acc-trigger');
      if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (slice) slice.classList.toggle('is-active', isOpen);
    };

    budgetLegendEl.querySelectorAll('.budget-acc-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = btn.closest('.budget-acc-item').dataset.bidx;
        toggleBudgetItem(idx);
      });
    });

    budgetChartEl.querySelectorAll('.budget-slice').forEach((slice) => {
      slice.addEventListener('click', () => toggleBudgetItem(slice.dataset.bidx));
    });
  }

  // ---------- 7. Populate Impacts & 3-Phase Roadmap ----------
  const impactGrid = document.getElementById('impact-grid');
  if (impactGrid) {
    impactGrid.innerHTML = D.impacts
      .map(
        (im) => `
        <div class="impact-card">
          <div class="impact-metric">${im.metric}</div>
          <h3 class="impact-title">${im.title}</h3>
          <p class="impact-desc">${im.desc}</p>
          <div class="impact-source">${im.source}</div>
        </div>
      `
      )
      .join('');
  }

  const roadmapGrid = document.getElementById('roadmap-grid');
  if (roadmapGrid) {
    const phaseIcons = [
      // Phase 1: Shield Check (Regulatory + OEM + B2C Launch)
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      // Phase 2: Hospital / B2B Healthcare
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>',
      // Phase 3: Globe (Global Expansion & Standalone App)
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    ];
    const arrowHtml = `
      <div class="roadmap-arrow" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="4" y1="12" x2="19" y2="12"></line>
          <polyline points="13 6 19 12 13 18"></polyline>
        </svg>
      </div>
    `;
    roadmapGrid.innerHTML = D.roadmap
      .map(
        (r, i) => `
        <div class="roadmap-card">
          <div class="roadmap-top">
            <div class="roadmap-icon" aria-hidden="true">${phaseIcons[i % phaseIcons.length]}</div>
            <div class="roadmap-phase">Phase ${i + 1} · ${r.phase}</div>
          </div>
          <h3 class="roadmap-title">${r.title}</h3>
          <ul class="roadmap-list">
            ${r.points.map((pt) => `<li>${pt}</li>`).join('')}
          </ul>
        </div>
        ${i < D.roadmap.length - 1 ? arrowHtml : ''}
      `
      )
      .join('');
  }

  // ---------- 8. Populate Q&A Accordion ----------
  const qaListEl = document.getElementById('qa-list');
  if (qaListEl) {
    qaListEl.innerHTML = D.qaList
      .map(
        (item, idx) => `
        <div class="qa-item ${idx === 0 ? 'is-open' : ''}">
          <button type="button" class="qa-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span class="qa-q-wrap">
              <span class="qa-badge">Q${idx + 1}</span>
              <span class="qa-question">${item.q}</span>
            </span>
            <span class="qa-chevron" aria-hidden="true">+</span>
          </button>
          <div class="qa-panel">
            <p class="qa-answer">${item.a}</p>
            ${item.ref ? `<div class="qa-ref"><strong>แหล่งอ้างอิง:</strong> ${item.ref}</div>` : ''}
          </div>
        </div>
      `
      )
      .join('');

    qaListEl.querySelectorAll('.qa-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.qa-item');
        const isOpen = parent.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  // ---------- 9. Populate Footer Team Info ----------
  setText('footer-team', D.brand.team.teamName);
  setText('footer-members', D.brand.team.members);
  setText('footer-inst', D.brand.team.institution);
  setText('footer-note', D.brand.team.competitionNote);

  // ---------- 10. Mobile Navigation Toggle ----------
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => navLinks.classList.remove('is-open'));
    });
  }
  // ---------- 11. Proportional Image-Like Scaling for Doctor-Ready Report ----------
  function scaleDoctorReport() {
    const outer = document.getElementById('report-scale-outer');
    const card = document.getElementById('doctor-report-card');
    if (!outer || !card) return;

    const baseWidth = 700;
    const availWidth = outer.clientWidth;
    if (availWidth >= baseWidth) {
      card.style.width = '100%';
      card.style.transform = 'none';
      outer.style.height = 'auto';
    } else {
      const scale = availWidth / baseWidth;
      card.style.width = baseWidth + 'px';
      card.style.transform = `scale(${scale})`;
      outer.style.height = Math.ceil(card.offsetHeight * scale) + 'px';
    }
  }

  window.addEventListener('resize', scaleDoctorReport);
  window.addEventListener('load', scaleDoctorReport);
  scaleDoctorReport();
  setTimeout(scaleDoctorReport, 300);
})();
