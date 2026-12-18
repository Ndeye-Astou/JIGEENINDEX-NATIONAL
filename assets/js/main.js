/* ============================================================================
   JIGEENINDEX SENEGAL — Script principal
   ----------------------------------------------------------------------------
   Ce fichier gère TOUTES les interactions et le rendu des données sur les
   14 pages du site. Il est organisé en sections claires.

   Sections :
   1.  État global (langue)
   2.  Traductions (FR/EN)
   3.  Navigation (fallback)
   4.  Menu mobile
   5.  Dropdowns desktop
   6.  Modales
   7.  Back to top
   8.  Helpers
   9.  Hero slider
   10. Rendu des données (piliers, indicateurs, récipiendaires, etc.)
   11. Graphiques SVG (radar, barres, ligne, carte)
   12. Filtres et interactions
   13. Initialisation au chargement
   ============================================================================ */

/* ============================================================================
   1. ÉTAT GLOBAL
   ============================================================================ */
window.JIGEEN_STATE = {
  lang: localStorage.getItem('jigeenindex_lang') || 'fr'
};

/* ============================================================================
   2. TRADUCTIONS FR / EN
   ============================================================================ */
function setLanguage(lang) {
  window.JIGEEN_STATE.lang = lang;
  localStorage.setItem('jigeenindex_lang', lang);
  applyTranslations();
  document.querySelectorAll('#langSwitcher, #langSwitcherMobile').forEach(sel => {
    if (sel) sel.value = lang;
  });
}

function applyTranslations() {
  const lang = window.JIGEEN_STATE.lang;
  const dict = (window.TRANSLATIONS && window.TRANSLATIONS[lang]) || {};

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  document.documentElement.lang = lang;
}

/* ============================================================================
   3. NAVIGATION (fallback pour anciens onclick="navigateTo(...)")
   ============================================================================ */
function navigateTo(page) {
  const pageMap = {
    'accueil':       'index.html',
    'dashboard':     'dashboard.html',
    'cartographie':  'cartographie.html',
    'indicateurs':   'indicateurs.html',
    'jigeenindeer':  'jigeenindeer.html',
    'bibliotheque':  'bibliotheque.html',
    'signalement':   'signalement.html',
    'evenements':    'evenements.html',
    'partenaires':   'partenaires.html',
    'opportunites':  'opportunites.html',
    'commissions':   'commissions.html',
    'about':         'about.html',
    'contact':       'contact.html',
    'legal':         'legal.html'
  };
  window.location.href = pageMap[page] || 'index.html';
}

/* ============================================================================
   4. MENU MOBILE
   ============================================================================ */
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.classList.toggle('open');
  document.body.classList.toggle('menu-open');
}

function toggleAccordion(btn) {
  btn.classList.toggle('open');
  const content = btn.nextElementSibling;
  if (content) content.classList.toggle('open');
}

/* ============================================================================
   5. DROPDOWNS DESKTOP
   ============================================================================ */
function initDropdowns() {
  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    const trigger = dd.querySelector('.nav-item, .nav-link');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.nav-dropdown.open').forEach(o => {
        if (o !== dd) o.classList.remove('open');
      });
      dd.classList.toggle('open');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-dropdown.open').forEach(dd => dd.classList.remove('open'));
  });
}

/* ============================================================================
   6. MODALES
   ============================================================================ */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}

function closeModal(event, id) {
  if (event && event.target.id !== id) return;
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}

/* ============================================================================
   7. BACK TO TOP
   ============================================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================================
   8. HELPERS
   ============================================================================ */
function formatNumber(n, decimals = 1) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  const locale = window.JIGEEN_STATE.lang === 'fr' ? 'fr-FR' : 'en-US';
  return Number(n).toLocaleString(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

function getPillar(id) {
  return (window.JIGEEN && window.JIGEEN.PILLARS.find(p => p.id === id)) || null;
}

function pillarName(pillar) {
  if (!pillar) return '';
  return pillar[window.JIGEEN_STATE.lang] || pillar.fr;
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function refreshIcons() {
  if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
}

function getCurrentLang() {
  return window.JIGEEN_STATE.lang;
}

/* ============================================================================
   9. HERO SLIDER (page d'accueil)
   ============================================================================ */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('heroDots');
  if (!slides.length || !dotsContainer) return;

  let current = 0;
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(i) {
    slides[current].classList.remove('active');
    dotsContainer.children[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    dotsContainer.children[current].classList.add('active');
  }

  setInterval(() => goTo((current + 1) % slides.length), 6000);
}

/* ============================================================================
   10. RENDU DES DONNÉES
   ============================================================================ */

/* ---------- Page d'accueil : stats ---------- */
function renderHomeStats() {
  const container = document.getElementById('homeStats');
  if (!container || !window.JIGEEN) return;

  const stats = [
    { num: window.JIGEEN.INDICATORS.length, label: getCurrentLang() === 'fr' ? 'Indicateurs' : 'Indicators' },
    { num: window.JIGEEN.REGIONS.length,    label: getCurrentLang() === 'fr' ? 'Régions' : 'Regions' },
    { num: window.JIGEEN.PILLARS.length,    label: getCurrentLang() === 'fr' ? 'Piliers' : 'Pillars' },
    { num: window.JIGEEN.RECIPIENTS.length, label: getCurrentLang() === 'fr' ? 'Récipiendaires' : 'Recipients' }
  ];

  container.innerHTML = stats.map(s => `
    <div class="stat-item" style="background:var(--light);padding:1.25rem;border-radius:0.75rem">
      <div class="stat-num">${s.num}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
}

/* ---------- Piliers (aperçu accueil + grille about) ---------- */
function renderPillarsPreview() {
  const container = document.getElementById('pillarPreview');
  if (!container || !window.JIGEEN) return;
  const lang = getCurrentLang();

  container.innerHTML = window.JIGEEN.PILLARS.map(p => {
    const count = window.JIGEEN.INDICATORS.filter(i => i.pillarId === p.id).length;
    return `
      <div class="pillar-card" style="border-left-color:${p.color}">
        <div class="pillar-icon" style="background:${p.color}">
          <i data-lucide="${p.icon}" style="width:1.5rem;height:1.5rem"></i>
        </div>
        <h3>${escapeHtml(p[lang] || p.fr)}</h3>
        <p>${count} ${lang === 'fr' ? 'indicateurs' : 'indicators'}</p>
      </div>
    `;
  }).join('');
  refreshIcons();
}

function renderPillarsGrid() {
  const container = document.getElementById('pillarsGrid');
  if (!container || !window.JIGEEN) return;
  const lang = getCurrentLang();

  container.innerHTML = window.JIGEEN.PILLARS.map(p => {
    const count = window.JIGEEN.INDICATORS.filter(i => i.pillarId === p.id).length;
    return `
      <div class="pillar-card" style="border-left-color:${p.color}">
        <div class="pillar-icon" style="background:${p.color}">
          <i data-lucide="${p.icon}" style="width:1.5rem;height:1.5rem"></i>
        </div>
        <h3>${escapeHtml(p[lang] || p.fr)}</h3>
        <p>${count} ${lang === 'fr' ? 'indicateurs' : 'indicators'}</p>
      </div>
    `;
  }).join('');
  refreshIcons();
}

/* ---------- Aperçu dashboard (accueil) ---------- */
function renderDashboardPreview() {
  if (!window.JIGEEN) return;
  const lang = getCurrentLang();

  const score = computeGlobalScore();
  const scoreEl = document.getElementById('previewScore');
  if (scoreEl) scoreEl.textContent = score !== null ? score.toFixed(1) : '—';

  const container = document.getElementById('previewTopPillars');
  if (!container) return;

  const pillarScores = computePillarScores();
  const sorted = Object.entries(pillarScores)
    .filter(([, v]) => v !== null)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (!sorted.length) {
    container.innerHTML = `<p style="color:var(--text-soft);font-size:0.9rem">${lang === 'fr' ? 'Données en cours de consolidation.' : 'Data being consolidated.'}</p>`;
    return;
  }

  container.innerHTML = sorted.map(([pid, val]) => {
    const pillar = getPillar(Number(pid));
    return `
      <div style="margin-bottom:0.75rem">
        <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:0.25rem">
          <span>${escapeHtml(pillarName(pillar))}</span>
          <strong style="color:var(--violet)">${val.toFixed(1)}</strong>
        </div>
        <div style="height:6px;background:var(--light);border-radius:999px;overflow:hidden">
          <div style="width:${Math.min(val, 100)}%;height:100%;background:${pillar ? pillar.color : 'var(--violet)'}"></div>
        </div>
      </div>
    `;
  }).join('');
}

/* ---------- Aperçu carte (accueil) ---------- */
function renderPreviewMap() {
  const container = document.getElementById('previewMap');
  if (!container || !window.JIGEEN) return;
  const lang = getCurrentLang();

  container.innerHTML = window.JIGEEN.REGIONS.map(r => {
    const p = r.poverty;
    const color = p === null ? '#e5e7eb' : getPovertyColor(p);
    return `
      <div style="background:${color};padding:0.5rem;border-radius:0.5rem;text-align:center;font-size:0.75rem;font-weight:600;color:${p === null ? 'var(--text-soft)' : 'white'}">
        ${escapeHtml(r[lang] || r.fr)}
      </div>
    `;
  }).join('');
}

/* ---------- Page indicateurs ---------- */
let indicatorFilters = { pillar: 'all', year: 'all', search: '', sort: 'default' };

function renderIndicatorsPage() {
  const tbody = document.getElementById('indicatorTable');
  if (!tbody || !window.JIGEEN) return;
  const lang = getCurrentLang();

  let list = window.JIGEEN.INDICATORS.filter(ind => {
    if (indicatorFilters.pillar !== 'all' && ind.pillarId !== Number(indicatorFilters.pillar)) return false;
    if (indicatorFilters.year !== 'all' && ind.year !== Number(indicatorFilters.year)) return false;
    if (indicatorFilters.search) {
      const q = indicatorFilters.search.toLowerCase();
      const hay = ((ind.fr || '') + ' ' + (ind.en || '')).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (indicatorFilters.sort === 'score_desc') list = [...list].sort((a, b) => b.value - a.value);
  if (indicatorFilters.sort === 'score_asc')  list = [...list].sort((a, b) => a.value - b.value);
  if (indicatorFilters.sort === 'name_asc')   list = [...list].sort((a, b) => (a[lang] || a.fr).localeCompare(b[lang] || b.fr));
  if (indicatorFilters.sort === 'name_desc')  list = [...list].sort((a, b) => (b[lang] || b.fr).localeCompare(a[lang] || a.fr));

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:2rem;color:var(--text-soft)">${lang === 'fr' ? 'Aucun indicateur trouvé.' : 'No indicator found.'}</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(ind => {
    const pillar = getPillar(ind.pillarId);
    const unit = ind.unit === '%' ? '%' : ' ' + (ind.unit || '');
    return `
      <tr style="border-bottom:1px solid var(--border);cursor:pointer" onclick="showIndicatorDetail(${ind.id})">
        <td style="padding:.85rem 1rem;color:var(--text-soft)">${ind.id}</td>
        <td style="padding:.85rem 1rem;font-weight:500">${escapeHtml(ind[lang] || ind.fr)}</td>
        <td style="padding:.85rem 1rem;font-size:.85rem">${escapeHtml(pillarName(pillar))}</td>
        <td style="padding:.85rem 1rem;text-align:center;font-weight:700;color:var(--violet)">${formatNumber(ind.value, 2)}${unit}</td>
        <td style="padding:.85rem 1rem;text-align:center">${ind.year}</td>
        <td style="padding:.85rem 1rem;text-align:center;font-size:.8rem">${lang === 'fr' ? 'Validé' : 'Validated'}</td>
        <td style="padding:.85rem 1rem;font-size:.8rem;color:var(--violet)">→</td>
      </tr>
    `;
  }).join('');
}

function filterIndicators() {
  const pillarSel = document.getElementById('pillarFilter');
  const yearSel = document.getElementById('indYearFilter');
  const sortSel = document.getElementById('sortIndicators');
  const searchInput = document.getElementById('indSearch');

  if (pillarSel) indicatorFilters.pillar = pillarSel.value;
  if (yearSel) indicatorFilters.year = yearSel.value;
  if (sortSel) indicatorFilters.sort = sortSel.value;
  if (searchInput) indicatorFilters.search = searchInput.value;

  renderIndicatorsPage();
}

function populateIndicatorFilters() {
  const pillarSel = document.getElementById('pillarFilter');
  const yearSel = document.getElementById('indYearFilter');
  if (!window.JIGEEN) return;
  const lang = getCurrentLang();

  if (pillarSel && pillarSel.children.length <= 1) {
    window.JIGEEN.PILLARS.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = pillarName(p);
      pillarSel.appendChild(opt);
    });
  }

  if (yearSel && yearSel.children.length <= 1) {
    const years = [...new Set(window.JIGEEN.INDICATORS.map(i => i.year))].sort((a, b) => b - a);
    years.forEach(y => {
      const opt = document.createElement('option');
      opt.value = y;
      opt.textContent = y;
      yearSel.appendChild(opt);
    });
  }
}

/* ---------- Page dashboard ---------- */
function renderKPIs() {
  const container = document.getElementById('kpiCards');
  if (!container || !window.JIGEEN) return;
  const lang = getCurrentLang();

  const kpis = [
    { label: lang === 'fr' ? 'Indicateurs' : 'Indicators', value: window.JIGEEN.INDICATORS.length, color: '#6C4AB6' },
    { label: lang === 'fr' ? 'Régions' : 'Regions', value: window.JIGEEN.REGIONS.length, color: '#F2C94C' },
    { label: lang === 'fr' ? 'Piliers' : 'Pillars', value: window.JIGEEN.PILLARS.length, color: '#52b788' },
    { label: lang === 'fr' ? 'Récipiendaires' : 'Recipients', value: window.JIGEEN.RECIPIENTS.length, color: '#e76f51' },
    { label: lang === 'fr' ? 'Sources' : 'Sources', value: 8, color: '#1d3557' }
  ];

  container.innerHTML = kpis.map(k => `
    <div style="background:white;border:1px solid var(--border);border-radius:0.75rem;padding:1rem;text-align:center">
      <div style="font-family:var(--font-heading);font-size:1.75rem;font-weight:800;color:${k.color}">${k.value}</div>
      <div style="font-size:0.8rem;color:var(--text-soft);margin-top:0.25rem">${k.label}</div>
    </div>
  `).join('');
}

function renderScoreRing() {
  const ring = document.getElementById('scoreRing');
  const text = document.getElementById('scoreText');
  if (!ring || !text) return;

  const score = computeGlobalScore();
  if (score === null) {
    text.textContent = '—';
    return;
  }

  const pct = Math.min(score, 100) / 100;
  const circumference = 2 * Math.PI * 58;
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference * (1 - pct);
  text.textContent = score.toFixed(1);
}

function renderPillarBars() {
  const container = document.getElementById('pillarBars');
  if (!container || !window.JIGEEN) return;

  const scores = computePillarScores();
  container.innerHTML = window.JIGEEN.PILLARS.map(p => {
    const score = scores[p.id];
    const pct = score !== null ? Math.min(score, 100) : 0;
    return `
      <div>
        <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:0.35rem">
          <span style="font-weight:500">${escapeHtml(pillarName(p))}</span>
          <strong style="color:${p.color}">${score !== null ? score.toFixed(1) : '—'}</strong>
        </div>
        <div style="height:8px;background:var(--light);border-radius:999px;overflow:hidden">
          <div style="width:${pct}%;height:100%;background:${p.color};transition:width 0.6s ease"></div>
        </div>
      </div>
    `;
  }).join('');
}

function populateCompareRegions() {
  if (!window.JIGEEN) return;
  const lang = getCurrentLang();
  const selA = document.getElementById('compareRegionA');
  const selB = document.getElementById('compareRegionB');
  if (!selA || !selB) return;

  const options = window.JIGEEN.REGIONS.map(r =>
    `<option value="${r.id}">${escapeHtml(r[lang] || r.fr)}</option>`
  ).join('');

  selA.innerHTML = options;
  selB.innerHTML = options;
  if (selB.options.length > 1) selB.selectedIndex = 1;
}

function renderRegionComparison() {
  const container = document.getElementById('regionComparison');
  if (!container || !window.JIGEEN) return;
  const lang = getCurrentLang();

  const withData = window.JIGEEN.REGIONS.filter(r => r.poverty !== null);
  if (!withData.length) {
    container.innerHTML = `<p style="color:var(--text-soft);font-size:0.9rem">${lang === 'fr' ? 'Les taux de pauvreté régionaux (ANSD, ESPS 2018) sont en cours de saisie.' : 'Regional poverty rates (ANSD, ESPS 2018) being entered.'}</p>`;
    return;
  }

  const sorted = [...withData].sort((a, b) => a.poverty - b.poverty);
  container.innerHTML = sorted.map(r => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0;border-bottom:1px solid var(--border)">
      <span style="font-weight:500">${escapeHtml(r[lang] || r.fr)}</span>
      <div style="display:flex;align-items:center;gap:0.75rem">
        <span style="font-size:0.85rem;color:var(--text-soft)">${r.poverty}%</span>
        <div style="width:80px;height:6px;background:var(--light);border-radius:999px;overflow:hidden">
          <div style="width:${r.poverty}%;height:100%;background:${getPovertyColor(r.poverty)}"></div>
        </div>
      </div>
    </div>
  `).join('');
}

function compareRegions() {
  const selA = document.getElementById('compareRegionA');
  const selB = document.getElementById('compareRegionB');
  const result = document.getElementById('compareResult');
  if (!selA || !selB || !result || !window.JIGEEN) return;

  const lang = getCurrentLang();
  const rA = window.JIGEEN.REGIONS.find(r => r.id === selA.value);
  const rB = window.JIGEEN.REGIONS.find(r => r.id === selB.value);
  if (!rA || !rB) return;

  if (rA.poverty === null || rB.poverty === null) {
    result.innerHTML = `<p style="color:var(--text-soft);font-size:0.9rem">${lang === 'fr' ? 'Les données de pauvreté régionales sont en cours de saisie (ANSD ESPS 2018).' : 'Regional poverty data being entered (ANSD ESPS 2018).'}</p>`;
    return;
  }

  const diff = rA.poverty - rB.poverty;
  result.innerHTML = `
    <div style="background:var(--light);border-radius:0.75rem;padding:1rem">
      <p style="margin-bottom:0.5rem"><strong>${escapeHtml(rA[lang] || rA.fr)}</strong> : ${rA.poverty}%</p>
      <p style="margin-bottom:0.5rem"><strong>${escapeHtml(rB[lang] || rB.fr)}</strong> : ${rB.poverty}%</p>
      <p style="color:${diff > 0 ? '#e76f51' : '#52b788'};font-weight:600">
        ${lang === 'fr' ? 'Écart' : 'Difference'} : ${Math.abs(diff).toFixed(1)} ${lang === 'fr' ? 'points' : 'points'}
      </p>
    </div>
  `;
}

function exportDashboardData() {
  if (!window.JIGEEN) return;
  const lang = getCurrentLang();
  const headers = lang === 'fr'
    ? ['ID', 'Pilier', 'Indicateur', 'Valeur', 'Unité', 'Année', 'Source']
    : ['ID', 'Pillar', 'Indicator', 'Value', 'Unit', 'Year', 'Source'];

  const rows = window.JIGEEN.INDICATORS.map(ind => {
    const pillar = getPillar(ind.pillarId);
    return [ind.id, pillarName(pillar), ind[lang] || ind.fr, ind.value, ind.unit, ind.year, ind.source];
  });

  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
    .join('\n');

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `jigeenindex-indicateurs-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
}

/* ---------- Page cartographie ---------- */
function renderSenegalMap() {
  const svg = document.getElementById('senegalMap');
  if (!svg || !window.JIGEEN) return;
  const lang = getCurrentLang();

  // Grille SVG 4×4 des 14 régions
  const cols = 4;
  const cellW = 130;
  const cellH = 95;
  const padding = 15;

  let html = '';
  window.JIGEEN.REGIONS.forEach((r, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = padding + col * (cellW + padding);
    const y = padding + row * (cellH + padding);
    const color = r.poverty === null ? '#e5e7eb' : getPovertyColor(r.poverty);
    const textColor = r.poverty === null ? '#6B7280' : 'white';
    const label = r[lang] || r.fr;
    const value = r.poverty !== null ? r.poverty.toFixed(1) + '%' : '—';

    html += `
      <g style="cursor:pointer" onclick="showRegionDetail('${r.id}')">
        <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="8" fill="${color}" stroke="white" stroke-width="2"/>
        <text x="${x + cellW / 2}" y="${y + cellH / 2 - 5}" text-anchor="middle" fill="${textColor}" font-size="13" font-weight="600" font-family="DM Sans">${escapeHtml(label)}</text>
        <text x="${x + cellW / 2}" y="${y + cellH / 2 + 15}" text-anchor="middle" fill="${textColor}" font-size="11" font-family="DM Sans">${value}</text>
      </g>
    `;
  });

  svg.setAttribute('viewBox', `0 0 ${padding * 2 + cols * (cellW + padding)} ${padding * 2 + Math.ceil(14 / cols) * (cellH + padding)}`);
  svg.innerHTML = html;
}

function showRegionDetail(regionId) {
  const detail = document.getElementById('regionDetail');
  if (!detail || !window.JIGEEN) return;
  const lang = getCurrentLang();
  const r = window.JIGEEN.REGIONS.find(x => x.id === regionId);
  if (!r) return;

  detail.innerHTML = `
    <h3 style="font-family:var(--font-heading);color:var(--deep);margin-bottom:0.75rem">${escapeHtml(r[lang] || r.fr)}</h3>
    <p style="font-size:0.9rem;color:var(--text-soft);margin-bottom:0.5rem">
      <strong>${lang === 'fr' ? 'Taux de pauvreté' : 'Poverty rate'} :</strong>
      ${r.poverty !== null ? r.poverty.toFixed(1) + '%' : (lang === 'fr' ? 'En cours de saisie (ANSD, ESPS 2018)' : 'Being entered (ANSD, ESPS 2018)')}
    </p>
    <p style="font-size:0.75rem;color:var(--text-soft);margin-top:1rem">
      ${lang === 'fr' ? 'Source : ANSD, ESPS 2018' : 'Source: ANSD, ESPS 2018'}
    </p>
  `;
}

/* ---------- Page commission JIGEENINDEER ---------- */
let recipientFilters = { search: '', category: 'all', year: 'all' };

function renderRecipients() {
  const gallery = document.getElementById('leadersGallery');
  const countEl = document.getElementById('recipientCount');
  const emptyEl = document.getElementById('recipientEmpty');
  if (!gallery || !window.JIGEEN) return;
  const lang = getCurrentLang();

  let list = window.JIGEEN.RECIPIENTS.filter(r => {
    if (recipientFilters.search) {
      const q = recipientFilters.search.toLowerCase();
      if (!(r.name || '').toLowerCase().includes(q) && !(r.role || '').toLowerCase().includes(q)) return false;
    }
    if (recipientFilters.category !== 'all' && r.category !== recipientFilters.category) return false;
    if (recipientFilters.year !== 'all' && r.year !== Number(recipientFilters.year)) return false;
    return true;
  });

  if (countEl) {
    countEl.textContent = `${list.length} ${lang === 'fr' ? 'récipiendaire(s)' : 'recipient(s)'}`;
  }

  if (!list.length) {
    gallery.innerHTML = '';
    if (emptyEl) emptyEl.classList.remove('hidden');
    return;
  }
  if (emptyEl) emptyEl.classList.add('hidden');

  gallery.innerHTML = list.map(r => `
    <div class="recipient-card" onclick="showRecipientDetail(${r.id})" style="background:white;border-radius:0.75rem;overflow:hidden;box-shadow:var(--shadow-sm)">
      <div class="recipient-img" style="height:11rem;background:var(--light);overflow:hidden">
        <img src="${escapeHtml(r.photo)}" alt="${escapeHtml(r.name)}" style="width:100%;height:100%;object-fit:cover"
             onerror="this.style.display='none'; this.parentElement.classList.add('avatar-fallback'); this.parentElement.innerHTML='<span style=\\'color:white;font-family:Playfair Display;font-weight:700;font-size:1.5rem\\'>${escapeHtml((r.name || '?').charAt(0))}</span>'">
      </div>
      <div style="padding:0.75rem;text-align:center">
        <h3 style="font-size:0.9rem;color:var(--deep);font-weight:600;margin-bottom:0.25rem">${escapeHtml(r.name)}</h3>
        <p style="font-size:0.75rem;color:var(--text-soft)">${escapeHtml(r.role || '—')}</p>
      </div>
    </div>
  `).join('');
}

function filterRecipients() {
  const searchInput = document.getElementById('recipientSearch');
  const categorySel = document.getElementById('recipientCategory');
  const yearSel = document.getElementById('recipientYear');

  if (searchInput) recipientFilters.search = searchInput.value;
  if (categorySel) recipientFilters.category = categorySel.value;
  if (yearSel) recipientFilters.year = yearSel.value;
  renderRecipients();
}

function resetRecipientFilters() {
  recipientFilters = { search: '', category: 'all', year: 'all' };
  const searchInput = document.getElementById('recipientSearch');
  const categorySel = document.getElementById('recipientCategory');
  const yearSel = document.getElementById('recipientYear');
  if (searchInput) searchInput.value = '';
  if (categorySel) categorySel.value = 'all';
  if (yearSel) yearSel.value = 'all';
  renderRecipients();
}

function showRecipientDetail(id) {
  if (!window.JIGEEN) return;
  const r = window.JIGEEN.RECIPIENTS.find(x => x.id === id);
  if (!r) return;
  const lang = getCurrentLang();

  const avatar = document.getElementById('modalRecipientAvatar');
  const nameEl = document.getElementById('modalRecipientName');
  const roleEl = document.getElementById('modalRecipientRole');
  const body = document.getElementById('modalRecipientBody');

  if (avatar) {
    avatar.innerHTML = `<img src="${escapeHtml(r.photo)}" alt="${escapeHtml(r.name)}" style="width:100%;height:100%;object-fit:cover" onerror="this.parentElement.classList.add('avatar-fallback'); this.parentElement.innerHTML='<span style=\\'color:white;font-weight:700;font-size:2rem\\'>${escapeHtml((r.name || '?').charAt(0))}</span>'">`;
  }
  if (nameEl) nameEl.textContent = r.name;
  if (roleEl) roleEl.textContent = r.role || (lang === 'fr' ? 'Récipiendaire JIGEENINDEER' : 'JIGEENINDEER Recipient');

  if (body) {
    body.innerHTML = `
      ${r.bio ? `<p>${escapeHtml(r.bio)}</p>` : `<p style="color:var(--text-soft)">${lang === 'fr' ? 'Biographie en cours de rédaction.' : 'Biography being written.'}</p>`}
      ${r.year ? `<p><strong>${lang === 'fr' ? 'Année du trophée' : 'Trophy year'} :</strong> ${r.year}</p>` : ''}
      ${r.category ? `<p><strong>${lang === 'fr' ? 'Catégorie' : 'Category'} :</strong> ${escapeHtml(r.category)}</p>` : ''}
      <p style="color:var(--text-soft);font-size:0.8rem;margin-top:1rem">
        ${lang === 'fr' ? 'Trophée JIGEENINDEER — JEADER' : 'JIGEENINDEER Trophy — JEADER'}
      </p>
    `;
  }
  openModal('recipientModal');
}

/* ---------- Événements ---------- */
function renderEvents() {
  const grid = document.getElementById('eventsGrid');
  const list = document.getElementById('eventsList');
  if (!window.JIGEEN || (!grid && !list)) return;
  const lang = getCurrentLang();

  if (grid) {
    grid.innerHTML = window.JIGEEN.EVENTS.map(ev => `
      <div class="card" style="padding:0;overflow:hidden">
        <div style="height:12rem;background:var(--light);overflow:hidden">
          <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.title)}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">
        </div>
        <div style="padding:1.25rem">
          <p style="font-size:0.75rem;color:var(--gold);font-weight:600;margin-bottom:0.5rem">${escapeHtml(ev.date)}</p>
          <h3 style="font-size:1rem;color:var(--deep);margin-bottom:0.5rem">${escapeHtml(ev.title)}</h3>
          <p style="font-size:0.85rem;color:var(--text-soft)">${escapeHtml(ev.description)}</p>
        </div>
      </div>
    `).join('');
  }

  if (list) {
    list.innerHTML = window.JIGEEN.EVENTS.map(ev => `
      <div class="card">
        <div style="display:flex;gap:1rem;align-items:flex-start">
          <div style="width:8rem;height:6rem;border-radius:0.5rem;overflow:hidden;flex-shrink:0;background:var(--light)">
            <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.title)}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">
          </div>
          <div style="flex:1">
            <p style="font-size:0.75rem;color:var(--gold);font-weight:600;margin-bottom:0.35rem">${escapeHtml(ev.date)} · ${ev.year}</p>
            <h3 style="font-size:1.05rem;color:var(--deep);margin-bottom:0.5rem">${escapeHtml(ev.title)}</h3>
            <p style="font-size:0.85rem;color:var(--text-soft)">${escapeHtml(ev.description)}</p>
          </div>
        </div>
      </div>
    `).join('');
  }
}

/* ---------- Partenaires ---------- */
function renderPartners() {
  const grid = document.getElementById('partnersGrid');
  if (!grid || !window.JIGEEN) return;

  grid.innerHTML = window.JIGEEN.PARTNERS.map(p => `
    <div class="card" style="text-align:center;padding:1.5rem">
      <div style="height:5rem;display:flex;align-items:center;justify-content:center;margin-bottom:1rem">
        <img src="${escapeHtml(p.logo)}" alt="${escapeHtml(p.name)}" class="partner-logo" onerror="this.style.display='none'">
      </div>
      <h3 style="font-size:0.9rem;color:var(--deep);margin-bottom:0.5rem">${escapeHtml(p.name)}</h3>
      <p style="font-size:0.75rem;color:var(--text-soft)">${escapeHtml(p.description)}</p>
    </div>
  `).join('');
}

/* ---------- Bibliothèque ---------- */
function renderLibrary() {
  const grid = document.getElementById('libraryGrid');
  if (!grid || !window.JIGEEN) return;

  grid.innerHTML = window.JIGEEN.LIBRARY.map(doc => `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:0.75rem">
        <span style="background:var(--violet);color:white;padding:0.25rem 0.75rem;border-radius:999px;font-size:0.7rem;font-weight:600">${escapeHtml(doc.category)}</span>
        <span style="color:var(--text-soft);font-size:0.8rem">${doc.year}</span>
      </div>
      <h3 style="font-size:1rem;color:var(--deep);margin-bottom:0.5rem">${escapeHtml(doc.title)}</h3>
      <p style="font-size:0.85rem;color:var(--text-soft);margin-bottom:0.75rem">${escapeHtml(doc.description)}</p>
      <p style="font-size:0.75rem;color:var(--violet);font-weight:600">${escapeHtml(doc.author)}</p>
    </div>
  `).join('');
}

/* ---------- Opportunités ---------- */
function renderOpportunities() {
  const list = document.getElementById('opportunitiesList');
  if (!list || !window.JIGEEN) return;

  list.innerHTML = window.JIGEEN.OPPORTUNITIES.map(op => `
    <div class="card">
      <div style="display:flex;gap:1rem;align-items:flex-start">
        <div style="width:3rem;height:3rem;border-radius:0.75rem;background:var(--violet);color:white;display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <i data-lucide="${escapeHtml(op.icon)}" style="width:1.5rem;height:1.5rem"></i>
        </div>
        <div style="flex:1">
          <h3 style="font-size:1.05rem;color:var(--deep);margin-bottom:0.5rem">${escapeHtml(op.title)}</h3>
          <p style="font-size:0.9rem;color:var(--text-soft);margin-bottom:0.75rem">${escapeHtml(op.description)}</p>
          <a href="${op.action === 'commissions' ? 'commissions.html' : 'contact.html'}" class="btn btn-violet btn-sm">${getCurrentLang() === 'fr' ? 'En savoir plus →' : 'Learn more →'}</a>
        </div>
      </div>
    </div>
  `).join('');
  refreshIcons();
}

/* ---------- Commissions ---------- */
function renderCommissions() {
  const grid = document.getElementById('commissionsGrid');
  if (!grid || !window.JIGEEN) return;

  grid.innerHTML = window.JIGEEN.COMMISSIONS.map(c => `
    <div class="card" style="cursor:pointer;border-left:4px solid ${c.color}" onclick="showCommissionDetail(${c.id})">
      <div style="width:3rem;height:3rem;border-radius:0.75rem;background:${c.color};color:white;display:flex;align-items:center;justify-content:center;margin-bottom:1rem">
        <i data-lucide="${escapeHtml(c.icon)}" style="width:1.5rem;height:1.5rem"></i>
      </div>
      <h3 style="font-size:1.05rem;color:var(--deep);margin-bottom:0.35rem">${escapeHtml(c.name)}</h3>
      <p style="font-size:0.8rem;color:var(--gold);font-weight:600;margin-bottom:0.75rem">${escapeHtml(c.slogan)}</p>
      <p style="font-size:0.85rem;color:var(--text-soft)">${escapeHtml(c.description.slice(0, 100))}${c.description.length > 100 ? '…' : ''}</p>
    </div>
  `).join('');
  refreshIcons();
}

function showCommissionDetail(id) {
  if (!window.JIGEEN) return;
  const c = window.JIGEEN.COMMISSIONS.find(x => x.id === id);
  if (!c) return;

  const iconEl = document.getElementById('modalCommissionIcon');
  const nameEl = document.getElementById('modalCommissionName');
  const sloganEl = document.getElementById('modalCommissionSlogan');
  const bodyEl = document.getElementById('modalCommissionBody');

  if (iconEl) {
    iconEl.style.background = c.color;
    iconEl.innerHTML = `<i data-lucide="${escapeHtml(c.icon)}" style="width:2rem;height:2rem;color:white"></i>`;
  }
  if (nameEl) nameEl.textContent = c.name;
  if (sloganEl) sloganEl.textContent = c.slogan;
  if (bodyEl) bodyEl.innerHTML = `<p>${escapeHtml(c.description)}</p>`;

  openModal('commissionModal');
  refreshIcons();
}

/* ---------- Formulaire signalement : régions ---------- */
function populateReportRegions() {
  const sel = document.getElementById('reportRegion');
  if (!sel || !window.JIGEEN || sel.children.length > 0) return;
  const lang = getCurrentLang();

  window.JIGEEN.REGIONS.forEach(r => {
    const opt = document.createElement('option');
    opt.value = r.id;
    opt.textContent = r[lang] || r.fr;
    sel.appendChild(opt);
  });
}

/* ---------- Détail indicateur (modal) ---------- */
function showIndicatorDetail(id) {
  if (!window.JIGEEN) return;
  const ind = window.JIGEEN.INDICATORS.find(i => i.id === id);
  if (!ind) return;
  const lang = getCurrentLang();
  const pillar = getPillar(ind.pillarId);

  const titleEl = document.getElementById('modalIndicatorTitle');
  const bodyEl = document.getElementById('modalIndicatorBody');

  if (titleEl) titleEl.textContent = ind[lang] || ind.fr;
  if (bodyEl) {
    const unit = ind.unit === '%' ? '%' : ' ' + (ind.unit || '');
    bodyEl.innerHTML = `
      <p><strong>${lang === 'fr' ? 'Définition' : 'Definition'} :</strong> ${escapeHtml(ind['def_' + lang] || ind.def_fr)}</p>
      <p><strong>${lang === 'fr' ? 'Valeur' : 'Value'} :</strong> ${formatNumber(ind.value, 2)}${unit}</p>
      <p><strong>${lang === 'fr' ? 'Année' : 'Year'} :</strong> ${ind.year}</p>
      <p><strong>${lang === 'fr' ? 'Source' : 'Source'} :</strong> ${escapeHtml(ind.source)}</p>
      <p><strong>${lang === 'fr' ? 'Pilier' : 'Pillar'} :</strong> ${escapeHtml(pillarName(pillar))}</p>
    `;
  }
  openModal('indicatorModal');
}

/* ============================================================================
   11. GRAPHIQUES SVG (radar, ligne, carte)
   ============================================================================ */

/* Calcul du score global (moyenne des indicateurs en %) */
function computeGlobalScore() {
  if (!window.JIGEEN) return null;
  const pctInds = window.JIGEEN.INDICATORS.filter(i => i.unit === '%');
  if (!pctInds.length) return null;
  return pctInds.reduce((s, i) => s + i.value, 0) / pctInds.length;
}

/* Calcul du score par pilier (moyenne des indicateurs en % du pilier) */
function computePillarScores() {
  if (!window.JIGEEN) return {};
  const scores = {};
  window.JIGEEN.PILLARS.forEach(p => {
    const inds = window.JIGEEN.INDICATORS.filter(i => i.pillarId === p.id && i.unit === '%');
    if (inds.length > 0) {
      scores[p.id] = inds.reduce((s, i) => s + i.value, 0) / inds.length;
    } else {
      scores[p.id] = null;
    }
  });
  return scores;
}

/* Couleur selon taux de pauvreté */
function getPovertyColor(poverty) {
  if (poverty === null || poverty === undefined) return '#e5e7eb';
  if (poverty < 25) return '#52b788';
  if (poverty < 40) return '#a7c957';
  if (poverty < 50) return '#f4a261';
  if (poverty < 60) return '#e76f51';
  return '#9d0208';
}

/* Radar chart des 9 piliers */
function renderRadar() {
  const svg = document.getElementById('radarChart');
  if (!svg || !window.JIGEEN) return;

  const scores = computePillarScores();
  const pillars = window.JIGEEN.PILLARS;
  const n = pillars.length;
  const cx = 150, cy = 150, r = 100;

  let html = '';

  // Grille (5 cercles concentriques)
  [0.2, 0.4, 0.6, 0.8, 1].forEach(f => {
    html += `<circle cx="${cx}" cy="${cy}" r="${r * f}" fill="none" stroke="#e5e7eb" stroke-width="1"/>`;
  });

  // Axes
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    html += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e5e7eb" stroke-width="1"/>`;
  }

  // Labels
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
    const lx = cx + (r + 18) * Math.cos(angle);
    const ly = cy + (r + 18) * Math.sin(angle);
    const pillar = pillars[i];
    const shortName = (pillar[getCurrentLang()] || pillar.fr).split(' ').slice(0, 2).join(' ');
    html += `<text x="${lx}" y="${ly}" text-anchor="middle" font-size="9" fill="#6B7280" font-family="DM Sans">${escapeHtml(shortName)}</text>`;
  }

  // Polygone des scores
  const points = pillars.map((p, i) => {
    const score = scores[p.id] || 0;
    const value = Math.min(score, 100) / 100;
    const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
    return [cx + r * value * Math.cos(angle), cy + r * value * Math.sin(angle)];
  });

  html += `<polygon points="${points.map(p => p.join(',')).join(' ')}" fill="rgba(108,74,182,0.25)" stroke="#6C4AB6" stroke-width="2"/>`;

  points.forEach(([x, y]) => {
    html += `<circle cx="${x}" cy="${y}" r="3" fill="#6C4AB6"/>`;
  });

  svg.innerHTML = html;
}

/* Line chart (barres horizontales des 6 indicateurs les plus intéressants) */
function renderLineChart() {
  const svg = document.getElementById('lineChart');
  if (!svg || !window.JIGEEN) return;

  const indicators = window.JIGEEN.INDICATORS
    .filter(i => i.unit === '%')
    .slice(0, 6);

  if (!indicators.length) {
    svg.innerHTML = `<text x="250" y="120" text-anchor="middle" font-size="12" fill="#6B7280" font-family="DM Sans">${getCurrentLang() === 'fr' ? 'Données en cours' : 'Data coming'}</text>`;
    return;
  }

  const w = 500, h = 240, barH = 25, gap = 12, top = 20, left = 200;
  let html = '';

  indicators.forEach((ind, i) => {
    const y = top + i * (barH + gap);
    const value = Math.min(ind.value, 100);
    const barW = (w - left - 60) * (value / 100);
    const label = (ind[getCurrentLang()] || ind.fr).slice(0, 22);

    html += `<text x="10" y="${y + barH / 2 + 4}" font-size="10" fill="#6B7280" font-family="DM Sans">${escapeHtml(label)}${(ind[getCurrentLang()] || ind.fr).length > 22 ? '…' : ''}</text>`;
    html += `<rect x="${left}" y="${y}" width="${barW}" height="${barH}" rx="4" fill="#6C4AB6"/>`;
    html += `<text x="${left + barW + 8}" y="${y + barH / 2 + 4}" font-size="11" font-weight="600" fill="#0B3C5D" font-family="DM Sans">${ind.value}%</text>`;
  });

  svg.innerHTML = html;
}

/* ============================================================================
   12. INITIALISATION AU CHARGEMENT
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Langue
  applyTranslations();
  document.querySelectorAll('#langSwitcher, #langSwitcherMobile').forEach(sel => {
    sel.value = window.JIGEEN_STATE.lang;
    sel.addEventListener('change', (e) => setLanguage(e.target.value));
  });

  // Menu mobile
  const toggleBtn = document.getElementById('mobileToggle');
  if (toggleBtn) toggleBtn.addEventListener('click', toggleMobileMenu);
  const closeBtn = document.getElementById('mobileClose');
  if (closeBtn) closeBtn.addEventListener('click', toggleMobileMenu);

  // Dropdowns
  initDropdowns();

  // Back to top
  initBackToTop();

  // Slider hero
  initHeroSlider();

  // Icônes Lucide
  refreshIcons();

  // Rendus conditionnels selon la page
  renderHomeStats();
  renderPillarsPreview();
  renderPillarsGrid();
  renderDashboardPreview();
  renderPreviewMap();
  populateIndicatorFilters();
  renderIndicatorsPage();
  renderKPIs();
  renderScoreRing();
  renderPillarBars();
  populateCompareRegions();
  renderRegionComparison();
  renderSenegalMap();
  renderRecipients();
  renderEvents();
  renderPartners();
  renderLibrary();
  renderOpportunities();
  renderCommissions();
  populateReportRegions();
  renderRadar();
  renderLineChart();

  // Re-render on language change
  document.addEventListener('langchange', () => {
    renderHomeStats();
    renderPillarsPreview();
    renderPillarsGrid();
    renderDashboardPreview();
    renderPreviewMap();
    renderIndicatorsPage();
    renderKPIs();
    renderPillarBars();
    renderRegionComparison();
    renderSenegalMap();
    renderRecipients();
    renderEvents();
    renderPartners();
    renderLibrary();
    renderOpportunities();
    renderCommissions();
    renderRadar();
    renderLineChart();
  });
});

/* ============================================================================
   EXPORT GLOBAL (pour onclick="..." dans les pages HTML)
   ============================================================================ */
window.setLanguage           = setLanguage;
window.applyTranslations     = applyTranslations;
window.navigateTo            = navigateTo;
window.toggleMobileMenu      = toggleMobileMenu;
window.toggleAccordion       = toggleAccordion;
window.openModal             = openModal;
window.closeModal            = closeModal;
window.formatNumber          = formatNumber;
window.getPillar             = getPillar;
window.pillarName            = pillarName;
window.escapeHtml            = escapeHtml;
window.refreshIcons          = refreshIcons;
window.filterIndicators      = filterIndicators;
window.filterRecipients      = filterRecipients;
window.resetRecipientFilters = resetRecipientFilters;
window.compareRegions        = compareRegions;
window.exportDashboardData   = exportDashboardData;
window.showIndicatorDetail   = showIndicatorDetail;
window.showRecipientDetail   = showRecipientDetail;
window.showCommissionDetail  = showCommissionDetail;
window.showRegionDetail      = showRegionDetail;
window.computeGlobalScore    = computeGlobalScore;
window.computePillarScores   = computePillarScores;
window.getPovertyColor       = getPovertyColor;