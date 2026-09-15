/**
 * LenDenClub Lending Dashboard — Production Financial Application
 * Client-side workbook parsing, strict financial reconciliation, and modular view routing.
 */

(() => {
  'use strict';

  // Core DOM query selectors
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];

  // Application State
  const state = {
    report: null,
    loans: [],
    filtered: [],
    sort: { key: 'loanId', dir: 1 },
    fileName: '',
    loadedAt: '',
    activeView: 'upload', // 'upload' | 'dashboard'
    theme: localStorage.getItem('ld_theme') || 'light',
    columnPrefs: {},
    // Pagination states
    tablePage: 1,
    tablePageSize: 10,
    riskPage: 1,
    riskPageSize: 10,
    progressPage: 1,
    progressPageSize: 10,
    // Print expansion flag
    isPrinting: false
  };

  // View Metadata for Header Title/Subtitle synchronization
  const VIEW_META = {
    upload: {
      title: 'Upload Report',
      subtitle: 'Select or drag & drop your official LenDenClub Manual Lending Excel workbook.'
    },
    dashboard: {
      title: 'Lending Dashboard',
      subtitle: 'Executive overview of your LenDenClub P2P lending portfolio.'
    },
    portfolio: {
      title: 'Loan Portfolio',
      subtitle: 'Capital recovery split, disbursed vs. outstanding balances, and progress.'
    },
    analytics: {
      title: 'Portfolio Analytics',
      subtitle: 'Earnings comparison, interest rate tiers, borrower scores, and insights.'
    },
    repayments: {
      title: 'Repayment Health',
      subtitle: 'Repayment activity, borrower participation, and loan state completion.'
    },
    risk: {
      title: 'Borrower & Risk Analysis',
      subtitle: 'Days past due (DPD) monitoring, NPA metrics, and at-risk loan accounts.'
    },
    table: {
      title: 'All Loans Table',
      subtitle: 'Searchable, filterable, and exportable loan-level records.'
    },
    report: {
      title: 'Workbook Summary & Glossary',
      subtitle: 'Direct values extracted from report summary and official definitions.'
    }
  };

  // Table Column Definitions
  const COLS = [
    { k: 'index', l: '#', type: 'index' },
    { k: 'loanId', l: 'Loan ID', type: 'text', mono: true },
    { k: 'borrowerName', l: 'Borrower Name', type: 'text' },
    { k: 'disbursed', l: 'Loan Amount', type: 'money' },
    { k: 'rate', l: 'Interest Rate', type: 'percent' },
    { k: 'tenure', l: 'Tenure', type: 'months' },
    { k: 'principalReceived', l: 'Principal Received', type: 'money' },
    { k: 'interestReceived', l: 'Interest Received', type: 'money' },
    { k: 'status', l: 'Status', type: 'status' },
    { k: 'dpd', l: 'DPD', type: 'number' },
    { k: 'orderId', l: 'Order ID', type: 'text', mono: true },
    { k: 'disbursementDate', l: 'Disbursed Date', type: 'date' },
    { k: 'totalReceived', l: 'Total Received', type: 'money' },
    { k: 'platformFee', l: 'Platform Fee', type: 'money' },
    { k: 'pnl', l: 'P&L', type: 'money' },
    { k: 'score', l: 'Score', type: 'number' },
    { k: 'progress', l: 'Progress', type: 'progress' }
  ];

  const DEFAULT_COLS = {
    index: true,
    loanId: true,
    borrowerName: true,
    disbursed: true,
    rate: true,
    tenure: true,
    principalReceived: true,
    interestReceived: true,
    status: true,
    dpd: true,
    orderId: false,
    disbursementDate: false,
    totalReceived: false,
    platformFee: false,
    pnl: false,
    score: false,
    progress: false
  };

  // Financial Number & Currency Formatters
  const fmtMoney = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(Number(n) || 0);
  const fmtNum = n => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(Number(n) || 0);
  const pct = (n, d = 2) => `${(Number(n) || 0).toFixed(d)}%`;
  const norm = s => String(s ?? '').toLowerCase().replace(/₹/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const num = v => {
    if (v == null || v === '') return 0;
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    const n = parseFloat(String(v).replace(/[₹,%\s]/g, ''));
    return Number.isFinite(n) ? n : 0;
  };
  const esc = s => String(s ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function formatDDMMMYYYY(d, m, y) {
    const dd = String(d).padStart(2, '0');
    const mmm = MONTHS[m] || 'Jan';
    const yyyy = String(y);
    return `${dd}/${mmm}/${yyyy}`;
  }

  function dateText(v) {
    if (!v) return '—';
    if (v instanceof Date && !isNaN(v)) {
      return formatDDMMMYYYY(v.getDate(), v.getMonth(), v.getFullYear());
    }
    if (typeof v === 'number' && v > 20000 && window.XLSX) {
      const p = XLSX.SSF.parse_date_code(v);
      if (p) return formatDDMMMYYYY(p.d, p.m - 1, p.y);
    }
    const s = String(v).trim();
    // Match YYYY-MM-DD
    let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (m) {
      return formatDDMMMYYYY(+m[3], +m[2] - 1, +m[1]);
    }
    // Match DD-MM-YYYY or DD/MM/YYYY
    m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if (m) {
      return formatDDMMMYYYY(+m[1], +m[2] - 1, +m[3]);
    }
    // Match DD-MMM-YYYY or DD/MMM/YYYY or DD MMM YYYY
    m = s.match(/^(\d{1,2})[-/\s]([A-Za-z]{3})[-/\s](\d{4})/);
    if (m) {
      const mi = MONTHS.findIndex(mo => mo.toLowerCase() === m[2].toLowerCase());
      if (mi >= 0) return formatDDMMMYYYY(+m[1], mi, +m[3]);
    }
    const parsed = new Date(s);
    if (!isNaN(parsed) && parsed.getFullYear() > 1900) {
      return formatDDMMMYYYY(parsed.getDate(), parsed.getMonth(), parsed.getFullYear());
    }
    return s;
  }

  function parseDateMs(v) {
    if (!v) return 0;
    if (v instanceof Date) return v.getTime();
    if (typeof v === 'number' && v > 20000 && window.XLSX) {
      const p = XLSX.SSF.parse_date_code(v);
      return p ? new Date(p.y, p.m - 1, p.d).getTime() : 0;
    }
    const s = String(v).trim();
    let m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]).getTime();
    m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]).getTime();
    return Date.parse(s) || 0;
  }

  function setError(msg) {
    const el = $('#errorBox');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function clearError() {
    const el = $('#errorBox');
    if (el) el.classList.add('hidden');
  }

  // Preferences Storage
  function readPrefs() {
    try {
      state.columnPrefs = { ...DEFAULT_COLS, ...JSON.parse(localStorage.getItem('ld_columns') || '{}') };
    } catch {
      state.columnPrefs = { ...DEFAULT_COLS };
    }
  }

  function savePrefs() {
    localStorage.setItem('ld_columns', JSON.stringify(state.columnPrefs));
  }

  function setupColumnToggles() {
    const c = $('#columnToggles');
    if (!c) return;
    c.innerHTML = '';
    COLS.forEach(col => {
      if (col.k === 'index') return;
      const row = document.createElement('label');
      row.className = 'toggle-row';
      row.innerHTML = `<span>${esc(col.l)}</span><input class="custom-switch" type="checkbox" ${state.columnPrefs[col.k] ? 'checked' : ''}>`;
      row.querySelector('input').onchange = e => {
        state.columnPrefs[col.k] = e.target.checked;
        savePrefs();
        renderTable();
      };
      c.appendChild(row);
    });
  }

  // Theme Management
  function applyTheme(theme) {
    state.theme = theme;
    document.body.classList.remove('theme-light', 'theme-dark');
    document.body.classList.add(`theme-${theme}`);
    localStorage.setItem('ld_theme', theme);
  }

  function toggleTheme() {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  // =========================================================================
  // VIEW ROUTER: UNIFIED SINGLE DASHBOARD + UPLOAD SWITCHER
  // =========================================================================
  function switchView(viewName) {
    if (viewName === 'upload') {
      state.activeView = 'upload';
      $('#uploadSection')?.classList.remove('hidden');
      $('#dashboardContent')?.classList.add('hidden');
      $('#printBtn')?.classList.add('hidden');
      $('#headerExportWrap')?.classList.add('hidden');
      $('#resetBtn')?.classList.add('hidden');
      $('#headerExportMenu')?.classList.add('hidden');

      const pageTitleEl = $('#pageTitle');
      const pageSubtitleEl = $('#pageSubtitle');
      if (pageTitleEl) pageTitleEl.textContent = 'Upload Report';
      if (pageSubtitleEl) pageSubtitleEl.textContent = 'Select or drag & drop your official LenDenClub Manual Lending Excel workbook.';
    } else {
      state.activeView = 'dashboard';
      $('#uploadSection')?.classList.add('hidden');
      $('#dashboardContent')?.classList.remove('hidden');
      $('#printBtn')?.classList.remove('hidden');
      $('#headerExportWrap')?.classList.remove('hidden');
      $('#resetBtn')?.classList.remove('hidden');

      const pageTitleEl = $('#pageTitle');
      const pageSubtitleEl = $('#pageSubtitle');
      if (pageTitleEl) pageTitleEl.textContent = 'LenDenClub Lending Dashboard';
      if (pageSubtitleEl) pageSubtitleEl.textContent = 'Comprehensive P2P lending portfolio analysis and financial reporting.';
    }

    closeSidebar();
  }

  // =========================================================================
  // FINANCIAL DERIVATIONS (100% UNCHANGED BUSINESS RULES)
  // =========================================================================
  function derive(r, loans) {
    const sum = k => loans.reduce((a, x) => a + (+x[k] || 0), 0);
    const count = fn => loans.filter(fn).length;
    const total = loans.length;
    const paid = count(x => (x.totalReceived > 0) || (x.principalReceived > 0));
    const pending = total - paid;
    const active = count(x => x.status === 'ACTIVE');
    const closed = count(x => x.status === 'CLOSED');
    const overdue = count(x => x.dpd > 0);
    const onTime = total - overdue;
    const fully = count(x => x.disbursed > 0 && (x.principalReceived + 0.005 >= x.disbursed));
    const npaLoans = count(x => x.npa > 0 || (x.status && x.status.includes('NPA')));
    const overdueOutstanding = loans.filter(x => x.dpd > 0).reduce((a, x) => a + Math.max(0, x.disbursed - x.principalReceived), 0);
    const totalDisbursed = sum('disbursed') || r.summary.disbursed || 1;
    const weightedRate = loans.reduce((a, x) => a + (x.rate * x.disbursed), 0) / totalDisbursed;
    const avgScore = total ? sum('score') / total : 0;
    const illustrative = sum('illustrative');
    const illustrativeGain = illustrative - sum('disbursed');

    const rowSums = {
      disbursed: sum('disbursed'),
      totalReceived: sum('totalReceived'),
      principalReceived: sum('principalReceived'),
      interestReceived: sum('interestReceived'),
      platformFee: sum('platformFee'),
      pnl: sum('pnl'),
      npa: sum('npa')
    };

    const recovery = r.summary.disbursed ? (r.summary.principalReceived / r.summary.disbursed) * 100 : 0;
    const remaining = 100 - recovery;
    const bankCredit = r.summary.principalReceived + r.summary.interestReceived;
    const bankCreditGap = bankCredit - r.summary.totalReceived;

    return {
      total, paid, pending, active, closed, overdue, onTime, fully, npaLoans,
      overdueOutstanding, weightedRate, avgScore, illustrative, illustrativeGain,
      rowSums, recovery, remaining, bankCredit, bankCreditGap
    };
  }

  // Parse LenDenClub Excel Workbook
  function findRow(rows, needle) {
    return rows.findIndex(r => r.some(v => norm(v) === norm(needle)));
  }

  function extractDefinitions(rows) {
    const text = rows.slice(0, 4).flat().map(String).join('\n');
    const keys = [
      'Disbursement Amount', 'Total Amount Received', 'Principal Received',
      'Interest Received', 'NPA Amount', 'Platform Fee',
      'Principal Outstanding', 'Repayment Amount (illustrative)'
    ];
    const out = [];
    keys.forEach(k => {
      const start = text.indexOf(k + ':');
      if (start < 0) return;
      let end = text.length;
      for (const k2 of keys) {
        const x = text.indexOf(k2 + ':', start + k.length + 1);
        if (x > start && x < end) end = x;
      }
      out.push({ term: k, desc: text.slice(start + k.length + 1, end).trim() });
    });
    return out;
  }

  function parseWorkbook(wb) {
    let candidate = null;
    for (const name of wb.SheetNames) {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, defval: '', raw: true, blankrows: false });
      const headerIdx = rows.findIndex(r => r.some(v => norm(v) === 'loan id') && r.some(v => norm(v).includes('disbursed amount')));
      const summaryIdx = findRow(rows, 'Manual Lending Summary');
      if (headerIdx >= 0 && summaryIdx >= 0) {
        candidate = { name, rows, headerIdx, summaryIdx };
        break;
      }
    }

    if (!candidate) {
      throw new Error('Compatible LenDenClub Manual Lending report structure was not found. Expected “Manual Lending Summary” and a loan table containing “Loan ID”.');
    }

    const { rows, headerIdx } = candidate;
    const kv = {};
    for (let i = 0; i < headerIdx; i++) {
      const r = rows[i];
      if (r.length >= 2 && String(r[0]).trim() && r[1] !== '') {
        kv[norm(r[0])] = r[1];
      }
    }

    const get = (...aliases) => {
      for (const a of aliases) {
        const k = norm(a);
        if (k in kv) return kv[k];
      }
      return '';
    };

    const headers = rows[headerIdx].map(v => String(v ?? '').trim());
    const hnorm = headers.map(norm);
    const idx = (...aliases) => {
      for (const a of aliases) {
        const x = hnorm.indexOf(norm(a));
        if (x >= 0) return x;
      }
      return -1;
    };

    const map = {
      orderId: idx('Order ID'),
      loanId: idx('Loan ID'),
      borrowerName: idx('Borrower Name', 'Borrower'),
      disbursementDate: idx('Disbursement Date'),
      disbursed: idx('Disbursed Amount (₹)', 'Disbursed Amount'),
      repaymentType: idx('Repayment Type'),
      repaymentStart: idx('Repayment Start Date (expected)', 'Repayment Start Date'),
      illustrative: idx('Total Repayment Amount (illustrative) (₹)', 'Total Repayment Amount (illustrative)'),
      totalReceived: idx('Total Amount Received (₹)', 'Total Amount Received'),
      principalReceived: idx('Principal Received (₹)', 'Principal Received'),
      interestReceived: idx('Interest Received (₹)', 'Interest Received'),
      platformFee: idx('Platform Fee (₹)', 'Platform Fee'),
      pnl: idx('Profit & Loss (₹)', 'Profit & Loss'),
      npa: idx('NPA'),
      status: idx('Loan Status'),
      closureDate: idx('Loan Closure/NPA Date'),
      dpd: idx('DPD (days past due)', 'DPD'),
      rate: idx('Interest Rate (%)', 'Interest Rate'),
      tenure: idx('Tenure (months)', 'Tenure'),
      score: idx('LenDenClub Score')
    };

    if (map.loanId < 0 || map.disbursed < 0 || map.totalReceived < 0) {
      throw new Error('The loan table is missing required columns (Loan ID, Disbursed Amount or Total Amount Received).');
    }

    const loans = [];
    for (let i = headerIdx + 1; i < rows.length; i++) {
      const r = rows[i];
      if (!String(r[map.loanId] ?? '').trim()) continue;
      const o = {};
      for (const [k, j] of Object.entries(map)) {
        o[k] = j >= 0 ? r[j] : '';
      }
      ['disbursed', 'illustrative', 'totalReceived', 'principalReceived', 'interestReceived', 'platformFee', 'pnl', 'npa', 'dpd', 'rate', 'tenure', 'score'].forEach(k => o[k] = num(o[k]));
      o.status = String(o.status || 'ACTIVE').trim().toUpperCase();
      o.progress = o.disbursed ? Math.min(100, (o.principalReceived / o.disbursed) * 100) : 0;
      loans.push(o);
    }

    if (!loans.length) {
      throw new Error('The report was recognized, but no loan records were found.');
    }

    const report = {
      sheet: candidate.name,
      lender: {
        name: get('Name'),
        userId: get('User ID'),
        email: get('Registered Email'),
        mobile: get('Registered Mobile Number')
      },
      from: get('From Date'),
      to: get('To Date'),
      summary: {
        disbursed: num(get('Disbursed Amount')),
        totalReceived: num(get('Total Amount Received')),
        principalReceived: num(get('Principal Received')),
        interestReceived: num(get('Interest Received')),
        npa: num(get('NPA Amount')),
        platformFee: num(get('Platform Fee')),
        outstanding: num(get('Principal Outstanding Amount', 'Principal Outstanding'))
      },
      definitions: extractDefinitions(rows),
      headers
    };

    report.derived = derive(report, loans);
    return { report, loans };
  }

  // =========================================================================
  // DOM RENDERING ORCHESTRATOR
  // =========================================================================
  function renderAll() {
    if (!state.report) {
      renderEmptyStates();
      return;
    }

    const r = state.report;

    // Date Chip & Status
    $('#dateChipDate').textContent = `${dateText(r.from)} → ${dateText(r.to)}`;
    $('#dateChipStatus').textContent = 'Report Loaded';
    $('#bannerFileName').textContent = state.fileName;
    $('#bannerFileTime').textContent = state.loadedAt;

    renderReconciliation();
    renderPriorityGrid();
    renderSecondaryKPIs();
    renderPrincipalOverview();
    renderIncomeOverview();
    renderLoanStatusOverview();
    renderRecentLoans();
    renderPortfolioView();
    renderAnalyticsView();
    renderRepaymentsView();
    renderRiskView();
    renderTable();
    renderReportView();
  }

  function renderEmptyStates() {
    $('#dateChipDate').textContent = 'No Report Loaded';
    $('#dateChipStatus').textContent = 'Awaiting upload';

    // Zero Priority Cards
    $('#priorityGrid').innerHTML = [
      { theme: 'card-bank', icon: 'wallet', label: 'Bank Credited', tip: 'Principal Received + Interest Received', val: '₹0.00', sub: 'Principal + Interest' },
      { theme: 'card-principal', icon: 'coins', label: 'Principal Received', tip: 'Principal amount returned', val: '₹0.00', sub: 'Credited to your account' },
      { theme: 'card-interest', icon: 'trend', label: 'Interest Received', tip: 'Interest earnings received', val: '₹0.00', sub: 'Credited to your account' },
      { theme: 'card-overdue', icon: 'clock', label: 'Overdue Count', tip: 'Loans past due', val: '0', sub: 'Loans past due >' },
      { theme: 'card-npa', icon: 'alert', label: 'NPA Count', tip: 'Non-performing assets', val: '0', sub: 'Non-performing assets' }
    ].map(c => `
      <article class="priority-card ${c.theme}">
        <div class="priority-card-top">
          <div class="priority-card-title-group">
            <div class="priority-icon-badge"><img src="assets/icons/${c.icon}.svg" alt=""></div>
            <span class="priority-card-label">${esc(c.label)}</span>
          </div>
          <button class="metric-info-btn" type="button" data-tooltip="${esc(c.tip)}">i</button>
        </div>
        <div class="priority-card-value">${c.val}</div>
        <div class="priority-card-sub">${c.sub}</div>
      </article>
    `).join('');

    // Zero Secondary Cards
    $('#kpiGrid').innerHTML = [
      ['coins', 'Total Invested', '₹0.00', 'Across 0 loans'],
      ['clock', 'Principal Outstanding', '₹0.00', '0.00% of total'],
      ['briefcase', 'Platform Fee (Info)', '₹0.00', 'Already deducted'],
      ['check-circle', 'Loans Repaid', '0 / 0', '0.00%'],
      ['sync', 'Active Loans', '0', 'Total loans'],
      ['flag', 'Closed Loans', '0', 'Fully repaid']
    ].map(([icon, label, val, sub]) => `
      <article class="secondary-card">
        <div class="secondary-card-icon"><img src="assets/icons/${icon}.svg" alt=""></div>
        <div class="secondary-card-content">
          <span class="secondary-card-label">${esc(label)}</span>
          <span class="secondary-card-value">${val}</span>
          <span class="secondary-card-sub">${esc(sub)}</span>
        </div>
      </article>
    `).join('');

    // Placeholder chart states
    const emptyDonut = `
      <div class="donut-visual" style="background: #e2e8f0;">
        <div class="donut-center-hole">
          <span class="donut-stat-main">0%</span>
          <span class="donut-stat-sub">No Data</span>
        </div>
      </div>
      <div class="donut-legend-list">
        <p style="font-size: 11.5px; color: var(--text-muted);">Please upload an Excel report to view charts.</p>
      </div>
    `;

    const po = $('#principalOverviewContainer');
    const lo = $('#loanStatusOverviewContainer');
    const io = $('#incomeOverviewContainer');
    if (po) po.innerHTML = emptyDonut;
    if (lo) lo.innerHTML = emptyDonut;
    if (io) io.innerHTML = `<p style="padding: 20px; text-align: center; color: var(--text-muted);">Awaiting report upload to generate income charts.</p>`;

    // Table empty states
    const fullTbody = $('#fullLoanTbody');
    const riskTbody = $('#riskTbody');
    const loanProg = $('#loanProgress');
    if (fullTbody) fullTbody.innerHTML = `<tr><td colspan="15" style="text-align: center; padding: 24px; color: var(--text-muted);">No report loaded. Select a file to view loans.</td></tr>`;
    if (riskTbody) riskTbody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 24px; color: var(--text-muted);">No overdue accounts found.</td></tr>`;
    if (loanProg) loanProg.innerHTML = `<p style="padding: 16px; text-align: center; color: var(--text-muted);">Awaiting report upload.</p>`;

    const tc = $('#tableCount');
    const pi = $('#tablePageInfo');
    const rc = $('#riskTableCount');
    const rp = $('#riskPageInfo');
    const pp = $('#progressPageInfo');
    if (tc) tc.textContent = 'Showing 0 of 0 loans';
    if (pi) pi.textContent = 'Page 1 of 1';
    if (rc) rc.textContent = 'Showing 0 of 0 overdue accounts';
    if (rp) rp.textContent = 'Page 1 of 1';
    if (pp) pp.textContent = 'Page 1 of 1';
  }

  function renderReconciliation() {
    const r = state.report;
    const d = r.derived;
    const checks = [
      ['Disbursed', r.summary.disbursed, d.rowSums.disbursed],
      ['Total received', r.summary.totalReceived, d.rowSums.totalReceived],
      ['Principal received', r.summary.principalReceived, d.rowSums.principalReceived],
      ['Interest received', r.summary.interestReceived, d.rowSums.interestReceived],
      ['Platform fee', r.summary.platformFee, d.rowSums.platformFee],
      ['NPA', r.summary.npa, d.rowSums.npa]
    ];

    const bad = checks.filter(x => Math.abs(x[1] - x[2]) > 0.05);
    const el = $('#reconcileWarning');
    if (!el) return;

    if (!bad.length) {
      el.classList.add('hidden');
      return;
    }

    el.innerHTML = `<strong>Data Reconciliation Note:</strong> Summary and row totals differ slightly for ${bad.map(x => `${esc(x[0])} (${fmtMoney(x[1])} vs ${fmtMoney(x[2])})`).join(', ')}. Official KPI cards reference the primary report summary.`;
    el.classList.remove('hidden');
  }

  function renderPriorityGrid() {
    const r = state.report;
    const d = r.derived;

    const cards = [
      {
        theme: 'card-bank',
        icon: 'wallet',
        label: 'Bank Credited',
        tooltip: 'Principal Received + Interest Received. Treated as money credited to your account. Platform fee is not deducted again.',
        value: fmtMoney(d.bankCredit),
        sub: 'Principal + Interest'
      },
      {
        theme: 'card-principal',
        icon: 'coins',
        label: 'Principal Received',
        tooltip: 'Principal amount already returned and credited to your account.',
        value: fmtMoney(r.summary.principalReceived),
        sub: 'Credited to your account'
      },
      {
        theme: 'card-interest',
        icon: 'trend',
        label: 'Interest Received',
        tooltip: 'Interest earnings received and credited to your account.',
        value: fmtMoney(r.summary.interestReceived),
        sub: 'Credited to your account'
      },
      {
        theme: 'card-overdue',
        icon: 'clock',
        label: 'Overdue Count',
        tooltip: 'Number of active loans currently with DPD (days past due) greater than 0.',
        value: String(d.overdue),
        sub: 'Loans past due &gt;'
      },
      {
        theme: 'card-npa',
        icon: 'alert',
        label: 'NPA Count',
        tooltip: 'Non-performing asset loan accounts in default or tagged as NPA.',
        value: String(d.npaLoans),
        sub: 'Non-performing assets'
      }
    ];

    $('#priorityGrid').innerHTML = cards.map(c => `
      <article class="priority-card ${c.theme}">
        <div class="priority-card-top">
          <div class="priority-card-title-group">
            <div class="priority-icon-badge"><img src="assets/icons/${c.icon}.svg" alt=""></div>
            <span class="priority-card-label">${esc(c.label)}</span>
          </div>
          <button class="metric-info-btn" type="button" data-tooltip="${esc(c.tooltip)}" aria-label="Info">i</button>
        </div>
        <div class="priority-card-value">${c.value}</div>
        <div class="priority-card-sub">${c.sub}</div>
      </article>
    `).join('');
  }

  function renderSecondaryKPIs() {
    const r = state.report;
    const d = r.derived;

    const cards = [
      { icon: 'coins', label: 'Total Invested', value: fmtMoney(r.summary.disbursed), sub: `Across ${d.total} loans` },
      { icon: 'clock', label: 'Principal Outstanding', value: fmtMoney(r.summary.outstanding), sub: `${pct(d.remaining)} of total` },
      { icon: 'briefcase', label: 'Platform Fee (Info)', value: fmtMoney(r.summary.platformFee), sub: 'Already deducted' },
      { icon: 'check-circle', iconCls: 'green-bg', valCls: 'highlight-green', label: 'Loans Repaid', value: `${d.paid} / ${d.total}`, sub: pct((d.paid / d.total) * 100) },
      { icon: 'sync', iconCls: 'blue-bg', label: 'Active Loans', value: String(d.active), sub: 'Total loans' },
      { icon: 'flag', label: 'Closed Loans', value: String(d.closed), sub: 'Fully repaid' }
    ];

    $('#kpiGrid').innerHTML = cards.map(c => `
      <article class="secondary-card">
        <div class="secondary-card-icon ${c.iconCls || ''}"><img src="assets/icons/${c.icon}.svg" alt=""></div>
        <div class="secondary-card-content">
          <span class="secondary-card-label">${esc(c.label)}</span>
          <span class="secondary-card-value ${c.valCls || ''}">${c.value}</span>
          <span class="secondary-card-sub">${esc(c.sub)}</span>
        </div>
      </article>
    `).join('');

    // Supplementary metrics inside collapsible
    const supp = [
      { label: 'Report Total Received', val: fmtMoney(r.summary.totalReceived), sub: Math.abs(d.bankCreditGap) <= 0.05 ? 'Matches Bank Credited' : 'Reconciled separately' },
      { label: 'Report P&L', val: fmtMoney(d.rowSums.pnl), sub: 'Loan-level column total' },
      { label: 'Illustrative Repayment', val: fmtMoney(d.illustrative), sub: 'Expected return across loans' },
      { label: 'Weighted Avg Interest Rate', val: pct(d.weightedRate, 2), sub: 'Weighted by principal amount' }
    ];

    $('#supplementaryKpiGrid').innerHTML = supp.map(s => `
      <div class="raw-item">
        <span class="raw-item-label">${esc(s.label)}</span>
        <div class="raw-item-val">${s.val}</div>
        <div style="font-size: 10.5px; color: var(--text-muted); margin-top: 2px;">${esc(s.sub)}</div>
      </div>
    `).join('');
  }

  // Chart 1: Principal Overview Donut
  function renderPrincipalOverview() {
    const r = state.report;
    const d = r.derived;
    const recPct = Math.max(0, Math.min(100, d.recovery));
    const outPct = 100 - recPct;

    const html = `
      <div class="donut-visual" style="background: conic-gradient(var(--bank-green-badge) 0% ${recPct}%, #93c5fd ${recPct}% 100%);">
        <div class="donut-center-hole">
          <span class="donut-stat-main">${pct(recPct)}</span>
          <span class="donut-stat-sub">Repaid</span>
        </div>
      </div>
      <div class="donut-legend-list">
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--bank-green-badge);"></span>
          <div class="legend-info">
            <span class="legend-label">Principal Received</span>
            <span class="legend-value">${fmtMoney(r.summary.principalReceived)} (${pct(recPct)})</span>
          </div>
        </div>
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: #93c5fd;"></span>
          <div class="legend-info">
            <span class="legend-label">Principal Outstanding</span>
            <span class="legend-value">${fmtMoney(r.summary.outstanding)} (${pct(outPct)})</span>
          </div>
        </div>
        <div class="legend-divider"></div>
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--text-muted);"></span>
          <div class="legend-info">
            <span class="legend-label">Total Invested</span>
            <span class="legend-value">${fmtMoney(r.summary.disbursed)}</span>
          </div>
        </div>
      </div>
    `;

    const el = $('#principalOverviewContainer');
    if (el) el.innerHTML = html;
  }

  // Chart 2: Income Overview Bar Chart
  function renderIncomeOverview() {
    const r = state.report;
    const princ = r.summary.principalReceived;
    const interest = r.summary.interestReceived;
    const maxVal = Math.max(princ, interest, 15000);
    const princHeight = Math.max(6, (princ / maxVal) * 125);
    const intHeight = Math.max(6, (interest / maxVal) * 125);

    const html = `
      <div class="bar-chart-legend">
        <span><i style="width: 8px; height: 8px; border-radius: 50%; background: #2563eb; display: inline-block;"></i> Principal Received</span>
        <span><i style="width: 8px; height: 8px; border-radius: 50%; background: #8b5cf6; display: inline-block;"></i> Interest Received</span>
      </div>
      <div class="bar-chart-stage">
        <div class="bar-y-axis">
          <span>${fmtNum(maxVal / 1000)}K</span>
          <span>${fmtNum((maxVal * 0.66) / 1000)}K</span>
          <span>${fmtNum((maxVal * 0.33) / 1000)}K</span>
          <span>0</span>
        </div>
        <div class="bar-y-gridlines">
          <div class="bar-y-gridline"></div>
          <div class="bar-y-gridline"></div>
          <div class="bar-y-gridline"></div>
          <div class="bar-y-gridline"></div>
        </div>
        <div class="bar-columns-row">
          <div class="bar-column-item">
            <span class="bar-value-pill">${fmtMoney(princ)}</span>
            <div class="bar-fill blue-bar" style="height: ${princHeight}px;"></div>
          </div>
          <div class="bar-column-item">
            <span class="bar-value-pill">${fmtMoney(interest)}</span>
            <div class="bar-fill purple-bar" style="height: ${intHeight}px;"></div>
          </div>
        </div>
      </div>
      <div class="bar-x-labels">
        <span>Principal Received</span>
        <span>Interest Received</span>
      </div>
    `;

    const el = $('#incomeOverviewContainer');
    if (el) el.innerHTML = html;
  }

  // Chart 3: Loan Status Donut
  function renderLoanStatusOverview() {
    const d = state.report.derived;
    const total = d.total || 1;
    const repaidPct = (d.paid / total) * 100;
    const overduePct = (d.overdue / total) * 100;
    const npaPct = (d.npaLoans / total) * 100;

    const stop1 = repaidPct;
    const stop2 = repaidPct + overduePct;

    $('#loanStatusOverviewContainer').innerHTML = `
      <div class="donut-visual" style="background: conic-gradient(var(--bank-green-badge) 0% ${stop1}%, var(--overdue-orange-badge) ${stop1}% ${stop2}%, var(--npa-red-badge) ${stop2}% 100%);">
        <div class="donut-center-hole">
          <span class="donut-stat-main">${d.total}</span>
          <span class="donut-stat-sub">Total Loans</span>
        </div>
      </div>
      <div class="donut-legend-list">
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--bank-green-badge);"></span>
          <div class="legend-info">
            <span class="legend-label">Repaid</span>
            <span class="legend-value">${d.paid} (${pct(repaidPct)})</span>
          </div>
        </div>
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--overdue-orange-badge);"></span>
          <div class="legend-info">
            <span class="legend-label">Overdue</span>
            <span class="legend-value">${d.overdue} (${pct(overduePct)})</span>
          </div>
        </div>
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--npa-red-badge);"></span>
          <div class="legend-info">
            <span class="legend-label">NPA</span>
            <span class="legend-value">${d.npaLoans} (${pct(npaPct)})</span>
          </div>
        </div>
      </div>
    `;
  }

  // Table Cell Formatter
  function renderTableCell(col, x, index) {
    if (col.k === 'index') return `<td>${index + 1}</td>`;
    const v = x[col.k];

    if (col.type === 'money') return `<td class="num-cell">${fmtMoney(v)}</td>`;
    if (col.type === 'percent') return `<td class="num-cell">${pct(v, 2)}</td>`;
    if (col.type === 'months') return `<td class="num-cell">${fmtNum(v)}M</td>`;
    if (col.type === 'number') return `<td class="num-cell">${fmtNum(v)}</td>`;
    if (col.type === 'date') return `<td>${esc(dateText(v))}</td>`;
    if (col.type === 'status') {
      const isOverdue = x.dpd > 0;
      const isRepaid = (x.principalReceived > 0) || (x.status === 'CLOSED');
      const badgeCls = isOverdue ? 'badge-overdue' : (isRepaid ? 'badge-repaid' : 'badge-active');
      const badgeLabel = isOverdue ? 'Overdue' : (isRepaid ? 'Repaid' : 'Active');
      return `<td><span class="badge ${badgeCls}">${badgeLabel}</span></td>`;
    }
    if (col.type === 'progress') {
      return `<td><div style="display:flex;align-items:center;gap:6px;"><div style="width:70px;height:5px;background:#e2e8f0;border-radius:99px;overflow:hidden;"><div style="width:${Math.min(100, v)}%;height:100%;background:#2563eb;"></div></div><span>${pct(v, 0)}</span></div></td>`;
    }

    return `<td class="${col.mono ? 'mono-cell' : ''}">${esc(v || '—')}</td>`;
  }

  // Full Table & Filtering with Pagination Support
  function applyFilters() {
    const q = ($('#loanSearch')?.value || '').trim().toLowerCase();
    const st = $('#statusFilter')?.value || 'all';
    const pay = $('#paymentFilter')?.value || 'all';
    const dpd = $('#dpdFilter')?.value || 'all';

    state.filtered = state.loans.filter(x => {
      const matchQ = !q ||
        String(x.loanId || '').toLowerCase().includes(q) ||
        String(x.orderId || '').toLowerCase().includes(q) ||
        String(x.borrowerName || '').toLowerCase().includes(q);

      const matchSt = (!st || st === 'all') || (x.status === st);
      const matchPay = (!pay || pay === 'all') || (pay === 'paid' ? (x.totalReceived > 0 || x.principalReceived > 0) : (x.totalReceived <= 0 && x.principalReceived <= 0));
      const matchDpd = (!dpd || dpd === 'all') || (dpd === '0' ? x.dpd === 0 : x.dpd > 0);

      return matchQ && matchSt && matchPay && matchDpd;
    });

    state.filtered.sort((a, b) => compare(a, b, state.sort.key) * state.sort.dir);
    state.tablePage = 1;
    renderTable();
  }

  function compare(a, b, k) {
    let x = a[k], y = b[k];
    if (['disbursementDate', 'repaymentStart', 'closureDate'].includes(k)) {
      x = parseDateMs(x);
      y = parseDateMs(y);
    }
    if (typeof x === 'number' || typeof y === 'number') {
      return (+x || 0) - (+y || 0);
    }
    return String(x ?? '').localeCompare(String(y ?? ''));
  }

  function renderTable() {
    if (!state.report) return;

    const visibleCols = COLS.filter(c => state.columnPrefs[c.k]);
    const thead = $('#fullLoanThead');
    const tbody = $('#fullLoanTbody');
    if (!thead || !tbody) return;

    thead.innerHTML = `
      <tr>
        ${visibleCols.map(c => `
          <th data-k="${c.k}">
            ${esc(c.l)}
            ${state.sort.key === c.k ? (state.sort.dir > 0 ? ' ▲' : ' ▼') : ''}
          </th>
        `).join('')}
      </tr>
    `;

    const totalFiltered = state.filtered.length;
    let itemsToRender = state.filtered;
    let start = 0;

    if (!state.isPrinting) {
      const totalPages = Math.max(1, Math.ceil(totalFiltered / state.tablePageSize));
      if (state.tablePage > totalPages) state.tablePage = totalPages;
      if (state.tablePage < 1) state.tablePage = 1;
      start = (state.tablePage - 1) * state.tablePageSize;
      const end = Math.min(start + state.tablePageSize, totalFiltered);
      itemsToRender = state.filtered.slice(start, end);

      const countEl = $('#tableCount');
      if (countEl) {
        if (totalFiltered === 0) {
          countEl.textContent = 'Showing 0 of 0 loans';
        } else {
          const filterSuffix = totalFiltered !== state.loans.length ? ` (filtered from ${state.loans.length})` : '';
          countEl.textContent = `Showing ${start + 1}–${end} of ${totalFiltered} loans${filterSuffix}`;
        }
      }

      const pageInfo = $('#tablePageInfo');
      if (pageInfo) pageInfo.textContent = `Page ${state.tablePage} of ${totalPages}`;
      const prevBtn = $('#tablePrevBtn');
      const nextBtn = $('#tableNextBtn');
      if (prevBtn) prevBtn.disabled = state.tablePage <= 1;
      if (nextBtn) nextBtn.disabled = state.tablePage >= totalPages;
    }

    tbody.innerHTML = itemsToRender.length
      ? itemsToRender.map((x, i) => `<tr>${visibleCols.map(c => renderTableCell(c, x, start + i)).join('')}</tr>`).join('')
      : `<tr><td colspan="${visibleCols.length}" style="text-align: center; padding: 24px; color: var(--text-muted);">No matching loan records found.</td></tr>`;

    thead.querySelectorAll('th').forEach(th => {
      th.onclick = () => {
        const k = th.dataset.k;
        if (!k || k === 'index') return;
        if (state.sort.key === k) {
          state.sort.dir *= -1;
        } else {
          state.sort.key = k;
          state.sort.dir = 1;
        }
        applyFilters();
      };
    });
  }

  // =========================================================================
  // EXPORT FUNCTIONS (CSV & FULL PRINT/PDF ENGINE)
  // =========================================================================
  function downloadCsv(csvContent, filename) {
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function getTodayDateStr() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mmm = MONTHS[d.getMonth()] || 'Jan';
    const yyyy = d.getFullYear();
    return `${dd}_${mmm}_${yyyy}`;
  }

  // Export 1: All Loans CSV
  function exportAllLoansCsv() {
    if (!state.loans.length) return;
    const cols = COLS.filter(c => c.k !== 'index');
    const rows = [
      ['#', ...cols.map(c => c.l)],
      ...state.loans.map((x, i) => [
        i + 1,
        ...cols.map(c => {
          if (c.type === 'date') return dateText(x[c.k]);
          return x[c.k] ?? '';
        })
      ])
    ];
    const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    downloadCsv(csv, `LenDenClub_All_Loans_${getTodayDateStr()}.csv`);
  }

  // Export 2: Filtered Loans CSV (for Table-specific CSV button)
  function exportFilteredLoansCsv() {
    if (!state.filtered.length) return;
    const cols = COLS.filter(c => state.columnPrefs[c.k] && c.k !== 'index');
    const rows = [
      ['#', ...cols.map(c => c.l)],
      ...state.filtered.map((x, i) => [
        i + 1,
        ...cols.map(c => {
          if (c.type === 'date') return dateText(x[c.k]);
          return x[c.k] ?? '';
        })
      ])
    ];
    const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    downloadCsv(csv, `LenDenClub_Loans_Filtered_${getTodayDateStr()}.csv`);
  }

  // Export 3: Overdue Accounts CSV
  function exportOverdueCsv() {
    const overdue = state.loans.filter(x => x.dpd > 0);
    if (!overdue.length) {
      alert('No overdue loans found in this portfolio.');
      return;
    }
    const cols = [
      { k: 'loanId', l: 'Loan ID' },
      { k: 'borrowerName', l: 'Borrower Name' },
      { k: 'disbursed', l: 'Loan Amount (₹)' },
      { k: 'principalReceived', l: 'Principal Received (₹)' },
      { k: 'outstanding', l: 'Principal Outstanding (₹)' },
      { k: 'interestReceived', l: 'Interest Received (₹)' },
      { k: 'rate', l: 'Interest Rate (%)' },
      { k: 'tenure', l: 'Tenure (Months)' },
      { k: 'status', l: 'Status' },
      { k: 'dpd', l: 'DPD (Days Past Due)' },
      { k: 'score', l: 'LenDenClub Score' },
      { k: 'disbursementDate', l: 'Disbursed Date' }
    ];
    const rows = [
      ['#', ...cols.map(c => c.l)],
      ...overdue.map((x, i) => [
        i + 1,
        ...cols.map(c => {
          if (c.k === 'outstanding') return Math.max(0, x.disbursed - x.principalReceived);
          if (c.k === 'disbursementDate') return dateText(x[c.k]);
          return x[c.k] ?? '';
        })
      ])
    ];
    const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    downloadCsv(csv, `LenDenClub_Overdue_Accounts_${getTodayDateStr()}.csv`);
  }

  // Export 4: Portfolio Summary & Metrics CSV
  function exportSummaryCsv() {
    if (!state.report) return;
    const r = state.report;
    const d = r.derived;
    const s = r.summary;
    const l = r.lender;

    const lines = [
      ['LenDenClub Portfolio Summary & Metrics Report'],
      ['Generated On', `"${state.loadedAt}"`],
      ['Source File', `"${state.fileName}"`],
      ['Report Period', `"${dateText(r.from)} to ${dateText(r.to)}"`],
      [],
      ['LENDER ACCOUNT DETAILS'],
      ['Lender Name', `"${l.name || 'Private Lender'}"`],
      ['User ID', `"${l.userId || '—'}"`],
      ['Registered Email', `"${l.email || '—'}"`],
      ['Registered Mobile', `"${l.mobile || '—'}"`],
      [],
      ['PRIMARY FINANCIAL METRICS (₹)'],
      ['Bank Credited (Principal + Interest)', d.bankCredit.toFixed(2)],
      ['Principal Received', s.principalReceived.toFixed(2)],
      ['Interest Received', s.interestReceived.toFixed(2)],
      ['Overdue Loans Count', d.overdue],
      ['NPA Loans Count', d.npaLoans],
      [],
      ['PORTFOLIO TOTALS & BALANCES (₹)'],
      ['Total Principal Disbursed', s.disbursed.toFixed(2)],
      ['Active Principal Outstanding', s.outstanding.toFixed(2)],
      ['Recovery Rate (%)', d.recovery.toFixed(2)],
      ['Total Loan Accounts', d.total],
      ['Active Loans', d.active],
      ['Closed / Repaid Loans', d.closed],
      ['Loans with Repayments Started', d.paid],
      ['Loans with No Repayment', d.pending],
      ['Overdue Outstanding Capital', d.overdueOutstanding.toFixed(2)],
      ['NPA Amount Reported', s.npa.toFixed(2)],
      ['Platform Fee (Informational)', s.platformFee.toFixed(2)],
      ['Loan Rows P&L Sum', d.rowSums.pnl.toFixed(2)],
      ['Weighted Average Interest Rate (%)', d.weightedRate.toFixed(2)],
      ['Average Borrower Score', d.avgScore.toFixed(0)]
    ];

    const csv = lines.map(r => r.join(',')).join('\r\n');
    downloadCsv(csv, `LenDenClub_Portfolio_Summary_${getTodayDateStr()}.csv`);
  }

  // Trigger Print (expands all 100+ rows so zero records are cut off by pagination)
  function triggerPrint() {
    state.isPrinting = true;
    const details = $('#moreMetricsDetails');
    const wasOpen = details ? details.open : false;
    if (details) details.open = true;

    renderTable();
    renderRiskView();
    renderPortfolioView();

    requestAnimationFrame(() => {
      setTimeout(() => {
        window.print();
        setTimeout(() => {
          state.isPrinting = false;
          if (details) details.open = wasOpen;
          renderTable();
          renderRiskView();
          renderPortfolioView();
        }, 400);
      }, 100);
    });
  }

  // Hook into browser print dialog shortcuts (Ctrl+P / Command+P)
  window.addEventListener('beforeprint', () => {
    state.isPrinting = true;
    const details = $('#moreMetricsDetails');
    if (details) details.open = true;
    renderTable();
    renderRiskView();
    renderPortfolioView();
  });

  window.addEventListener('afterprint', () => {
    state.isPrinting = false;
    renderTable();
    renderRiskView();
    renderPortfolioView();
  });

  // Portfolio View Content with Pagination & Print expansion
  function renderPortfolioView() {
    const r = state.report;
    const d = r.derived;

    const summaryEl = $('#portfolioSummaryStats');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px;">
          <div class="raw-item">
            <span class="raw-item-label">Total Disbursed</span>
            <div class="raw-item-val" style="color: var(--principal-blue);">${fmtMoney(r.summary.disbursed)}</div>
          </div>
          <div class="raw-item">
            <span class="raw-item-label">Recovered Principal</span>
            <div class="raw-item-val" style="color: var(--bank-green);">${fmtMoney(r.summary.principalReceived)}</div>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
          <div class="raw-item">
            <span class="raw-item-label">Active Outstanding</span>
            <div class="raw-item-val" style="color: var(--overdue-orange);">${fmtMoney(r.summary.outstanding)}</div>
          </div>
          <div class="raw-item">
            <span class="raw-item-label">Recovery Rate</span>
            <div class="raw-item-val">${pct(d.recovery)}</div>
          </div>
        </div>
      `;
    }

    const sortedLoans = [...state.loans].sort((a, b) => b.progress - a.progress || b.totalReceived - a.totalReceived);
    const totalItems = sortedLoans.length;

    let itemsToRender = sortedLoans;
    if (!state.isPrinting) {
      const totalPages = Math.max(1, Math.ceil(totalItems / state.progressPageSize));
      if (state.progressPage > totalPages) state.progressPage = totalPages;
      if (state.progressPage < 1) state.progressPage = 1;
      const start = (state.progressPage - 1) * state.progressPageSize;
      itemsToRender = sortedLoans.slice(start, start + state.progressPageSize);

      const pageInfo = $('#progressPageInfo');
      if (pageInfo) pageInfo.textContent = `Page ${state.progressPage} of ${totalPages} (${totalItems} loans)`;
      const prevBtn = $('#progressPrevBtn');
      const nextBtn = $('#progressNextBtn');
      if (prevBtn) prevBtn.disabled = state.progressPage <= 1;
      if (nextBtn) nextBtn.disabled = state.progressPage >= totalPages;
    }

    const progressEl = $('#loanProgress');
    if (progressEl) {
      progressEl.innerHTML = itemsToRender.map(x =>
        meter(x.loanId, x.progress, 100, `${pct(x.progress, 1)} • ${fmtMoney(x.principalReceived)}`, x.dpd > 0 ? 'red' : (x.progress >= 100 ? 'green' : ''))
      ).join('');
    }
  }

  // Analytics View Content
  function meter(label, value, max, display, cls = '') {
    const fillW = Math.min(100, max ? (value / max) * 100 : 0);
    return `
      <div class="meter-row">
        <span class="meter-label" title="${esc(label)}">${esc(label)}</span>
        <div class="meter-track">
          <div class="meter-fill ${cls}" style="width: ${fillW}%"></div>
        </div>
        <span class="meter-value">${esc(display)}</span>
      </div>
    `;
  }

  function renderAnalyticsView() {
    const rates = state.loans.map(x => x.rate);
    const scores = state.loans.map(x => x.score);
    const total = state.loans.length || 1;

    const rb = [
      { label: '< 24%', test: v => v < 24 },
      { label: '24% – 25.99%', test: v => v >= 24 && v < 26 },
      { label: '26% – 28%', test: v => v >= 26 && v <= 28 },
      { label: '> 28%', test: v => v > 28 }
    ].map(b => ({ label: b.label, value: rates.filter(v => b.test(v)).length }));

    const sb = [
      { label: '< 750', test: v => v < 750 },
      { label: '750 – 774', test: v => v >= 750 && v < 775 },
      { label: '775 – 799', test: v => v >= 775 && v < 800 },
      { label: '800+', test: v => v >= 800 }
    ].map(b => ({ label: b.label, value: scores.filter(v => b.test(v)).length }));

    $('#rateMeters').innerHTML = rb.map(x => meter(x.label, x.value, total, `${x.value} • ${pct((x.value / total) * 100, 1)}`)).join('');
    $('#scoreMeters').innerHTML = sb.map(x => meter(x.label, x.value, total, `${x.value} • ${pct((x.value / total) * 100, 1)}`, 'green')).join('');

    const r = state.report;
    const d = r.derived;
    const insights = [
      { title: 'Bank Credited Capital', desc: `${fmtMoney(d.bankCredit)} has been credited to your bank account: ${fmtMoney(r.summary.principalReceived)} principal + ${fmtMoney(r.summary.interestReceived)} interest.`, cls: 'good' },
      { title: 'Capital Recovery', desc: `${pct(d.recovery)} of disbursed principal has returned so far (${fmtMoney(r.summary.principalReceived)} of ${fmtMoney(r.summary.disbursed)}).`, cls: 'good' },
      { title: 'Repayment Coverage', desc: `${d.paid} of ${d.total} borrowers (${pct((d.paid / d.total) * 100)}) have returned at least one payment.`, cls: d.pending ? '' : 'good' },
      { title: 'Active Outstanding', desc: `${fmtMoney(r.summary.outstanding)} principal remains active in borrower loans.`, cls: r.summary.outstanding ? 'warn' : '' },
      { title: 'Overdue Exposure', desc: `${d.overdue} loans past due, totaling approximately ${fmtMoney(d.overdueOutstanding)} of at-risk principal.`, cls: d.overdue ? 'warn' : 'good' },
      { title: 'NPA Default Position', desc: r.summary.npa > 0 ? `${fmtMoney(r.summary.npa)} reported as NPA.` : 'The portfolio currently holds ₹0 in Non-Performing Assets.', cls: r.summary.npa > 0 ? 'bad' : 'good' }
    ];

    $('#insightsGrid').innerHTML = insights.map(x => `
      <div class="insight-card ${x.cls}">
        <h4 class="insight-title">${esc(x.title)}</h4>
        <p class="insight-desc">${esc(x.desc)}</p>
      </div>
    `).join('');
  }

  // Repayments View Content
  function renderRepaymentsView() {
    const d = state.report.derived;
    const total = d.total || 1;

    $('#repaymentParticipationCard').innerHTML = `
      <div class="meter-list">
        ${meter('Paid / Started', d.paid, total, `${d.paid} (${pct((d.paid / total) * 100)})`, 'green')}
        ${meter('No Repayment', d.pending, total, `${d.pending} (${pct((d.pending / total) * 100)})`, d.pending ? 'orange' : 'green')}
      </div>
    `;

    $('#repaymentStateCard').innerHTML = `
      <div class="meter-list">
        ${meter('Active Loans', d.active, total, `${d.active} (${pct((d.active / total) * 100)})`)}
        ${meter('Closed Loans', d.closed, total, `${d.closed} (${pct((d.closed / total) * 100)})`, 'green')}
      </div>
    `;

    $('#repaymentCompletionCard').innerHTML = `
      <div class="meter-list">
        ${meter('Fully Returned', d.fully, total, `${d.fully} (${pct((d.fully / total) * 100)})`, 'green')}
        ${meter('Still Returning', total - d.fully, total, `${total - d.fully} (${pct(((total - d.fully) / total) * 100)})`)}
      </div>
    `;
  }

  // Risk View Content with Pagination & Print expansion
  function renderRiskView() {
    const d = state.report.derived;
    const r = state.report;
    const total = d.total || 1;

    const buckets = [
      ['0 DPD (On Time)', state.loans.filter(x => x.dpd === 0).length],
      ['1–7 days', state.loans.filter(x => x.dpd >= 1 && x.dpd <= 7).length],
      ['8–30 days', state.loans.filter(x => x.dpd >= 8 && x.dpd <= 30).length],
      ['31+ days', state.loans.filter(x => x.dpd > 30).length]
    ];

    const dpdEl = $('#dpdMeters');
    if (dpdEl) {
      dpdEl.innerHTML = buckets.map(([label, val], i) =>
        meter(label, val, total, `${val} loan${val === 1 ? '' : 's'}`, i === 0 ? 'green' : (val ? 'orange' : ''))
      ).join('');
    }

    const stats = [
      ['Overdue Loans', `${d.overdue} / ${d.total}`, d.overdue ? 'risk-warn' : 'risk-good'],
      ['Overdue Capital', fmtMoney(d.overdueOutstanding), d.overdueOutstanding ? 'risk-warn' : 'risk-good'],
      ['NPA Exposure', fmtMoney(r.summary.npa), r.summary.npa ? 'risk-danger' : 'risk-good'],
      ['NPA Loan Count', String(d.npaLoans), d.npaLoans ? 'risk-danger' : 'risk-good'],
      ['Max DPD Reported', `${Math.max(...state.loans.map(x => x.dpd), 0)} days`, d.overdue ? 'risk-warn' : 'risk-good'],
      ['On-Time Participation', `${d.onTime} / ${d.total}`, 'risk-good']
    ];

    const statsEl = $('#riskStats');
    if (statsEl) {
      statsEl.innerHTML = stats.map(([label, val, cls]) => `
        <div class="risk-stat-item ${cls}">
          <div class="risk-stat-value">${esc(val)}</div>
          <div class="risk-stat-title">${esc(label)}</div>
        </div>
      `).join('');
    }

    const overdueLoans = state.loans.filter(x => x.dpd > 0);
    const visibleCols = COLS.filter(c => ['loanId', 'borrowerName', 'disbursed', 'principalReceived', 'status', 'dpd'].includes(c.k));

    const thead = $('#riskThead');
    const tbody = $('#riskTbody');
    if (!thead || !tbody) return;

    thead.innerHTML = `
      <tr>${visibleCols.map(c => `<th>${esc(c.l)}</th>`).join('')}</tr>
    `;

    const totalOverdue = overdueLoans.length;
    let itemsToRender = overdueLoans;
    let start = 0;

    if (!state.isPrinting) {
      const totalPages = Math.max(1, Math.ceil(totalOverdue / state.riskPageSize));
      if (state.riskPage > totalPages) state.riskPage = totalPages;
      if (state.riskPage < 1) state.riskPage = 1;
      start = (state.riskPage - 1) * state.riskPageSize;
      const end = Math.min(start + state.riskPageSize, totalOverdue);
      itemsToRender = overdueLoans.slice(start, end);

      const countEl = $('#riskTableCount');
      if (countEl) {
        countEl.textContent = totalOverdue === 0
          ? 'Showing 0 of 0 overdue accounts'
          : `Showing ${start + 1}–${end} of ${totalOverdue} overdue accounts`;
      }
      const pageInfo = $('#riskPageInfo');
      if (pageInfo) pageInfo.textContent = `Page ${state.riskPage} of ${totalPages}`;
      const prevBtn = $('#riskPrevBtn');
      const nextBtn = $('#riskNextBtn');
      if (prevBtn) prevBtn.disabled = state.riskPage <= 1;
      if (nextBtn) nextBtn.disabled = state.riskPage >= totalPages;
    }

    tbody.innerHTML = itemsToRender.length
      ? itemsToRender.map((x, i) => `<tr>${visibleCols.map(c => renderTableCell(c, x, start + i)).join('')}</tr>`).join('')
      : `<tr><td colspan="${visibleCols.length}" style="text-align: center; padding: 24px; color: var(--bank-green); font-weight: 700;">No overdue loan records! All borrowers are on time.</td></tr>`;
  }

  // Report & Export View Content
  function renderReportView() {
    const s = state.report.summary;
    const d = state.report.derived;
    const l = state.report.lender;

    const items = [
      ['Report Start Date', dateText(state.report.from)],
      ['Report End Date', dateText(state.report.to)],
      ['Disbursed Amount', fmtMoney(s.disbursed)],
      ['Bank Credited (P + I)', fmtMoney(d.bankCredit)],
      ['Report Total Received', fmtMoney(s.totalReceived)],
      ['Principal Received', fmtMoney(s.principalReceived)],
      ['Interest Received', fmtMoney(s.interestReceived)],
      ['NPA Amount', fmtMoney(s.npa)],
      ['Platform Fee (Handled)', fmtMoney(s.platformFee)],
      ['Principal Outstanding', fmtMoney(s.outstanding)]
    ];

    $('#rawSummary').innerHTML = items.map(([label, val]) => `
      <div class="raw-item">
        <span class="raw-item-label">${esc(label)}</span>
        <div class="raw-item-val">${esc(val)}</div>
      </div>
    `).join('');

    $('#lenderGrid').innerHTML = [
      ['Lender Name', l.name || 'Private Lender'],
      ['User ID', l.userId || '—'],
      ['Registered Email', l.email || '—'],
      ['Registered Mobile', l.mobile || '—']
    ].map(([label, val]) => `
      <div class="raw-item">
        <span class="raw-item-label">${esc(label)}</span>
        <div class="raw-item-val">${esc(val)}</div>
      </div>
    `).join('');

    const defs = state.report.definitions.length ? state.report.definitions : [
      { term: 'No Glossary Parsed', desc: 'The source file did not contain a recognizable definitions block.' }
    ];

    $('#definitionList').innerHTML = defs.map(item => `
      <div class="glossary-item">
        <h4 class="glossary-term">${esc(item.term)}</h4>
        <p class="glossary-desc">${esc(item.desc)}</p>
      </div>
    `).join('');
  }

  function showFileInfoModal() {
    const r = state.report;
    if (!r) return;

    $('#fileInfoModalBody').innerHTML = `
      <div style="display: grid; gap: 12px; font-size: 13px;">
        <div class="raw-item">
          <span class="raw-item-label">File Name</span>
          <div class="raw-item-val">${esc(state.fileName)}</div>
        </div>
        <div class="raw-item">
          <span class="raw-item-label">Processed At</span>
          <div class="raw-item-val">${esc(state.loadedAt)}</div>
        </div>
        <div class="raw-item">
          <span class="raw-item-label">Sheet Name</span>
          <div class="raw-item-val">${esc(r.sheet)}</div>
        </div>
        <div class="raw-item">
          <span class="raw-item-label">Total Loan Rows</span>
          <div class="raw-item-val">${state.loans.length} rows processed</div>
        </div>
        <div class="raw-item">
          <span class="raw-item-label">Privacy Verification</span>
          <div class="raw-item-val" style="color: var(--bank-green);">Processed locally inside your web browser (0 external network calls).</div>
        </div>
      </div>
    `;
    $('#fileInfoModal').classList.remove('hidden');
  }

  function closeFileInfoModal() {
    $('#fileInfoModal').classList.add('hidden');
  }

  // Load Report Workflow
  async function loadFile(file) {
    clearError();
    if (!file) return;

    if (!/\.(xlsx|xls|xlsm)$/i.test(file.name)) {
      setError('Please select a valid Excel report (.xlsx, .xls, or .xlsm).');
      return;
    }

    if (!window.XLSX) {
      setError('SheetJS Excel engine could not be loaded. Please check your internet connection and refresh.');
      return;
    }

    try {
      const data = await file.arrayBuffer();
      const wb = XLSX.read(data, { type: 'array', cellDates: true });
      const parsed = parseWorkbook(wb);

      state.report = parsed.report;
      state.loans = parsed.loans;
      state.fileName = file.name;

      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      state.loadedAt = `${formatDDMMMYYYY(now.getDate(), now.getMonth(), now.getFullYear())}, ${timeStr}`;

      state.tablePage = 1;
      state.riskPage = 1;
      state.progressPage = 1;

      setupColumnToggles();
      applyFilters();
      renderAll();
      switchView('dashboard');
    } catch (err) {
      console.error(err);
      setError(err?.message || 'Could not parse this report. Please verify it is an official LenDenClub Manual Lending Excel file.');
    }
  }

  // Complete Reset Function (Header Reset Button & Logo Reset)
  function resetApp(fullReload = false) {
    if (fullReload) {
      window.location.reload();
      return;
    }
    state.report = null;
    state.loans = [];
    state.filtered = [];
    state.fileName = '';
    state.loadedAt = '';
    state.tablePage = 1;
    state.riskPage = 1;
    state.progressPage = 1;
    const fileInput = $('#fileInput');
    if (fileInput) fileInput.value = '';
    clearError();
    renderEmptyStates();
    switchView('upload');
  }

  // Settings Drawer
  function openDrawer() {
    $('#settingsDrawer').classList.add('open');
    $('#drawerOverlay').classList.add('open');
  }

  function closeDrawer() {
    $('#settingsDrawer').classList.remove('open');
    $('#drawerOverlay').classList.remove('open');
  }

  // Mobile Sidebar Drawer
  function openSidebar() {
    $('#sidebar').classList.add('open');
    $('#sidebarBackdrop').classList.add('open');
  }

  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
  }

  // =========================================================================
  // INITIALIZATION & EVENT LISTENERS
  // =========================================================================
  function init() {
    readPrefs();
    applyTheme(state.theme);
    setupColumnToggles();

    // 1. File Input & Upload Triggers
    const fileInput = $('#fileInput');
    if (fileInput) {
      fileInput.onchange = e => loadFile(e.target.files[0]);
    }

    $('#browseBtn')?.addEventListener('click', () => fileInput?.click());
    $('#sidebarUploadNavBtn')?.addEventListener('click', () => {
      fileInput?.click();
      closeSidebar();
    });

    // Dropzone for drag & drop
    const dz = $('#mainDropzone');
    if (dz) {
      ['dragenter', 'dragover'].forEach(ev => {
        dz.addEventListener(ev, e => {
          e.preventDefault();
          dz.classList.add('dragover');
        });
      });
      ['dragleave', 'drop'].forEach(ev => {
        dz.addEventListener(ev, e => {
          e.preventDefault();
          dz.classList.remove('dragover');
        });
      });
      dz.addEventListener('drop', e => {
        if (e.dataTransfer?.files?.length) {
          loadFile(e.dataTransfer.files[0]);
        }
      });
    }

    // 2. Topbar Header Actions
    $('#themeToggleBtn')?.addEventListener('click', toggleTheme);
    $('#printBtn')?.addEventListener('click', triggerPrint);
    $('#viewFileInfoBtn')?.addEventListener('click', showFileInfoModal);
    $('#closeFileInfoModal')?.addEventListener('click', closeFileInfoModal);
    $('#modalOkBtn')?.addEventListener('click', closeFileInfoModal);

    // Requirement: Logo in top-left should fully refresh/reset the page
    $('#brandLogoBtn')?.addEventListener('click', e => {
      e.preventDefault();
      resetApp(true);
    });

    // Requirement: Header Reset button
    $('#resetBtn')?.addEventListener('click', () => resetApp(false));

    // Settings Button (Icon button opening columns drawer)
    $('#settingsBtn')?.addEventListener('click', openDrawer);
    $('#closeDrawerBtn')?.addEventListener('click', closeDrawer);
    $('#drawerOverlay')?.addEventListener('click', closeDrawer);

    // Mobile Sidebar Drawer
    $('#hamburgerBtn')?.addEventListener('click', openSidebar);
    $('#closeSidebarBtn')?.addEventListener('click', closeSidebar);
    $('#sidebarBackdrop')?.addEventListener('click', closeSidebar);

    // 3. Header Export Dropdown Toggle & Actions
    const exportWrap = $('#headerExportWrap');
    const exportBtn = $('#headerExportBtn');
    const exportMenu = $('#headerExportMenu');

    exportBtn?.addEventListener('click', e => {
      e.stopPropagation();
      const isHidden = exportMenu?.classList.contains('hidden');
      exportMenu?.classList.toggle('hidden', !isHidden);
      exportBtn.setAttribute('aria-expanded', String(isHidden));
    });

    document.addEventListener('click', e => {
      if (exportWrap && !exportWrap.contains(e.target)) {
        exportMenu?.classList.add('hidden');
        exportBtn?.setAttribute('aria-expanded', 'false');
      }
    });

    $('#exportAllLoansCsv')?.addEventListener('click', () => {
      exportAllLoansCsv();
      exportMenu?.classList.add('hidden');
    });

    $('#exportOverdueCsv')?.addEventListener('click', () => {
      exportOverdueCsv();
      exportMenu?.classList.add('hidden');
    });

    $('#exportSummaryCsv')?.addEventListener('click', () => {
      exportSummaryCsv();
      exportMenu?.classList.add('hidden');
    });

    $('#exportPdfBtn')?.addEventListener('click', () => {
      exportMenu?.classList.add('hidden');
      triggerPrint();
    });

    // 4. Section & Table Specific Export Buttons
    $('#tableCsvBtn')?.addEventListener('click', exportFilteredLoansCsv);
    $('#tablePdfBtn')?.addEventListener('click', triggerPrint);
    $('#riskCsvBtn')?.addEventListener('click', exportOverdueCsv);

    // 5. Pagination Controls (10 / 20 / 50 rows)
    // All Loans Table
    $('#tablePageSize')?.addEventListener('change', e => {
      state.tablePageSize = Number(e.target.value) || 10;
      state.tablePage = 1;
      renderTable();
    });
    $('#tablePrevBtn')?.addEventListener('click', () => {
      if (state.tablePage > 1) {
        state.tablePage--;
        renderTable();
      }
    });
    $('#tableNextBtn')?.addEventListener('click', () => {
      state.tablePage++;
      renderTable();
    });

    // Risk / Overdue Accounts Table
    $('#riskPageSize')?.addEventListener('change', e => {
      state.riskPageSize = Number(e.target.value) || 10;
      state.riskPage = 1;
      renderRiskView();
    });
    $('#riskPrevBtn')?.addEventListener('click', () => {
      if (state.riskPage > 1) {
        state.riskPage--;
        renderRiskView();
      }
    });
    $('#riskNextBtn')?.addEventListener('click', () => {
      state.riskPage++;
      renderRiskView();
    });

    // Loan Progress List
    $('#progressPageSize')?.addEventListener('change', e => {
      state.progressPageSize = Number(e.target.value) || 10;
      state.progressPage = 1;
      renderPortfolioView();
    });
    $('#progressPrevBtn')?.addEventListener('click', () => {
      if (state.progressPage > 1) {
        state.progressPage--;
        renderPortfolioView();
      }
    });
    $('#progressNextBtn')?.addEventListener('click', () => {
      state.progressPage++;
      renderPortfolioView();
    });

    // 6. Unified Dashboard Smooth-Scroll Anchor Navigation
    $$('.sidebar-nav a.nav-link').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        if (!state.report) return;

        const targetId = link.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          $$('.sidebar-nav a.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
          closeSidebar();
        }
      });
    });

    // ScrollSpy to highlight active link based on scroll position
    if (window.IntersectionObserver) {
      const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            $$('.sidebar-nav a.nav-link').forEach(link => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });

      $$('section.section[id]').forEach(sec => sectionObserver.observe(sec));
    }

    // 7. Table Filters & Search
    $('#loanSearch')?.addEventListener('input', applyFilters);
    ['#statusFilter', '#paymentFilter', '#dpdFilter'].forEach(id => {
      $(id)?.addEventListener('change', applyFilters);
    });

    // 8. Column Defaults Reset
    $('#defaultsBtn')?.addEventListener('click', () => {
      state.columnPrefs = { ...DEFAULT_COLS };
      savePrefs();
      setupColumnToggles();
      renderTable();
    });

    // 9. Keyboard Shortcuts
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeFileInfoModal();
        closeSidebar();
        exportMenu?.classList.add('hidden');
      }
    });

    // Initial State: ZERO DEMO DATA. Initial upload screen visible; Print, Export, Reset hidden!
    renderEmptyStates();
    switchView('upload');
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
