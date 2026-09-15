<div align="center">

  <img src="assets/icons/logo-mark.svg" alt="LenDenClub Analyzer Logo" width="80" height="80" style="margin-bottom: 12px;">

  # LenDenClub Lending Dashboard (LCD)

  <p align="center">
    <strong>An executive-grade, 100% client-side financial analytics platform for LenDenClub Manual Lending reports.</strong>
  </p>

  <p align="center">
    Transform raw P2P lending Excel workbooks into an interactive, institutional-quality portfolio dashboard — privately inside your web browser.
  </p>

  <!-- Badges -->
  <p align="center">
    <a href="https://github.com/Bishal-279/LCD/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="License: MIT">
    </a>
    <img src="https://img.shields.io/badge/Privacy-100%25%20Client--Side-10B981?style=for-the-badge&logo=shield" alt="100% Client-Side">
    <img src="https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge" alt="Version 1.0.0">
    <img src="https://img.shields.io/badge/Build-Passing-10B981?style=for-the-badge&logo=githubactions&logoColor=white" alt="Build Status">
    <img src="https://img.shields.io/badge/Theme-Light%20%2F%20Dark-8B5CF6?style=for-the-badge" alt="Theme Support">
  </p>

  <p align="center">
    <a href="#overview">Overview</a> •
    <a href="#key-features">Key Features</a> •
    <a href="#financial-calculation-engine">Financial Engine</a> •
    <a href="#modular-view-architecture">View Architecture</a> •
    <a href="#quick-start">Quick Start</a> •
    <a href="#privacy--security">Security</a> •
    <a href="#deployment">Deployment</a>
  </p>

</div>

---

## Overview

**LCD (LenDenClub Lending Dashboard)** is a client-side financial analytics engine built for investors participating in P2P manual lending on LenDenClub.

Instead of manually deciphering thousands of raw spreadsheet cells across disjointed worksheets, LCD parses official **Manual Lending Reports** (`.xlsx`, `.xls`, `.xlsm`) on the fly, reconciling summary statements against individual loan transactions with zero backend dependencies.

```text
┌─────────────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
│  LenDenClub Excel (.xlsx)│ ───► │  In-Browser SheetJS Engine│ ───► │ Modular Financial Views │
│  (Manual Lending Export) │      │  (Zero Server Uploads)  │      │ (KPIs, Charts, Tables)  │
└─────────────────────────┘      └─────────────────────────┘      └─────────────────────────┘
```

> [!IMPORTANT]
> **Privacy First**: All calculations, parsing, and data manipulations occur purely in your browser's local memory. No financial records, borrower details, or account identifiers are ever transmitted across the network.

---

## Key Features

### 1. Executive Priority KPI Cards
Strong visual emphasis using calibrated, WCAG AAA financial color engineering:
- **Bank Credited**: Net cash credited to your bank account (`Principal Received + Interest Received`).
- **Principal Received**: Capital successfully recovered from borrowers.
- **Interest Received**: Interest yield earned and credited.
- **Overdue Count**: Active loans with delinquency (`DPD > 0`).
- **NPA Count**: Non-performing assets and defaulted exposure.

### 2. Secondary Portfolio Indicators
- **Total Invested Capital**: Disbursed principal across all participation agreements.
- **Principal Outstanding**: Active unrecovered capital remaining in the market.
- **Platform Fee**: Service and transaction charges accounted for transparently.
- **Repayment Ratio**: Completed vs. active loans with recovery rates.
- **Supplementary Metrics**: Weighted Average Interest Rate, Illustrative Gain, Report P&L, and Cashflow Gap checks.

### 3. Visual Analytics & Charts
- **Principal Overview**: Donut chart tracking recovered capital percentage vs. active balance.
- **Income Overview**: Comparative bar chart of principal vs. interest yield with scale markings (`15K`, `10K`, `5K`, `0`).
- **Loan Status Donut**: Participation distribution across Repaid, Overdue, and NPA tiers.
- **DPD Aging Meters**: Risk distribution across `0 DPD`, `1–7 days`, `8–30 days`, and `31+ days`.
- **Borrower Score Bands**: Distribution of loans grouped by LenDenClub credit rating scores.

### 4. Searchable & Filterable Loan Table
- Real-time search across **Loan ID**, **Order ID**, and **Borrower Name**.
- Multi-dimensional filters:
  - **Status**: All, Active, Closed
  - **Repayment**: All, Has Repayment, No Repayment
  - **Delinquency**: All, On Time (`0 DPD`), Overdue (`>0 DPD`)
- Multi-column sort (ascending / descending) and one-click **CSV Export**.
- Customizable column visibility drawer saved to `localStorage`.

### 5. Production UI/UX Polish
- **Single-Page View Router**: Modular views for Dashboard, Portfolio, Analytics, Repayments, Risk, Data Table, and Workbook Summary.
- **Zero-State Experience**: On initial launch, all data initializes to `0` / empty placeholder rings until a file is provided.
- **Instant Reset Actions**: Click the top-left logo to refresh/reset, or tap the header **Reset Data** button to clear loaded state.
- **Fluid Responsiveness**: Engineered for 4K displays, laptops, iPads, and smartphones with an off-canvas drawer.
- **Theme Switcher**: Instant light/dark theme toggle with persistent preference storage.

---

## Financial Calculation Engine

The dashboard adheres strictly to the core accounting principles of P2P manual lending:

```text
Bank Credited = Principal Received + Interest Received
```

#### Example Calculation:

$$\begin{aligned}
\text{Principal Received} & : \text{₹11,848.33} \\
\text{Interest Received} & : \text{₹1,073.20} \\
\hline
\mathbf{\text{Bank Credited}} & : \mathbf{\text{₹12,921.53}}
\end{aligned}$$

> [!NOTE]
> **Platform Fee Handling**: The platform fee reported by LenDenClub is displayed for informational transparency. It is **never subtracted again** from Principal Received or Interest Received because those received numbers represent the net credited amounts.

### Discrepancy Reconciliation
LCD cross-validates official **Manual Lending Summary** numbers against the bottom-up sum of all individual loan records. If discrepancies exceed $₹0.05$, an automated warning banner highlights the delta.

---

## Modular View Architecture

The platform operates as a fast, single-page application (SPA) with 8 dedicated view workspaces:

| View | Identifier | Description |
|---|---|---|
| **Upload Report** | `#upload` | Default intake screen with drag-and-drop dropzone & privacy validation |
| **Lending Dashboard** | `#dashboard` | Executive summary, 5 priority cards, chart triad, and 5 recent loans |
| **Loan Portfolio** | `#portfolio` | Capital recovery donut, disbursed vs. outstanding split, and loan progress |
| **Portfolio Analytics** | `#analytics` | Income breakdown, interest tier distribution, borrower score curves, insights |
| **Repayment Health** | `#repayments` | Borrower participation (Paid vs. Pending), completion status |
| **Borrower & Risk** | `#risk` | DPD distribution meters, default metrics, and at-risk overdue loans table |
| **All Loans Table** | `#table` | Comprehensive data table with sorting, search, column toggles, and CSV export |
| **Workbook Summary** | `#report` | Extracted summary values, lender identity verification, and source glossary |

---

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/Bishal-279/LCD.git
cd LCD
```

### 2. Run locally

Because LCD is a pure static web application, you can simply double-click `index.html` to open it in any modern browser.

Alternatively, run a lightweight local static server:

```bash
# Using Python 3
python -m http.server 8080

# Using Node.js
npx serve .
```

Then visit:
```text
http://localhost:8080
```

---

## Supported Report Formats

LCD is calibrated for official **LenDenClub Manual Lending Reports**. The parser detects workbooks containing:

1. A sheet with a `Manual Lending Summary` metadata block.
2. A loan transaction table containing required fields:
   - `Loan ID`
   - `Disbursed Amount (₹)`
   - `Total Amount Received (₹)`
   - `Principal Received (₹)`
   - `Interest Received (₹)`
   - `Loan Status`
   - `DPD (days past due)`
   - `Interest Rate (%)`
   - `Tenure (months)`

---

## Tech Stack

| Component | Technology | Rationale |
|---|---|---|
| **Structure** | Semantic HTML5 | Clean accessibility and SEO-ready layout |
| **Styling** | Modern CSS3 (Grid / Flexbox / Custom Properties) | Zero framework bloat, sub-millisecond render |
| **Logic** | Vanilla JavaScript (ES6+) | Native performance, reactive view router |
| **Excel Parser** | SheetJS (xlsx.full.min.js) | Standard in-browser workbook parsing |
| **Icons** | Custom Scalable SVGs | Crisp geometry on high-DPI displays |
| **Storage** | LocalStorage API | Persists user theme, visible columns & preferences |

---

## Privacy & Security

- **Zero Telemetry**: No trackers, no analytics scripts, and no external API requests.
- **Local Isolation**: Your financial statements reside strictly within your browser's execution thread.
- **Air-Gap Compatible**: Can be run completely offline once the static files and dependencies are cached.

---

## Deployment

LCD requires zero build steps and can be hosted seamlessly on any static host:

### Deploying to GitHub Pages:
1. Navigate to your repository on GitHub.
2. Click **Settings** > **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set branch to `main` and folder to `/(root)`.
5. Click **Save** — your site will be live in seconds!

Also deploys with zero configuration on **Cloudflare Pages**, **Vercel**, or **Netlify**.

---

## Author

**Bishal Das**  
GitHub: [@Bishal-279](https://github.com/Bishal-279)

---

## Disclaimer

This dashboard is an independent analytical tool and is **not officially affiliated with, endorsed by, or sponsored by LenDenClub or Innofin Solutions Private Limited**. This software does not provide financial or investment advice.

---

## License

Distributed under the [MIT License](LICENSE).
