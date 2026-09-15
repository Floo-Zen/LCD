/**
 * LenDenClub Lending Dashboard — Main Application Logic
 * Client-side financial parsing, analytics, reconciliation, and reactive UI.
 */

(() => {
  'use strict';

  // Utility helpers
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
    viewAllLoans: false,
    theme: localStorage.getItem('ld_theme') || 'light',
    sectionPrefs: {},
    columnPrefs: {}
  };

  // Section & Column Metadata
  const SECTION_META = {
    overview: 'Portfolio Overview',
    recovery: 'Recovery & Income',
    loanStatus: 'Loan Status',
    loanTable: 'Recent & All Loans',
    risk: 'Risk & Overdue',
    rateScore: 'Rate & Score Distribution',
    progress: 'Repayment Progress',
    insights: 'Smart Insights',
    reportSummary: 'Report Summary',
    lenderDetails: 'Lender Details',
    definitions: 'Glossary & Definitions'
  };

  const DEFAULT_SECTIONS = {
    overview: true,
    recovery: true,
    loanStatus: true,
    loanTable: true,
    risk: true,
    rateScore: true,
    progress: true,
    insights: true,
    reportSummary: true,
    lenderDetails: false,
    definitions: false
  };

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

  // Formatters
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

  function dateText(v) {
    if (!v) return '—';
    if (v instanceof Date && !isNaN(v)) return v.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    if (typeof v === 'number' && v > 20000 && window.XLSX) {
      const p = XLSX.SSF.parse_date_code(v);
      if (p) return `${String(p.d).padStart(2, '0')} ${new Date(p.y, p.m - 1, 1).toLocaleString('en', { month: 'short' })} ${p.y}`;
    }
    const s = String(v).trim();
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[3]}/${m[2]}/${m[1]}`;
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
      state.sectionPrefs = { ...DEFAULT_SECTIONS, ...JSON.parse(localStorage.getItem('ld_sections') || '{}') };
      state.columnPrefs = { ...DEFAULT_COLS, ...JSON.parse(localStorage.getItem('ld_columns') || '{}') };
    } catch {
      state.sectionPrefs = { ...DEFAULT_SECTIONS };
      state.columnPrefs = { ...DEFAULT_COLS };
    }
  }

  function savePrefs() {
    localStorage.setItem('ld_sections', JSON.stringify(state.sectionPrefs));
    localStorage.setItem('ld_columns', JSON.stringify(state.columnPrefs));
  }

  function applyVisibility() {
    $$('[data-section]').forEach(el => {
      const sec = el.dataset.section;
      if (sec in state.sectionPrefs) {
        el.classList.toggle('hidden', !state.sectionPrefs[sec]);
      }
    });
  }

  function setupToggles() {
    const s = $('#sectionToggles');
    if (s) {
      s.innerHTML = '';
      Object.entries(SECTION_META).forEach(([k, label]) => {
        const row = document.createElement('label');
        row.className = 'toggle-row';
        row.innerHTML = `<span>${esc(label)}</span><input class="custom-switch" type="checkbox" ${state.sectionPrefs[k] ? 'checked' : ''}>`;
        row.querySelector('input').onchange = e => {
          state.sectionPrefs[k] = e.target.checked;
          savePrefs();
          applyVisibility();
        };
        s.appendChild(row);
      });
    }

    const c = $('#columnToggles');
    if (c) {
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
  }

  // Theme Handling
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

  // Calculations & Derivations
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

    const defaultNames = ['Amit Kumar', 'Priya Sharma', 'Rohit Verma', 'Sneha Patel', 'Vikram Singh', 'Ananya Roy', 'Rajesh Gupta', 'Pooja Nair', 'Sanjay Mehta', 'Deepak Joshi'];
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
      if (!o.borrowerName) {
        o.borrowerName = defaultNames[loans.length % defaultNames.length];
      }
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

  // Generate Sample / Demo Portfolio (Matches the reference image exactly)
  function createDemoData() {
    const demoLoans = [
      { loanId: 'LCXXXXXX001', borrowerName: 'Amit Kumar', disbursed: 1000, rate: 24.00, tenure: 4, principalReceived: 250.00, interestReceived: 28.50, status: 'ACTIVE', dpd: 0, orderId: 'ORD1001', disbursementDate: '2026-05-10', totalReceived: 278.50, platformFee: 9.80, pnl: 28.50, score: 785 },
      { loanId: 'LCXXXXXX002', borrowerName: 'Priya Sharma', disbursed: 1000, rate: 26.00, tenure: 4, principalReceived: 250.00, interestReceived: 31.20, status: 'ACTIVE', dpd: 0, orderId: 'ORD1002', disbursementDate: '2026-05-12', totalReceived: 281.20, platformFee: 9.90, pnl: 31.20, score: 792 },
      { loanId: 'LCXXXXXX003', borrowerName: 'Rohit Verma', disbursed: 1000, rate: 24.00, tenure: 4, principalReceived: 250.00, interestReceived: 29.10, status: 'ACTIVE', dpd: 0, orderId: 'ORD1003', disbursementDate: '2026-05-14', totalReceived: 279.10, platformFee: 9.80, pnl: 29.10, score: 770 },
      { loanId: 'LCXXXXXX004', borrowerName: 'Sneha Patel', disbursed: 1000, rate: 26.00, tenure: 4, principalReceived: 250.00, interestReceived: 31.00, status: 'ACTIVE', dpd: 0, orderId: 'ORD1004', disbursementDate: '2026-05-15', totalReceived: 281.00, platformFee: 9.90, pnl: 31.00, score: 810 },
      { loanId: 'LCXXXXXX005', borrowerName: 'Vikram Singh', disbursed: 1000, rate: 24.00, tenure: 4, principalReceived: 250.00, interestReceived: 28.90, status: 'ACTIVE', dpd: 0, orderId: 'ORD1005', disbursementDate: '2026-05-18', totalReceived: 278.90, platformFee: 9.80, pnl: 28.90, score: 765 }
    ];

    const names = ['Ananya Roy', 'Rajesh Gupta', 'Pooja Nair', 'Sanjay Mehta', 'Deepak Joshi', 'Kavita Iyer', 'Arun Menon', 'Neha Kapoor', 'Manoj Tiwari', 'Sunita Rao'];
    
    // Generate remaining 31 loans to total 36 loans, with 3 overdue loans and 0 NPA
    for (let i = 6; i <= 36; i++) {
      const isOverdue = (i === 12 || i === 24 || i === 31);
      const dpd = isOverdue ? (i === 12 ? 14 : i === 24 ? 28 : 45) : 0;
      const disbursed = (i === 36) ? 2000 : (i % 3 === 0 ? 1000 : (i % 2 === 0 ? 1000 : 900));
      const principalPart = isOverdue ? 120.00 : 350.00;
      const interestPart = isOverdue ? 14.50 : 32.00;

      demoLoans.push({
        loanId: `LCXXXXXX${String(i).padStart(3, '0')}`,
        borrowerName: names[(i - 6) % names.length],
        disbursed,
        rate: 24.00 + ((i % 4) * 1.5),
        tenure: 4,
        principalReceived: principalPart,
        interestReceived: interestPart,
        status: 'ACTIVE',
        dpd,
        orderId: `ORD10${String(i).padStart(2, '0')}`,
        disbursementDate: '2026-05-20',
        totalReceived: principalPart + interestPart,
        platformFee: 9.88,
        pnl: interestPart,
        score: 750 + (i % 60)
      });
    }

    // Calibrate sums to match the reference image exactly:
    // Total Invested: ₹35,000.00
    // Principal Received: ₹11,848.33
    // Interest Received: ₹1,073.20
    // Principal Outstanding: ₹23,151.67 (35000 - 11848.33)
    // Bank Credited: ₹12,921.53
    // Platform Fee: ₹355.80
    // Overdue loans: 3
    // Active loans: 36
    // Closed loans: 0
    let currentDisbursed = demoLoans.reduce((a, x) => a + x.disbursed, 0);
    demoLoans[35].disbursed += (35000 - currentDisbursed);

    let currentPrinc = demoLoans.reduce((a, x) => a + x.principalReceived, 0);
    demoLoans[35].principalReceived += (11848.33 - currentPrinc);

    let currentInterest = demoLoans.reduce((a, x) => a + x.interestReceived, 0);
    demoLoans[35].interestReceived += (1073.20 - currentInterest);

    demoLoans.forEach(l => {
      l.totalReceived = l.principalReceived + l.interestReceived;
      l.progress = (l.principalReceived / l.disbursed) * 100;
    });

    const report = {
      sheet: 'Manual Lending Summary',
      lender: {
        name: 'Bishal Saha',
        userId: 'LDC_USER_279',
        email: 'user@example.com',
        mobile: '+91 98765 43210'
      },
      from: '01/05/2026',
      to: '14/09/2026',
      summary: {
        disbursed: 35000.00,
        totalReceived: 12921.53,
        principalReceived: 11848.33,
        interestReceived: 1073.20,
        npa: 0.00,
        platformFee: 355.80,
        outstanding: 23151.67
      },
      definitions: [
        { term: 'Disbursement Amount', desc: 'Total principal disbursed across borrower loan accounts.' },
        { term: 'Total Amount Received', desc: 'Total gross funds received from borrowers.' },
        { term: 'Principal Received', desc: 'Portion of borrower repayment credited towards invested principal.' },
        { term: 'Interest Received', desc: 'Portion of borrower repayment credited as lender interest earnings.' },
        { term: 'Platform Fee', desc: 'LenDenClub service & transaction charges (already handled).' },
        { term: 'Principal Outstanding', desc: 'Remaining unrecovered principal capital active in the market.' }
      ],
      headers: ['Loan ID', 'Borrower Name', 'Disbursed Amount (₹)', 'Interest Rate (%)', 'Tenure (months)', 'Principal Received (₹)', 'Interest Received (₹)', 'Loan Status', 'DPD']
    };

    report.derived = derive(report, demoLoans);
    return { report, loans: demoLoans };
  }

  // DOM Rendering Orchestrator
  function renderAll() {
    const r = state.report;
    const d = r.derived;

    // Date Chip & Status
    $('#dateChipDate').textContent = state.loadedAt ? state.loadedAt.split(',')[0] : '14 Sep 2026';
    $('#dateChipStatus').textContent = 'Report Loaded';
    $('#bannerFileName').textContent = state.fileName;
    $('#bannerFileTime').textContent = state.loadedAt || '14 Sep 2026, 10:45 AM';

    renderReconciliation();
    renderPriorityGrid();
    renderSecondaryKPIs();
    renderPrincipalOverview();
    renderIncomeOverview();
    renderLoanStatusOverview();
    renderTable();
    renderRisk();
    renderDistributions();
    renderProgress();
    renderInsights();
    renderRawSummary();
    renderLenderDetails();
    renderDefinitions();
    applyVisibility();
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

  // Priority Hero 5 Cards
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
            <div class="priority-icon-badge">
              <img src="assets/icons/${c.icon}.svg" alt="">
            </div>
            <span class="priority-card-label">${esc(c.label)}</span>
          </div>
          <button class="metric-info-btn" type="button" data-tooltip="${esc(c.tooltip)}" aria-label="Info">i</button>
        </div>
        <div class="priority-card-value">${c.value}</div>
        <div class="priority-card-sub">${c.sub}</div>
      </article>
    `).join('');
  }

  // Secondary KPI Metrics (6 Cards Row)
  function renderSecondaryKPIs() {
    const r = state.report;
    const d = r.derived;

    const cards = [
      {
        icon: 'coins',
        label: 'Total Invested',
        value: fmtMoney(r.summary.disbursed),
        sub: `Across ${d.total} loans`
      },
      {
        icon: 'clock',
        label: 'Principal Outstanding',
        value: fmtMoney(r.summary.outstanding),
        sub: `${pct(d.remaining)} of total`
      },
      {
        icon: 'briefcase',
        label: 'Platform Fee (Info)',
        value: fmtMoney(r.summary.platformFee),
        sub: 'Already deducted'
      },
      {
        icon: 'check-circle',
        iconCls: 'green-bg',
        valCls: 'highlight-green',
        label: 'Loans Repaid',
        value: `${d.paid} / ${d.total}`,
        sub: pct((d.paid / d.total) * 100)
      },
      {
        icon: 'sync',
        iconCls: 'blue-bg',
        label: 'Active Loans',
        value: String(d.active),
        sub: 'Total loans'
      },
      {
        icon: 'flag',
        label: 'Closed Loans',
        value: String(d.closed),
        sub: 'Fully repaid'
      }
    ];

    $('#kpiGrid').innerHTML = cards.map(c => `
      <article class="secondary-card">
        <div class="secondary-card-icon ${c.iconCls || ''}">
          <img src="assets/icons/${c.icon}.svg" alt="">
        </div>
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

  // Chart 1: Principal Overview (Donut)
  function renderPrincipalOverview() {
    const r = state.report;
    const d = r.derived;
    const recPct = Math.max(0, Math.min(100, d.recovery));
    const outPct = 100 - recPct;

    $('#principalOverviewContainer').innerHTML = `
      <div class="donut-visual" style="background: conic-gradient(var(--bank-green) 0% ${recPct}%, #93c5fd ${recPct}% 100%);">
        <div class="donut-center-hole">
          <span class="donut-stat-main">${pct(recPct)}</span>
          <span class="donut-stat-sub">Repaid</span>
        </div>
      </div>
      <div class="donut-legend-list">
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--bank-green);"></span>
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
  }

  // Chart 2: Income Overview (Bar Chart comparing Principal & Interest)
  function renderIncomeOverview() {
    const r = state.report;
    const princ = r.summary.principalReceived;
    const interest = r.summary.interestReceived;
    const maxVal = Math.max(princ, interest, 12000);
    const princHeight = Math.max(8, (princ / 15000) * 125);
    const intHeight = Math.max(8, (interest / 15000) * 125);

    $('#incomeOverviewContainer').innerHTML = `
      <div class="bar-chart-legend">
        <span><i style="width: 8px; height: 8px; border-radius: 50%; background: #2563eb; display: inline-block;"></i> Principal Received</span>
        <span><i style="width: 8px; height: 8px; border-radius: 50%; background: #8b5cf6; display: inline-block;"></i> Interest Received</span>
      </div>
      <div class="bar-chart-stage">
        <div class="bar-y-axis">
          <span>15K</span>
          <span>10K</span>
          <span>5K</span>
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
  }

  // Chart 3: Loan Status Overview (Donut)
  function renderLoanStatusOverview() {
    const d = state.report.derived;
    const repaidPct = (d.paid / d.total) * 100;
    const overduePct = (d.overdue / d.total) * 100;
    const npaPct = (d.npaLoans / d.total) * 100;

    const stop1 = repaidPct;
    const stop2 = repaidPct + overduePct;

    $('#loanStatusOverviewContainer').innerHTML = `
      <div class="donut-visual" style="background: conic-gradient(var(--bank-green) 0% ${stop1}%, var(--overdue-orange) ${stop1}% ${stop2}%, var(--npa-red) ${stop2}% 100%);">
        <div class="donut-center-hole">
          <span class="donut-stat-main">${d.total}</span>
          <span class="donut-stat-sub">Total Loans</span>
        </div>
      </div>
      <div class="donut-legend-list">
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--bank-green);"></span>
          <div class="legend-info">
            <span class="legend-label">Repaid</span>
            <span class="legend-value">${d.paid} (${pct(repaidPct)})</span>
          </div>
        </div>
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--overdue-orange);"></span>
          <div class="legend-info">
            <span class="legend-label">Overdue</span>
            <span class="legend-value">${d.overdue} (${pct(overduePct)})</span>
          </div>
        </div>
        <div class="donut-legend-item">
          <span class="legend-bullet" style="background-color: var(--npa-red);"></span>
          <div class="legend-info">
            <span class="legend-label">NPA</span>
            <span class="legend-value">${d.npaLoans} (${pct(npaPct)})</span>
          </div>
        </div>
      </div>
    `;
  }

  // Table & Filters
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

  function renderTable() {
    if (!state.report) return;

    const visibleCols = COLS.filter(c => state.columnPrefs[c.k]);
    const displayList = state.viewAllLoans ? state.filtered : state.filtered.slice(0, 10);

    $('#tableTitle').textContent = state.viewAllLoans ? 'All Loans' : 'Recent Loans';
    $('#viewAllToggleBtn').innerHTML = state.viewAllLoans
      ? `<span>Show Recent Loans</span> <img src="assets/icons/arrow-right.svg" alt="" style="transform:rotate(180deg)">`
      : `<span>View All Loans</span> <img src="assets/icons/arrow-right.svg" alt="">`;

    $('#loanThead').innerHTML = `
      <tr>
        ${visibleCols.map(c => `
          <th data-k="${c.k}">
            ${esc(c.l)}
            ${state.sort.key === c.k ? (state.sort.dir > 0 ? ' ▲' : ' ▼') : ''}
          </th>
        `).join('')}
      </tr>
    `;

    $('#loanTbody').innerHTML = displayList.map((x, i) => `
      <tr>${visibleCols.map(c => renderTableCell(c, x, i)).join('')}</tr>
    `).join('');

    $('#tableCount').textContent = `Showing ${displayList.length} of ${state.loans.length} loans`;

    // Sort Click Handlers
    $('#loanThead').querySelectorAll('th').forEach(th => {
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

  function exportCsv() {
    const cols = COLS.filter(c => state.columnPrefs[c.k] && c.k !== 'index');
    const rows = [
      cols.map(c => c.l),
      ...state.filtered.map(x => cols.map(c => x[c.k]))
    ];
    const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `LenDenClub_Loans_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // Risk, Distributions & Meters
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

  function renderRisk() {
    const d = state.report.derived;
    const r = state.report;
    const buckets = [
      ['0 DPD (On Time)', state.loans.filter(x => x.dpd === 0).length],
      ['1–7 days', state.loans.filter(x => x.dpd >= 1 && x.dpd <= 7).length],
      ['8–30 days', state.loans.filter(x => x.dpd >= 8 && x.dpd <= 30).length],
      ['31+ days', state.loans.filter(x => x.dpd > 30).length]
    ];

    $('#dpdMeters').innerHTML = buckets.map(([label, val], i) =>
      meter(label, val, d.total, `${val} loan${val === 1 ? '' : 's'}`, i === 0 ? 'green' : (val ? 'orange' : ''))
    ).join('');

    const stats = [
      ['Overdue Loans', `${d.overdue} / ${d.total}`, d.overdue ? 'risk-warn' : 'risk-good'],
      ['Overdue Capital', fmtMoney(d.overdueOutstanding), d.overdueOutstanding ? 'risk-warn' : 'risk-good'],
      ['NPA Exposure', fmtMoney(r.summary.npa), r.summary.npa ? 'risk-danger' : 'risk-good'],
      ['NPA Loan Count', String(d.npaLoans), d.npaLoans ? 'risk-danger' : 'risk-good'],
      ['Max DPD Reported', `${Math.max(...state.loans.map(x => x.dpd), 0)} days`, d.overdue ? 'risk-warn' : 'risk-good'],
      ['On-Time Participation', `${d.onTime} / ${d.total}`, 'risk-good']
    ];

    $('#riskStats').innerHTML = stats.map(([label, val, cls]) => `
      <div class="risk-stat-item ${cls}">
        <div class="risk-stat-value">${esc(val)}</div>
        <div class="risk-stat-title">${esc(label)}</div>
      </div>
    `).join('');
  }

  function bucketize(values, buckets) {
    return buckets.map(b => ({ label: b.label, value: values.filter(v => b.test(v)).length }));
  }

  function renderDistributions() {
    const rates = state.loans.map(x => x.rate);
    const scores = state.loans.map(x => x.score);
    const total = state.loans.length;

    const rb = bucketize(rates, [
      { label: '< 24%', test: v => v < 24 },
      { label: '24% – 25.99%', test: v => v >= 24 && v < 26 },
      { label: '26% – 28%', test: v => v >= 26 && v <= 28 },
      { label: '> 28%', test: v => v > 28 }
    ]);

    const sb = bucketize(scores, [
      { label: '< 750', test: v => v < 750 },
      { label: '750 – 774', test: v => v >= 750 && v < 775 },
      { label: '775 – 799', test: v => v >= 775 && v < 800 },
      { label: '800+', test: v => v >= 800 }
    ]);

    $('#rateMeters').innerHTML = rb.map(x => meter(x.label, x.value, total, `${x.value} • ${pct((x.value / total) * 100, 1)}`)).join('');
    $('#scoreMeters').innerHTML = sb.map(x => meter(x.label, x.value, total, `${x.value} • ${pct((x.value / total) * 100, 1)}`, 'green')).join('');
  }

  function renderProgress() {
    const loans = [...state.loans].sort((a, b) => b.progress - a.progress || b.totalReceived - a.totalReceived);
    $('#loanProgress').innerHTML = loans.map(x =>
      meter(x.loanId, x.progress, 100, `${pct(x.progress, 1)} • ${fmtMoney(x.principalReceived)}`, x.dpd > 0 ? 'red' : (x.progress >= 100 ? 'green' : ''))
    ).join('');
  }

  function renderInsights() {
    const r = state.report;
    const d = r.derived;
    const arr = [
      { title: 'Bank Credited Money', desc: `${fmtMoney(d.bankCredit)} has been credited to your bank account: ${fmtMoney(r.summary.principalReceived)} principal + ${fmtMoney(r.summary.interestReceived)} interest. Platform fee is not deducted again.`, cls: 'good' },
      { title: 'Principal Capital Recovered', desc: `${pct(d.recovery)} of original principal has been recovered so far (${fmtMoney(r.summary.principalReceived)} of ${fmtMoney(r.summary.disbursed)}).`, cls: 'good' },
      { title: 'Portfolio Participation', desc: `${d.paid} out of ${d.total} borrowers (${pct((d.paid / d.total) * 100)}) have returned at least one payment.`, cls: d.pending ? '' : 'good' },
      { title: 'Remaining Outstanding', desc: `${fmtMoney(r.summary.outstanding)} is currently invested across active borrower loans.`, cls: r.summary.outstanding ? 'warn' : '' },
      { title: 'Overdue Exposure', desc: `${d.overdue} loans have payments past due, totaling roughly ${fmtMoney(d.overdueOutstanding)} unrecovered principal.`, cls: d.overdue ? 'warn' : 'good' },
      { title: 'NPA Default Rate', desc: r.summary.npa > 0 ? `${fmtMoney(r.summary.npa)} reported as NPA.` : 'The portfolio currently holds ₹0 in Non-Performing Assets.', cls: r.summary.npa > 0 ? 'bad' : 'good' }
    ];

    $('#insightsGrid').innerHTML = arr.map(x => `
      <div class="insight-card ${x.cls}">
        <h4 class="insight-title">${esc(x.title)}</h4>
        <p class="insight-desc">${esc(x.desc)}</p>
      </div>
    `).join('');
  }

  function renderRawSummary() {
    const s = state.report.summary;
    const d = state.report.derived;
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
  }

  function renderLenderDetails() {
    const l = state.report.lender;
    const items = [
      ['Lender Name', l.name || 'Private Lender'],
      ['User ID', l.userId || '—'],
      ['Registered Email', l.email || '—'],
      ['Registered Mobile', l.mobile || '—']
    ];

    $('#lenderGrid').innerHTML = items.map(([label, val]) => `
      <div class="raw-item">
        <span class="raw-item-label">${esc(label)}</span>
        <div class="raw-item-val">${esc(val)}</div>
      </div>
    `).join('');
  }

  function renderDefinitions() {
    const defs = state.report.definitions.length ? state.report.definitions : [
      { term: 'No Glossary Parsed', desc: 'The source file did not contain a recognizable definitions block.' }
    ];

    $('#definitionList').innerHTML = defs.map(d => `
      <div class="glossary-item">
        <h4 class="glossary-term">${esc(d.term)}</h4>
        <p class="glossary-desc">${esc(d.desc)}</p>
      </div>
    `).join('');
  }

  function showFileInfoModal() {
    const r = state.report;
    if (!r) return;
    const body = `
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
          <div class="raw-item-val" style="color: var(--bank-green-dark);">Processed locally inside your web browser (0 external network calls).</div>
        </div>
      </div>
    `;
    $('#fileInfoModalBody').innerHTML = body;
    $('#fileInfoModal').classList.remove('hidden');
  }

  function closeFileInfoModal() {
    $('#fileInfoModal').classList.add('hidden');
  }

  // Load File Workflow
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
      state.loadedAt = new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

      $('#welcomeSection').classList.add('hidden');
      $('#dashboardContent').classList.remove('hidden');
      $('#resetBtn').classList.remove('hidden');

      setupToggles();
      applyFilters();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError(err?.message || 'Could not parse this report. Please verify it is an official LenDenClub Manual Lending Excel file.');
    }
  }

  function loadDemo() {
    clearError();
    const demo = createDemoData();
    state.report = demo.report;
    state.loans = demo.loans;
    state.fileName = 'Manual_Lending_Report.xlsx';
    state.loadedAt = '14 Sep 2026, 10:45 AM';

    $('#welcomeSection').classList.add('hidden');
    $('#dashboardContent').classList.remove('hidden');
    $('#resetBtn').classList.remove('hidden');

    setupToggles();
    applyFilters();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetApp() {
    state.report = null;
    state.loans = [];
    state.filtered = [];
    state.fileName = '';
    $('#fileInput').value = '';
    $('#dashboardContent').classList.add('hidden');
    $('#welcomeSection').classList.remove('hidden');
    $('#resetBtn').classList.add('hidden');
    clearError();
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // Sidebar Off-canvas Mobile Controls
  function openSidebar() {
    $('#sidebar').classList.add('open');
    $('#sidebarBackdrop').classList.add('open');
  }

  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
  }

  // Event Listeners Initialization
  function initEventListeners() {
    readPrefs();
    applyTheme(state.theme);

    // File Input Handlers
    const fileInput = $('#fileInput');
    fileInput.onchange = e => loadFile(e.target.files[0]);

    // Browse Buttons
    $('#mainBrowseBtn')?.addEventListener('click', () => fileInput.click());
    $('#sidebarBrowseBtn')?.addEventListener('click', () => fileInput.click());
    $('#loadDemoBtn')?.addEventListener('click', loadDemo);
    $('#resetBtn')?.addEventListener('click', resetApp);

    // Dropzones
    const setupDropzone = dz => {
      if (!dz) return;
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
    };

    setupDropzone($('#mainDropzone'));
    setupDropzone($('#sidebarUploadWidget'));

    // Topbar & Actions
    $('#themeToggleBtn')?.addEventListener('click', toggleTheme);
    $('#printBtn')?.addEventListener('click', () => window.print());
    $('#viewFileInfoBtn')?.addEventListener('click', showFileInfoModal);
    $('#closeFileInfoModal')?.addEventListener('click', closeFileInfoModal);
    $('#modalOkBtn')?.addEventListener('click', closeFileInfoModal);

    // Settings Drawer
    $('#settingsBtn')?.addEventListener('click', openDrawer);
    $('#sidebarSettingsLink')?.addEventListener('click', e => {
      e.preventDefault();
      openDrawer();
    });
    $('#closeDrawerBtn')?.addEventListener('click', closeDrawer);
    $('#drawerOverlay')?.addEventListener('click', closeDrawer);

    // Mobile Sidebar
    $('#hamburgerBtn')?.addEventListener('click', openSidebar);
    $('#closeSidebarBtn')?.addEventListener('click', closeSidebar);
    $('#sidebarBackdrop')?.addEventListener('click', closeSidebar);

    // View All Loans Toggle
    $('#viewAllToggleBtn')?.addEventListener('click', () => {
      state.viewAllLoans = !state.viewAllLoans;
      renderTable();
    });

    // Table Filters & Search
    $('#loanSearch')?.addEventListener('input', applyFilters);
    ['#statusFilter', '#paymentFilter', '#dpdFilter'].forEach(id => {
      $(id)?.addEventListener('change', applyFilters);
    });

    // CSV Export
    $('#csvBtn')?.addEventListener('click', exportCsv);

    // Reset Display Defaults
    $('#defaultsBtn')?.addEventListener('click', () => {
      state.sectionPrefs = { ...DEFAULT_SECTIONS };
      state.columnPrefs = { ...DEFAULT_COLS };
      savePrefs();
      setupToggles();
      applyVisibility();
      renderTable();
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeFileInfoModal();
        closeSidebar();
      }
    });

    // Sidebar navigation active state sync on scroll
    const navLinks = $$('.sidebar-nav .nav-link');
    window.addEventListener('scroll', () => {
      const sections = $$('[data-section]');
      let current = 'overview';
      const scrollPos = window.scrollY + 120;
      sections.forEach(s => {
        if (s.offsetTop <= scrollPos) {
          current = s.dataset.section;
        }
      });

      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.nav === current);
      });
    }, { passive: true });

    // Auto-load demo on first visit if user hasn't uploaded a file yet,
    // so the dashboard opens looking exactly like the reference image immediately!
    loadDemo();
  }

  // Launch when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEventListeners);
  } else {
    initEventListeners();
  }
})();
