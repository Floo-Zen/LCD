<div align="center">

  <img src="assets/logo/logo.svg" alt="LenDen Club Analytic Dashboard Logo" width="88" height="88">

  # LenDen Club Analytic Dashboard

  <p align="center">
    <strong>LenDen Club App's Manual Lending Document Analytic Dashboard</strong>
  </p>

  <p align="center">
    Transform raw Manual Lending Excel workbooks into an interactive, institutional-quality portfolio workstation — 100% private and computed entirely within your browser.
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Version-2.7.8-2563EB?style=for-the-badge&logo=semver&logoColor=white" alt="Version 2.7.8">
    <img src="https://img.shields.io/badge/Security-Hardened%20(CWE--1236%20Clean)-10B981?style=for-the-badge&logo=securityscorecard&logoColor=white" alt="Security Hardened">
    <img src="https://img.shields.io/badge/Repository-Private-8B5CF6?style=for-the-badge&logo=github&logoColor=white" alt="Private Repository">
    <a href="https://lcd.ekatraya.com"><img src="https://img.shields.io/badge/Live%20Deploy-lcd.ekatraya.com-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Deployment"></a>
    <img src="https://img.shields.io/badge/Privacy-100%25%20Local-10B981?style=for-the-badge&logo=shield&logoColor=white" alt="Privacy">
    <img src="https://img.shields.io/badge/Architecture-Zero%20Backend-0B1526?style=for-the-badge&logo=html5&logoColor=white" alt="Zero Backend">
  </p>

  <p align="center">
    <a href="#-legal-notice--trademark-disclaimer">Legal Disclaimer</a> •
    <a href="#-key-features">Key Features</a> •
    <a href="#-demo-feature">Demo Feature</a> •
    <a href="#-financial-calculation-engine">Financial Engine</a> •
    <a href="#-unified-dashboard-architecture">Architecture</a> •
    <a href="#-data-pipeline--workflow">Data Pipeline</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-deployment--roadmap">Deployment & Roadmap</a> •
    <a href="#-security--privacy-guarantee">Security</a> •
    <a href="#-version-changelog">Changelog</a> •
    <a href="#-author">Author</a>
  </p>

  <br>

  ```text
  ┌──────────────────────────────────────────────────────────────────────────────────┐
  │  LENDEN CLUB ANALYTIC DASHBOARD v2.8.0 — EXECUTIVE FINANCIAL WORKSTATION         │
  ├──────────────────────────────────────────────────────────────────────────────────┤
  │  • Clean Mail Delivery Status (No Web Server Msg) • Strict-Origin Referrer Fix   │
  │  • Interactive Sample Excels Dropdown Selector   • Demo Drag-and-Drop Removed    │
  │  • Consolidated Topbar Hamburger Menu            • Uncluttered Upload Hero Drop  │
  │  • Multi-Device Responsive Text & Card Fitting   • Disclaimer Capabilities Grid  │
  │  • Native Email Tooltip Removed from Form        • 100% Air-Gapped Privacy       │
  │  • Automatic Scroll-to-Top on File Load          • Single Divider Line in Footer │
  │  • Obfuscated Admin Mail (Zero Scraping)         • Universal Static & Cloud Host │
  └──────────────────────────────────────────────────────────────────────────────────┘
  ```

</div>

---

## ⚖️ Legal Notice & Platform Independence Disclaimer

> [!CAUTION]
> **NOT AN OFFICIAL LENDENCLUB SERVICE — INDEPENDENT COMMUNITY ANALYTICAL WORKSTATION**
> - **Zero Commercial Affiliation**: This web application is an **independent analytical dashboard** engineered by **Ekatraya Technologies** solely to assist individual peer-to-peer (P2P) lenders in visually inspecting, reconciling, and understanding their manual lending portfolios from their own self-downloaded spreadsheet statements.
> - **Trademark Notice**: **LenDenClub** and all associated logos, branding, or marks are registered trademarks of **Innofin Solutions Private Limited** (or their respective owners). Their use within this repository and interface is strictly **nominative fair use** intended exclusively to identify file format compatibility with user-exported reports.
> - **No Endorsement or Sponsorship**: This workstation is **not sponsored, endorsed, authorized, operated, or maintained by Innofin Solutions Private Limited**. No financial advice is offered, and the software makes no claim to official status.
> - **100% Client-Side Privacy**: The application operates in an air-gapped browser sandbox. No user credentials, loan records, borrower data, or financial transactions are ever transmitted or saved to external databases.

---

## 🏢 About Ekatraya Technologies

> **"Together Towards Tomorrow"** — [Ekatraya](https://ekatraya.com) is an independent technology brand building focused digital products, software utilities, web platforms, and engineering experiments with an emphasis on usefulness, clarity, and long-term thinking.

- **Company**: **Ekatraya Technologies**
- **Official Website**: [https://ekatraya.com](https://ekatraya.com)
- **Direct Contact**: [admin@ekatraya.com](mailto:admin@ekatraya.com)
- **Core Engineering Principles**:
  - *Useful before complicated.* (Focus on what helps, and keep the path to value clear)
  - *Reliable before impressive.* (Stability and maintainability matter more than spectacle)
  - *Learn through building.* (Understanding grows through thoughtful experimentation)
  - *Improve through iteration.* (Real progress comes from reflection and steady refinement)

> [!IMPORTANT]
> **Document Compatibility Scope**: This workstation currently exclusively supports **LenDenClub App's Manual Lending Document Analytics**. It is specifically calibrated to ingest and parse official LenDenClub Manual Lending Excel workbooks (`MANUAL_LENDING_REPORT_*.xlsx`, `.xls`, `.xlsm`). Other report types or third-party formats are not supported in this release.

---

## ⚡ Highlights at a Glance

| Feature | Description | Benefit |
|:---|:---|:---|
| 🛡️ **Air-Gapped Privacy** | All Excel parsing and formula executions occur purely inside browser memory. | Zero risk of financial data leaking to external servers. |
| 📊 **Unified Single Dashboard** | Continuous, single-screen dashboard with smooth-scroll section jump navigation. | Complete A–Z portfolio visibility in one cohesive place. |
| 🔢 **Standardized Date Engineering** | Formatted strictly as `DD/MMM/YYYY` (e.g., `14/Sep/2026`) across all cards, tables, and chips. | Clean, non-ambiguous financial date readability. |
| 📄 **10 / 20 / 50 List Pagination** | Robust row-count controls across All Loans, Overdue Accounts, and Borrower Progress. | Effortless browsing of large loan books without viewport clutter. |
| 🖨️ **Full 100+ Record Print Engine** | Automatically expands 100% of rows during print so zero records are cut off. | Institutional-grade printable PDFs with repeated headers. |
| 💾 **Multi-Dataset Header Export** | Export dropdown with All Loans (CSV), Overdue (CSV), Summary (CSV), and PDF Report. | Multi-dimensional export versatility for spreadsheet analysis. |
| 💎 **Financial Color Engineering** | Strict WCAG AAA color engineering across Emerald, Royal Blue, Violet, Amber, and Crimson. | Instant cognitive clarity on cash inflows, yield, and risk. |
| 🔄 **Instant Reset Controls** | Click top-left logo to reload/reset, or use the header "Reset Data" button. | Quick, clean slate for testing new reports or clearing data. |

---

## 📊 Key Features

### 1. Executive Priority Metric Cards
Calibrated visual indicators with custom icon badges, color accents, and built-in contextual tooltips:
- 🟢 **Bank Credited**: Exact net capital credited to your bank account (`Principal Received + Interest Received`).
- 🔵 **Principal Received**: Disbursed capital recovered back from borrowers.
- 🟣 **Interest Received**: Cumulative interest earnings credited to your balance.
- 🟠 **Overdue Count**: Number of delinquent accounts with Days Past Due (`DPD > 0`).
- 🔴 **NPA Count**: Total count of non-performing assets and default agreements.

### 2. Secondary Portfolio Indicators
- **Total Invested Capital**: Total disbursed principal across all loans.
- **Principal Outstanding**: Unrecovered capital actively deployed in borrower accounts.
- **Platform Fee**: Explicit informational accounting of platform charges (already factored into net returns).
- **Repayment Ratio**: Percentage and count of borrowers who have returned capital (`Paid vs. Pending`).
- **Active & Closed Counts**: Live portfolio agreements vs. fully recovered agreements.
- **Supplementary Drawer**: Instant access to Report P&L, Illustrative Returns, and Disbursed-Weighted Average Rates.

### 3. Dynamic Visual Charts
```text
  ┌────────────────────────┐  ┌────────────────────────┐  ┌────────────────────────┐
  │   Principal Overview   │  │    Income Overview     │  │      Loan Status       │
  │     (Donut Chart)      │  │      (Bar Chart)       │  │     (Donut Chart)      │
  │   Recovered vs Active  │  │  Principal vs Interest │  │  Repaid / Overdue / NPA│
  └────────────────────────┘  └────────────────────────┘  └────────────────────────┘
```
- **Principal Donut**: Real-time recovery percentage with inner metric readout and interactive legend.
- **Income Comparison Bars**: Visual comparison of principal returned vs. interest yield with scale markings (`15K`, `10K`, `5K`, `0`).
- **Loan Status Breakdown**: Segmented breakdown of Repaid, Delinquent, and Defaulted loans.
- **DPD Aging Meters**: Risk distribution across `0 DPD`, `1–7 days`, `8–30 days`, and `31+ days`.
- **Interest Rate Tiers**: Distribution across reported interest yield tiers (`<35%`, `35–37.99%`, `38–40.99%`, `41%+`).
- **Borrower Score Bands**: Distribution curves across LenDenClub credit rating tiers (`<750`, `750–774`, `775–799`, `800+`).

### 4. Interactive Loan Records Table & List Pagination
- **Rows Per Page Selection**: Toggle view between **10, 20, or 50 rows per page** with seamless pagination.
- **Instant Search**: Filter by Loan ID, Order ID, or Borrower Name.
- **Multi-Filter Controls**: Filter by Status (`Active`/`Closed`), Repayment (`Has Repayment`/`No Repayment`), and DPD (`On Time`/`Overdue`).
- **Sortable Columns**: Click any column header to toggle ascending or descending sorting.
- **Dedicated Export CSV & PDF**: Export table records directly to CSV or generate clean printable PDF pages.
- **Column Customization**: Enable or disable specific columns via the Settings drawer, saved to `localStorage`.

### 5. Multi-Dataset Export & Print Engine
- **Header Export Dropdown**:
  - 🖨️ **Printable Report (PDF)**: Complete portfolio report printout (positioned at the top).
  - 📄 **All Loans (CSV)**: Full portfolio records formatted with sanitized UTF-8 quotes.
  - ⚠️ **Overdue Accounts (CSV)**: Filtered list of loans currently with `DPD > 0`.
  - 📋 **Summary & Metrics (CSV)**: Executive summary, lender account details, portfolio totals, and yield stats.
- **Full 100+ Record Printout**: When triggering Print / PDF, the engine automatically expands all paginated tables and borrower progress lists. All 100+ loan records are printed cleanly without truncation, scroll clipping, or missing data.

---

## 🧪 Interactive Demo Feature

For instant testing, demonstrations, and exploration without requiring an actual confidential workbook, the dashboard provides a realistic sample **Manual Lending Demo Report**:

- **Pre-Generated Realistic Workbook**: `MANUAL_LENDING_REPORT_DEMO_17895000000000.xlsx` crafted directly from authentic LenDenClub Manual Lending statements in `test docs/`.
- **Realistic Portfolio Data**: 30 diverse loans totaling ₹30,500 disbursed capital with realistic distributions:
  - Rates: `<35%`, `35–37.99%`, `38–40.99%`, `41%+`
  - Statuses: Active, Closed, and Overdue accounts (`DPD > 0`)
  - Scores: 650 to 840
- **Flexible Interactions**:
  1. **One-Click Instant Load**: Click the prominent Demo Card or the *"Load Demo"* button.
  2. **Interactive Drag & Drop**: Drag the Demo Card directly into the main dropzone or header upload box.
  3. **Direct File Download**: Download the raw `.xlsx` file via the *"Download"* action.
- **100% In-Browser & Offline**: Built with embedded fallback data to run seamlessly across both `https://lcd.ekatraya.com` and local `file:///` offline browser environments.

---

## 🧮 Financial Calculation Engine

The dashboard adheres strictly to the primary accounting principle of P2P manual lending:

$$\mathbf{\text{Bank Credited}} = \text{Principal Received} + \text{Interest Received}$$

#### Practical Example:

$$\begin{array}{llr}
\text{Principal Received (Returned Capital)} & : & \text{₹11,848.33} \\
\text{Interest Received (Net Earnings)} & : & \text{₹1,073.20} \\
\hline
\mathbf{\text{Bank Credited (Total Inflow to Bank)}} & : & \mathbf{\text{₹12,921.53}}
\end{array}$$

> [!NOTE]
> **Platform Fee Handling**: The Platform Fee reported in LenDenClub workbooks is displayed for transparent informational reconciliation. It is **never subtracted again** from Principal Received or Interest Received because those reported figures represent the net credited amounts after platform processing.

### Automated Reconciliation Engine
The system performs an automated double-entry verification:
1. It reads the official **Manual Lending Summary** numbers.
2. It sums each column bottom-up from the individual loan rows.
3. If a discrepancy greater than $₹0.05$ is detected, an automated **Reconciliation Warning Banner** identifies the variance.

---

## 🗂️ Unified Dashboard Architecture

All A–Z portfolio intelligence is organized into a single, cohesive **Main Dashboard**:

```text
LCD Unified Dashboard
├── Initial Upload Screen    -> Clean dropzone; Print, Reset, and Export hidden until data is loaded
└── Active Dashboard Layout (All sections in one unified view)
    ├── A. Executive Status Banner & Bank-Credit Reconciliation Note
    ├── B. 5 Hero Priority Cards (Bank Credited, Principal, Interest, Overdue, NPA)
    ├── C. Secondary KPIs & Supplementary Calculations Drawer
    ├── D. Overview Charts Triad (Principal Donut, Income Bars, Status Breakdown)
    ├── E. Disbursed vs. Recovered Capital & Paginated Loan Progress Meters (10/20/50 rows)
    ├── F. Portfolio Analytics (Rate Tiers, Borrower Score Curves, Smart Insights)
    ├── G. Repayment Health (Borrower Participation, Active vs Closed, Completion)
    ├── H. Borrower & Risk Monitoring (DPD Meters, Risk Snapshot, Paginated Overdue Table)
    ├── I. All Loans Data Table (Full search, multi-filter, 10/20/50 pagination, CSV & PDF export)
    └── J. Official Workbook Summary, Lender Account Identity & LenDenClub Glossary
```

---

## 🔄 Data Pipeline & Workflow

```mermaid
flowchart TD
    A[📄 User selects .xlsx / .xls / .xlsm] --> B[⚙️ SheetJS Workbook Parser]
    B --> C{Validation Check}
    C -->|Invalid Structure| D[❌ Show Error Banner]
    C -->|Valid Manual Lending Report| E[📊 Extract Summary Metadata & Loan Rows]
    E --> F[🧮 Derive Portfolio Totals & Reconcile Delta]
    F --> G[💾 In-Memory Reactive State]
    G --> H[📈 Render Modular Workspaces & Charts]
    H --> I[📱 Responsive Views: Desktop / Tablet / Mobile]
```

---

## 🚀 Getting Started

### Method 1: Instant Direct Launch
Because LCD is built without build tools, package managers, or compilers, you can simply clone (authenticated access required for private repository) and open:

```bash
# 1. Clone private repository (authenticated via Floo-Zen)
git clone https://github.com/Floo-Zen/LCD.git

# 2. Enter directory
cd LCD

# 3. Open in your default browser
open index.html        # On macOS
start index.html       # On Windows
xdg-open index.html    # On Linux
```

### Method 2: Local Static Server (Recommended)
For the smoothest experience with local fonts and SheetJS loading:

```bash
# Python 3
python -m http.server 8080

# Node.js
npx serve .
```

Open `http://localhost:8080` in your browser.

---

## 📋 Supported Excel Reports

LCD is calibrated for official **LenDenClub Manual Lending Reports**. The parser detects:

1. A sheet containing the `Manual Lending Summary` metadata block.
2. A loan-level data table containing:
   - `Loan ID`
   - `Disbursed Amount (₹)`
   - `Total Amount Received (₹)`
   - `Principal Received (₹)`
   - `Interest Received (₹)`
   - `Loan Status` (`ACTIVE`, `CLOSED`, etc.)
   - `DPD (days past due)`
   - `Interest Rate (%)`
   - `Tenure (months)`
   - `LenDenClub Score`

---

## 🛠️ Tech Stack & Philosophy

```
  HTML5 Semantic Web     Modern CSS3 (Grid/Flex)     Vanilla JS (ES6+)     SheetJS Parser
      [Structure]             [Presentation]             [Logic]            [Engine]
```

- **Zero Framework Bloat**: No React, Angular, or heavy runtimes. Lightning fast 60fps rendering.
- **Modern Color Tokens**: Custom CSS custom properties supporting dynamic Light and Dark mode switching.
- **Crisp SVG Assets**: High-DPI scalable vector icons for sharp rendering on Retina / 4K monitors.
- **State Persistence**: Uses browser `localStorage` for theme and column preferences.

---

## 📂 Project Structure

```text
LCD/
├── index.html            # Main application shell & modular view containers
├── README.md             # Project documentation & guides
├── LICENSE               # Open-source MIT License
├── .gitignore            # Git exclusion rules
│
├── css/
│   ├── styles.css        # Master stylesheet importing modular components
│   ├── variables.css     # Design tokens, color system, typography & resets
│   ├── layout.css        # App shell, sticky topbar, header dropzone & buttons
│   ├── upload.css        # Upload hero dropzone & centered demo card container
│   ├── dashboard.css     # Status banner & priority KPI metric cards
│   ├── charts.css        # Conic donut charts, bar charts & progress meters
│   ├── tables.css        # Search, filter controls, data tables & pagination
│   ├── components.css    # Raw data grid, glossary, modals & column settings drawer
│   ├── theme.css         # Dark mode color engineering & SVG icon matrices
│   └── responsive.css    # Fluid breakpoints (<1360px down to <380px) & print engine
│
├── js/
│   ├── app.js            # SheetJS parser, financial calculations, SPA router & rendering
│   └── demo-data.js      # Embedded base64 sample workbook for offline/demo use
│
└── assets/
    ├── icons/            # 33+ optimized scalable vector graphics (SVG)
    └── demo/             # Sample LenDenClub manual lending .xlsx workbook
```

---

## 🛡️ Security Hardening & Privacy Guarantee

A comprehensive security audit was conducted across the entire LCD application. The platform enforces institutional-grade defensive controls across file ingestion, parsing, sanitization, and data export:

1. **Binary Magic Byte Signature Validation**:
   - Every uploaded workbook is inspected at the binary byte level before any parsing occurs.
   - Validates authentic ZIP signatures (`0x50 0x4B` / `PK\x03\x04`) for `.xlsx` / `.xlsm` and OLE2 signatures (`0xD0 0xCF 0x11 0xE0`) for legacy `.xls`.
   - Spoofed executables, scripts, or arbitrary binaries renamed with spreadsheet extensions are rejected immediately.

2. **File Size Limit & Browser DoS Protection**:
   - Enforces a strict **25 MB maximum file size limit** and checks for empty 0-byte files.
   - Protects the browser tab from Out-Of-Memory (OOM) crashes and client-side Denial-of-Service (DoS) abuse (official LenDenClub statements are typically under 1 MB).

3. **Neutralization of CSV / Formula Injection (CWE-1236)**:
   - All exported CSV reports (*All Loans*, *Filtered Loans*, *Overdue Accounts*, and *Summary & Metrics*) pass every cell through `sanitizeCsvCell()`.
   - Any cell starting with formula trigger characters (`=`, `+`, `-`, `@`, `\t`, `\r`) has an apostrophe (`'`) prepended so spreadsheet applications (Excel, Calc, Google Sheets) treat them strictly as plain text, preventing DDE formula execution while preserving standard negative numeric values.

4. **Hardened SheetJS Parser Sandbox**:
   - Configured with `{ cellFormula: false, cellHTML: false, dense: true }`.
   - Formula evaluation traps, recursive calculation loops, and dangerous embedded HTML tags are disabled during workbook extraction.
   - Dense array mode reduces memory footprint during spreadsheet parsing.

5. **Subresource Integrity (SRI) & Content Security Policy (CSP)**:
   - External SheetJS dependency is pinned with a cryptographic SHA-384 Subresource Integrity hash (`sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT`).
   - Strict Content Security Policy meta directives restrict executable scripts exclusively to `'self'` and the verified SheetJS CDN.
   - Hardened with `<meta name="referrer" content="no-referrer">` and `<meta http-equiv="X-Content-Type-Options" content="nosniff">`.
   - Cloudflare Pages edge deployment includes a dedicated `_headers` file enforcing HSTS, X-Frame-Options (`DENY`), and restricted Permissions Policy.

6. **Defensive Storage & Error Sanitization**:
   - Schema and type validation on `localStorage` preferences protects the UI against corrupt or tampered storage data.
   - Error handlers sanitize workbook exceptions, preventing internal call stacks, system paths, or cryptic errors from leaking into the UI.

7. **100% Air-Gapped Local Privacy Guarantee**:
   - The platform makes **zero external network requests** containing financial data.
   - All parsing, reconciliation, and analytics run 100% locally inside your browser's JavaScript engine. You can disconnect from the internet and the entire platform remains fully functional.

---

## 🌐 Deployment & Commercial Roadmap

### ⚡ Current Edge Host (Work Environment)
The dashboard is continuously deployed at the edge via Cloudflare Workers under the work account:
- **Live Endpoint**: [https://lcd.ekatraya.com](https://lcd.ekatraya.com)
- **Deployment**: Automated continuous delivery synced with the private `main` branch.

### 🎯 Future Public Rollout & Commercial Monetization
- **Dedicated Custom Domain**: Future migration to a branded, self-explanatory custom domain (e.g. `lendentracker.in` / `lendentracker.com` / `lendenlens.app`).
- **Ad Network Monetization**: Prepared for non-intrusive financial ad placements (e.g., Google AdSense / privacy-compliant sponsor units).
- **Uncompromised Privacy Guarantee**: Even upon public release, the 100% client-side, zero-backend, in-browser parsing architecture remains strictly preserved. No financial or loan data will ever touch external servers.

---

## 📜 Version Changelog

### v2.8.0 (Current Release — Clean Mail Delivery Status & Referrer Policy Fix)
- **Removed "Web Server Required" Notice**:
  - Eliminated the `file://` protocol check that displayed "Make sure you open this page through a web server, FormSubmit will not work in pages browsed as HTML files." — since the app is properly hosted, this notice was unnecessary and confusing.
  - The feedback form now always proceeds directly to mail delivery via FormSubmit AJAX, showing clean real-time status messages.
- **Clean Mail Delivery Status Messages**:
  - **In-Flight**: `"Sending mail... Please wait."` with animated spinner button (`Sending Mail...`).
  - **Success**: `"✓ Mail Sent: Your feedback has been successfully delivered!"` with green success badge and button text change to `Mail Sent!`.
  - **Activation Required**: `"Action Required: Please click 'Activate Form' in the admin email to activate delivery."` — clean warning for first-time FormSubmit activation.
  - **Failure**: `"✕ Mail could not be sent. (reason)"` with red error badge. Any raw FormSubmit "web server" messages are intercepted and replaced with user-friendly text.
- **Referrer Policy Updated**:
  - Changed `<meta name="referrer">` from `no-referrer` to `strict-origin-when-cross-origin` so FormSubmit receives the domain origin and stops rejecting requests as local file browsing.
- **Dark Theme Feedback Status Badges**:
  - Added dedicated dark mode overrides for `.feedback-status-msg.success` (emerald green), `.feedback-status-msg.error` (red), and `.feedback-status-msg.warning` (amber) with matching border treatments.

### v2.7.9 (Interactive Sample Excels Dropdown & Clean Real-File Dropzones)
- **Interactive Sample Excels Dropdown Selector**:
  - Replaced the multi-card grid with a compact, modern interactive dropdown selector (`#demoSelect`) wrapped in `.demo-dropdown-card`.
  - Displays dynamic badges, portfolio metadata (loan count, total value), and live risk commentary for all 3 curated scenarios (*Demo 01: Balanced Core*, *Demo 02: High-Yield Growth*, *Demo 03: Delinquency Risk*).
  - Clear, prominent action buttons: **Load Selected Demo** (`#loadDemoBtn`) and **Download .xlsx** (`#downloadDemoBtn`) with built-in offline base64 fallback for local `file:///` protocols.
- **Removed Sample Excel Drag-and-Drop Feature**:
  - Eliminated `draggable="true"` and drag listeners from demo cards to prevent accidental demo loads when dragging items across the browser window.
  - Dropzones (`#mainDropzone` and `#headerUploadZone`) now strictly accept real user files from their operating system, ensuring zero confusion between sample demo data and genuine user workbooks.

### v2.7.8 (Executive Hamburger Menu, Relocated Dropzone Specs & Responsive Overhaul)
- **Executive Topbar Hamburger Menu & Controls Popover**:
  - Replaced individual header buttons (*Upload Excel*, *Export PDF/CSV*, *Appearance Toggle*, *Table Columns*, *Reset Dashboard*) with a single, sleek right-aligned **Hamburger Menu** (`#hamburgerMenuBtn`).
  - Toggles a frosted glass dropdown panel (`#hamburgerDropdown`) with organized categories: *Report & Data*, *Export & Reports*, *Preferences*, and *Governance & Support*.
  - Preserved full drag-and-drop workbook upload functionality via `#headerUploadZone` and `#headerFileInput` inside the menu.
  - Retained accessible escape dismiss, outside click close, and automatic item selection handling.
- **Removed Email Form Native Tooltip**:
  - Removed browser default `title` attribute tooltip from `#feedbackEmail` input, maintaining inline validation and error messages without distracting hover popups.
- **Relocated Architecture & Privacy Highlights into Legal & Privacy Notice**:
  - Removed `.upload-hero-specs` from inside the main hero drag-and-drop zone (`#mainDropzone`), creating a cleaner, focused file upload box.
  - Integrated the key architectural guarantees (*100% Client-Side Privacy*, *Instant Capital Recovery & Risk Reconciliation*, *Pagination, PDF Export & Full 100+ Borrower Printout*) into the auto-opening **Legal & Privacy Notice** dialog (`#disclaimerModal`).
- **Comprehensive Multi-Device Responsive Overhaul**:
  - Fixed mobile topbar wrapping: on all mobile viewports (≤640px, ≤480px, ≤380px), the topbar now stays on a single elegant horizontal row with logo on left and hamburger on right.
  - Optimized viewport fitting for all modals with dynamic `100dvh` boundaries and smooth touch scrolling.
  - Tuned KPI value typography, demo cards, and tables to eliminate awkward text wrapping and horizontal overflow on small phone screens (320px–480px).

### v2.7.7 (Privacy Hardening: Obfuscated Public Admin Email)
- **Eliminated Visible Admin Email Address**:
  - Completely removed visible `admin@ekatraya.com` from the footer Governance & Trust link list, preventing email scrapers and harvest bots from indexing the mailbox.
  - Updated feedback modal header description to refer generically to the product team (*"messages deliver directly to the Ekatraya product team"*).
  - Sanitized in-flight UI status messages (*"Delivering your message..."*, *"✓ Thank you! Your feedback has been delivered successfully to the team."*).
  - Secure backend dispatch to `https://formsubmit.co/ajax/admin@ekatraya.com` remains fully active, ensuring form submissions land directly in the administrator inbox without public exposure.

### v2.7.6 (Disclaimer Modal, Auto Scroll-to-Top, Clean Header & Polish)
- **Dedicated Disclaimer Popup Modal (Displayed on Every Visit)**:
  - Removed `.upload-disclaimer-notice` from inside the upload drag-and-drop hero card.
  - Engineered an executive modal dialog (`#disclaimerModal`) that opens automatically on each visit with frosted backdrop, institutional shield badge, non-affiliation notice, and *I Understand & Proceed* dismissal button.
- **Automated Smooth Scroll-to-Top**:
  - Automatically scrolls the window to the top (`window.scrollTo({ top: 0, behavior: 'smooth' })`) upon loading any Excel workbook or interactive demo file, ensuring immediate view of top KPIs.
- **Clean Header Navigation**:
  - Removed the `#openFeedbackModalBtn` button from the top sticky header; feedback modal remains accessible via the footer navigation link.
- **Single Footer Divider Line**:
  - Removed duplicate horizontal rule above the bottom micro-bar, restoring a single clean divider line.
- **Removed Redundant Formula Tag**:
  - Removed the `Bank Credited = Principal + Interest` tag from the Portfolio Overview section heading.
- **Repayment Coverage Design Fix**:
  - Resolved missing left accent border on the *Repayment Coverage* card in Derived Observations; now dynamically receives the crisp green `.insight-card.good` indicator for healthy recovery coverage.
- **Loan Inspector Identity Polish**:
  - Removed redundant inline `Ref: 55490100110001` text next to *Contract & Account Identity* header in the Loan Specification Dossier panel.

### v2.7.5 (Privacy/Legal Card Positioning Swap & Strict Email Format Rules)
- **Swapped Positions of Air-Gapped Trust Guarantee & Legal Disclaimer Cards**:
  - Reordered the cards at the top of the footer:
    1. **Top**: `100% Client-Side Air-Gapped Financial Privacy` trust guarantee card (`.footer-privacy-badge`) with shield icon and *Zero Network Egress* badge.
    2. **Bottom**: `Independent Community Workstation & Trademark Notice` legal card (`.footer-legal-card`) situated directly beneath the privacy guarantee.
  - Sits right above the divider and 3-column navigation grid, creating a natural trust-first hierarchy.
- **Strict Email Format Rules & Interactive Validation**:
  - Implemented strict HTML5 pattern `^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$` and title hint on `#feedbackEmail`.
  - Added RFC-compliant email regex checking in JavaScript with real-time `input` and `blur` validation.
  - Implemented `.is-invalid` red glowing border states and dedicated `#feedbackEmailError` inline error helper text (`Please enter a valid email format (e.g. name@domain.com)`).
  - Blocks form submission if the email fails format rules and shifts focus to the field with an inline alert.

### v2.7.4 (Legal Disclaimer Architecture, Strict Identity Fields & FormSubmit Activation Engine)
- **Repositioned Legal Notice Card Directly Above Footer**:
  - Moved `.footer-legal-card` from inside `<footer class="app-footer">` to sit prominently directly **above** the footer wrapped in `.site-legal-notice-wrap`.
  - Restored full institutional visual balance to the platform footer: Privacy Badge → Divider → 3 Clean Navigation Columns → Divider → Bottom Micro-Bar.
- **Enhanced Feedback Form Identity & Reply Routing**:
  - Replaced single combined sender input with separate, distinct required fields: **Your Name** (`#feedbackName`) and **Your Email** (`#feedbackEmail`) with RFC-compliant validation.
  - Automatically configured `_replyto: email` so direct replies from `admin@ekatraya.com` seamlessly target the feedback submitter.
  - Removed "Copy to Clipboard" button per requirements.
- **FormSubmit Activation & Environment Protocol Handling**:
  - Engineered activation status detection: when FormSubmit requires initial confirmation, the UI displays clear guidance alerting administrators to click "Activate Form" in their inbox/spam.
  - Added protocol detection: warns users when opened via direct `file://` to use a web server (`http://` or `https://`) for live API submissions.
  - Configured `_captcha: 'false'` payload to maintain frictionless submission without third-party challenges.

### v2.7.3 (In-App Direct Feedback Modal, Anti-Spam Defenses & Pristine Footer Layout)
- **Dedicated In-App Feedback Modal (Zero External Mail App Required)**:
  - Removed the inline form card from the footer, completely restoring the pristine, uncluttered visual balance of the footer (3 neat navigation columns, independent disclaimer card, and bottom micro-bar).
  - Engineered a sleek, centered **Feedback & Feature Suggestions Modal Dialog** (`#feedbackModal`) with backdrop blur, accessible keyboard controls (Escape to close, outside click dismiss, and focused textarea autofocus).
  - Integrated dual accessible entry points:
    1. **Topbar Trigger Pill Button**: `#openFeedbackModalBtn` positioned cleanly beside the theme toggle in the sticky header.
    2. **Footer Navigation Link**: `#footerFeedbackLink` under the *Governance & Trust* column.
- **Direct In-Browser Email Delivery via FormSubmit AJAX**:
  - Implemented background `fetch()` dispatch directly to `https://formsubmit.co/ajax/admin@ekatraya.com` without launching any desktop mail clients (no Outlook, Windows Mail, or mailto popups).
  - Features an animated in-flight loading spinner (`.btn-spinner`), dynamic button states (`Sending...` → `✓ Sent!`), and clear inline success notifications.
  - Retained the 1-click **Copy to Clipboard** fallback button so user feedback is never lost in offline scenarios.
- **Multi-Layered Anti-Spam & Abuse Defense Engine**:
  - **Invisible Honeypot Trap**: Added a hidden `_honey` trap input field. Automated spam bots crawling the DOM fill all inputs, causing FormSubmit's server and our client-side logic to drop the transmission silently.
  - **90-Second Cooldown & Rate Limiting**: Stored submission timestamp in persistent `localStorage` (`lcd_last_feedback_ts`). Users cannot submit more than once every 90 seconds from the same device, showing an active countdown timer if triggered.
  - **Minimum Content Length Enforcement**: Required at least 15 characters of detailed message content, eliminating empty or single-character spam.
  - **Time-to-Submit Anti-Bot Check**: Blocks submissions executed in under 2.5 seconds from modal opening, defeating instant automated bot scripts.
  - **Link Flooding Prevention**: Rejects messages containing more than 2 web links to protect against affiliate and backlink spam.
- **Content Security Policy (CSP) Direct Endpoint Authorization**:
  - Updated CSP `connect-src` and `form-action` to authorize `https://formsubmit.co` while maintaining zero data egress for sensitive financial workbook data.

### v2.7.2 (Comprehensive Financial, Psychological & Security Audit Hardening)
- **Financial & Psychological Audit: Donut Status Partition Refactoring**:
  - Re-engineered `renderLoanStatusOverview()` to partition all portfolio loans into 4 mutually exclusive, collectively exhaustive buckets:
    1. `Closed / Repaid` (Green `var(--bank-green-badge)`)
    2. `Active On-Time` (Blue `var(--principal-blue-badge)`)
    3. `Overdue (1–89 DPD)` (Orange `var(--overdue-orange-badge)`)
    4. `NPA / Default (90+ DPD)` (Red `var(--npa-red-badge)`)
  - **Zero-Panic False Red Fix**: Previously, newly funded active loans with 0 repayments fell into the remaining slice colored in red, causing 0% NPA portfolios (like Demo 02) to display a 3.85% red wedge! The new partition ensures 0-NPA portfolios display strictly 0.00% red.
- **Financial & Psychological Audit: Loan Inspector P&L Rationalization**:
  - Corrected individual loan Net P&L: Previously, active on-time loans without an explicit P&L column fell back to `totalRec - disbursed`, showing e.g. `-₹750.00` in bright red as a "realized loss".
  - Unrecovered principal on performing loans is active capital, not a loss. Active loans now display `Interest Earned to Date` (`+${fmtMoney(intRec)}` in green), fully paid loans display cumulative gain, and only defaulting (NPA) accounts display net default loss in red.
- **Loan Inspector Realistic Projected End Dates**:
  - Implemented `addMonthsToDate(date, tenure)` helper. When a loan is active and has no closure date, the inspector now computes the contractual maturity date (`repaymentStart || disbursementDate + tenure months`) instead of falling back to the disbursement date (which previously displayed the exact same day for start and end dates).
- **Floating-Point Negative Zero Elimination**:
  - Added `cleanZero` guard to `fmtMoney` and `pct` helpers (`Math.abs(val) < 0.005 ? 0 : val`), eliminating `-₹0.00` and `-0.00%` artifacts caused by floating-point arithmetic.
- **Credit Score Distribution Metric Validation**:
  - Guarded `< 750` bucket with `v > 0 && v < 750` so unrated/missing credit scores (0 or empty) are not mistakenly classified into the sub-750 risk tier.
- **KPI Card Subtitles & UX Copy Polish**:
  - Fixed trailing broken character in Overdue Count card (`sub: 'Loans past due >'` → `sub: d.overdue > 0 ? 'Action required' : 'All accounts on time'`).
  - Polished NPA Count subtitle (`sub: d.npaLoans > 0 ? 'Severe default risk' : 'Zero defaults'`).
  - Removed redundant `(Info)` suffix from `Platform Fee` KPI card.
  - Replaced ambiguous `Total loans` subtitle on Active Loans with dynamic `${pct} of portfolio`.
- **Security Audit: Content Security Policy (CSP) Mailto Hardening**:
  - Updated CSP `form-action 'none';` to `form-action 'self' mailto:;` in `index.html`, eliminating browser console security warnings when interacting with the footer feedback email form.

### v2.7.1 (Interactive Overdue Deep-Dive, Footer Direct Feedback, Multi-Demo Tenure Audit & Badge Alignment)
- **Interactive At-Risk & Overdue Accounts Row Click Drill-Down**:
  - Connected the "At-Risk & Overdue Accounts" table rows directly to the Loan Deep-Dive Inspector.
  - Clicking any overdue loan row updates `state.selectedLoanId`, synchronizes row selection highlights across both tables (`#fullLoanTable` and `#riskTable`), loads loan details into the inspector dropdown, and triggers smooth scrolling with a temporary golden highlight glow.
- **Footer Feedback & Suggestions Card (Direct to `admin@ekatraya.com`)**:
  - Added a dedicated, privacy-focused Feedback & Feature Suggestions form in the footer.
  - Allows users to select a feedback category (Feature Suggestion, Bug / Discrepancy, Formula Audit, General Feedback), provide their name/email, write a message, and dispatch directly to `admin@ekatraya.com` via structured `mailto:`, with 1-click "Copy to Clipboard" fallback.
- **Demo Suite 4-Month Minimum Tenure Enforcement & 100% Reconciliation Verification**:
  - Updated all 3 interactive demo workbooks (`DEMO1_BALANCED`, `DEMO2_HIGH_YIELD`, `DEMO3_STRESSED_RECOVERY`) so every single loan has a minimum contractual tenure of 4 months (no 3M tenures).
  - Fully reconciled NPA row amounts with summary NPA figures, achieving 100.00% zero-difference reconciliation across all 6 audit checks (Disbursed, Total Received, Principal Received, Interest Received, Platform Fee, NPA).
  - Updated demo highlight descriptions in `index.html` and base64 embedded stores in `js/demo-data.js`.
- **Demo 03 Stress-Test Badge & Title Row Alignment**:
  - Enforced `flex-wrap: nowrap;` and `min-width: 0;` on `.demo-file-title-row` with `flex-shrink: 0;` on `.demo-pill-badge` and `flex: 1; min-width: 0;` on `.demo-file-title`.
  - Shortened title to `Demo 03: Delinquency Risk` so the `STRESS-TEST` badge sits uniformly on the top-right in identical alignment with Demo 01 and Demo 02.
- **Air-Gapped Privacy Text Full-Width Display**:
  - Upgraded "Local Air-Gapped Privacy" (`100% In-Browser Memory (Zero Network Egress)`) in the technical specifications modal to `.modal-dossier-item-full` (`grid-column: 1 / -1;`). It now utilizes the full width to display cleanly on one unbroken line when space permits, and wraps naturally on narrow screens.
- **Brand Nomenclature Consistency**:
  - Changed the brand label beside the Ekatraya logo in the footer from "Ekatraya Technologies" to "Ekatraya".

### v2.7.0 (Synchronized Table Alignments, Touch Tooltip Suppression, Triple Demo Suite & Platform Independence)
- **Synchronized Table Header & Data Text Alignment**:
  - Implemented explicit column text alignment matching (`align: 'left' | 'right' | 'center'`) across all table definitions.
  - Added `.cell-align-right`, `.cell-align-center`, and `.cell-align-left` CSS utility classes applied in strict lockstep to both `<th>` table headers and `<td>` data cells in `#fullLoanTable` (All Loan Records) and `#riskTable` (Overdue Accounts).
  - All financial currency figures, percentages, tenures, and DPD numbers are now cleanly right-aligned in both header and content rows, eliminating header-data visual disconnects.
- **Smart Touchscreen & Non-Mouse Device Tooltip Suppression**:
  - Engineered media query detection (`(hover: hover) and (pointer: fine)`) inside the dynamic cursor-following tooltip engine.
  - If a device lacks a fine pointer/mouse input (smartphones, tablets, touchscreens), the cursor tooltip engine completely skips attaching listeners and removes any pending tooltip elements.
  - Added CSS `@media (hover: none), (pointer: coarse) { .dynamic-cursor-tooltip { display: none !important; } }` and passive `touchstart` listeners to prevent tooltips from ever getting stuck on touch devices.
- **Borrower Privacy in Loan Deep-Dive Inspector Dropdown**:
  - Sanitized the `<select id="loanSelectDropdown">` options in the loan drill-down card to display only `Loan ID — Loan Amount [Status]` (e.g. `LOA-PRM001A — ₹5,000.00 [Fully Paid]`), completely removing individual borrower names from the dropdown options.
- **Prominent Multi-Layered Legal Disclaimers & Trademark Protections**:
  - Topbar Header: Embedded an institutional `<span class="brand-badge-unofficial">Independent Tool</span>` indicator alongside the brand title.
  - Upload Hero: Added an informational disclaimer notice banner explaining that the site is an independent, non-commercial analytical utility designed to help P2P lenders visually inspect, audit, and understand their manual lending metrics from their downloaded spreadsheets, with zero affiliation to LenDenClub / Innofin Solutions Pvt. Ltd.
  - Footer & Modal: Created a dedicated full-width `.footer-legal-card` and modal section detailing trademark fair use, lack of corporate endorsement/sponsorship, and the 100% air-gapped browser sandbox privacy guarantee.
- **Triple Interactive Demo Portfolio Suite (Demo 01, Demo 02, Demo 03)**:
  - Replaced the single demo card with a responsive 3-column side-by-side grid (`.demo-cards-grid`):
    - **Demo 01 (Balanced Core)**: 33 sample loans • ₹80.5K portfolio • Prime-to-mid yield distribution (24%–42%), multi-tenure (3M–18M), 14 closed, 12 active on-time, 5 overdue & 2 NPA accounts.
    - **Demo 02 (High-Yield Growth)**: 26 sample loans • ₹67.0K portfolio • Aggressive annualized yields (38%–46%), short 3M–6M tenures, 0% NPA & 100% on-time rapid capital recycling.
    - **Demo 03 (Seasoned Delinquency Workout)**: 30 sample loans • ₹97.0K portfolio • Delinquency stress-test featuring 8 overdue accounts across 15–88 DPD aging buckets, 4 NPAs & workout recovery tracking.
  - Each demo card features its own badge, accurate loan counts, portfolio totals, unique highlights, "Load Demo" button, and download link, with full drag-and-drop support into upload zones.
  - Offline compatibility: Embedded all 3 workbooks as base64 in `js/demo-data.js` for instant, CORS-proof offline evaluation.

### v2.6.2 (Buttery Smooth Loading Animation & Search UX)
- **Ultra-Smooth Progress Bar & Percentage Counter Animation**:
  - Upgraded CSS transition on `.processing-bar-fill` from `0.4s` to `1s` with a refined `cubic-bezier(0.25, 0.46, 0.45, 0.94)` ease-out curve for visually fluid, non-jerky bar width progression across all 4 processing steps (0% → 25% → 55% → 85% → 100%).
  - Implemented `requestAnimationFrame`-driven percentage counter interpolation that smoothly counts up between discrete step targets (e.g., 0 → 25 → 55 → 85 → 100) using a cubic ease-out function (`1 - (1 - t)³`), synchronized with the CSS bar transition at 900ms duration.
  - Both the visual bar fill and the numeric percentage text now animate in perfect lockstep — no more abrupt jumps between steps.
  - Added graceful Node.js fallback (`typeof requestAnimationFrame` guard) ensuring all automated test suites continue to pass in non-browser environments.
- **Search Clear (✕) Button in All Loan Records**:
  - Added an inline clear/cross button inside the loan search bar that appears only when the search field has text.
  - Click to instantly clear the search query, re-apply filters, and return focus to the input for seamless continued use.
  - Styled with smooth hover effects in both light and dark themes — circular hover highlight with proper contrast.

### v2.6.1 (Typography Overhaul, Alignment Perfection & Dark Theme Preservation)
- **Monospace Font Elimination & High-Precision Financial Typography**:
  - Completely purged terminal-style monospace fonts (`Roboto Mono` and `Red Hat Mono`) from the entire workstation.
  - Standardized on institutional, executive-grade **Inter** and **Plus Jakarta Sans** with tabular numbers (`font-variant-numeric: tabular-nums; font-feature-settings: 'tnum' 1;`) across all loan references, order IDs, disbursement dates, credit scores, balances, tables, modals, and inspector cards.
  - Guaranteed clean, rounded, open `0` digits without center dots or code-slashes across all screens.
- **Loan Progress Meter Grid Alignment & Precision Lengths**:
  - Eliminated uneven progress bar track lengths across borrower rows. Enforced a fixed 165px 3rd column in the grid layout (`grid-template-columns: 130px 1fr 165px;`) so every single progress track begins and ends at identical pixel coordinates.
  - Standardized `.meter-pct-badge` to a uniform 58px centered pill badge across all states (`100.0%`, `25.0%`, `0.0%`) and right-aligned `.meter-amount` (`flex: 1; text-align: right;`) for accounting-grade vertical alignment.
  - Added responsive grid rules for tablet (`140px` column) and mobile (`130px` column).
- **Full Source File Name Display in File Details Modal**:
  - Removed restrictive `.filename-truncated` class (`max-width: 180px; text-overflow: ellipsis;`) from the file specifications and privacy audit modal.
  - Configured full-width row layout (`grid-column: 1 / -1;`) with `word-break: break-all;` and `user-select: all;`. Entire 50+ character file names (e.g. `MANUAL_LENDING_REPORT_M8GFXIXM7Z_17894266799506.xlsx`) are now 100% visible and selectable without truncation.
  - Enhanced dashboard banner file pill responsiveness with `max-width: clamp(200px, 30vw, 360px)`.
- **Permanent Excel SVG Brand Color Integrity in Dark Theme**:
  - Removed `.header-upload-icon img` from dark-theme inversion rules and added universal `filter: none !important; opacity: 1 !important;` overrides alongside `class="no-invert"` on all Excel icons.
  - Microsoft Excel brand green (`#217346`) and white (`#FFFFFF`) are strictly preserved across both light and dark themes in all dropzones, hero cards, and header actions.
- **Human-Centric Information Architecture & Category Repositioning**:
  - Consolidated disconnected Repayment Health metrics directly into Category 2 (**Capital Recovery & Repayment Health**) alongside the full-width horizontal anchor card, performance triad, and borrower repayment tracker.
  - Positioned the Loan Deep-Dive Inspector directly underneath the All Loan Records Table for immediate, fluid row drill-downs.
- **Loading Screen 0% Initialization & Logo Stroke Removal**:
  - Enforced strict 0% starting point for report parsing with smooth 4-step progress animation to 100% over ~4 seconds.
  - Removed dark navy/black background container from loading screen logo, eliminating the perimeter stroke on the white loading card.
- **Footer Privacy Divider Relocation**:
  - Removed top border from footer and placed a dedicated `.footer-divider` directly below the "100% Client-Side Air-Gapped Financial Privacy" badge to cleanly separate the guarantee from brand metadata.

### v2.6.0 (Modularization, Mobile & Universal Architecture)
- **Modular Component CSS Architecture**: Divided the 3,042-line monolithic stylesheet into 8 clean, focused stylesheets (`variables.css`, `layout.css`, `upload.css`, `dashboard.css`, `charts.css`, `tables.css`, `components.css`, `theme.css`) plus `responsive.css` for effortless editing and analysis.
- **Vertical Centered Demo Card Placement**: Refactored the upload hero container to a dedicated column flex layout (`flex-direction: column; align-items: center;`), guaranteeing that the sample demo card is positioned cleanly directly *underneath* the drag-and-drop box across all viewports (desktop, laptop, tablet, and mobile) rather than side-by-side.
- **Ultra-Compact Demo Card Design**: Redesigned the demo file card into an elegant, space-efficient component with concise loan counts, portfolio metrics, `.xlsx` badge, and compact action buttons.
- **Deep Mobile Responsiveness (<380px Breakpoint)**: Added dedicated ultra-compact mobile styling, responsive brand header typography, adaptive meter charts, and native iOS/Android inertia touch scrolling (`-webkit-overflow-scrolling: touch;`) on all tables and lists.
- **Prototype Pollution Hardening**: Hardened workbook metadata parsing using `Object.create(null)` and strict key whitelisting against object prototype pollution vulnerabilities.
- **Universal Static Hosting (Vendor-Agnostic)**: Eliminated all cloud-vendor-specific config files (`wrangler.json`, `worker.js`, etc.), enabling seamless automatic zero-config deployments on Cloudflare Pages, Netlify, Vercel, or any static hosting provider.

### v2.5.1 (Security Hardening)
- **CWE-1236 CSV Formula Injection Defense**: Implemented `sanitizeCsvCell()` across all CSV exports, prepending single quotes to formula trigger characters (`=`, `+`, `-`, `@`, `\t`, `\r`) to neutralize spreadsheet command injection.
- **Binary Magic Byte Verification**: Added binary signature checking (`PK\x03\x04` and `\xD0\xCF\x11\xE0`) to verify authentic Excel spreadsheet archives before invoking parsing engines.
- **25 MB File Size Limit**: Enforced strict 25 MB file size limit and non-empty checks to eliminate browser tab memory exhaustion and DoS risks.
- **Hardened SheetJS Parser Sandbox**: Configured `XLSX.read()` with `{ cellFormula: false, cellHTML: false, dense: true }` to disable formula evaluation traps and embedded HTML generation.
- **Subresource Integrity (SRI)**: Pinned SheetJS v0.20.3 CDN script with SHA-384 SRI hash and `crossorigin="anonymous"`.
- **Content Security Policy & Edge Headers**: Added CSP meta tags in `index.html` and configured production `_headers` file for Cloudflare Pages (`lcd.ekatraya.com`) with HSTS, X-Frame-Options, and nosniff.
- **Storage & Error Sanitization**: Added defensive type and schema validation for `localStorage` preferences and sanitized workbook error handling.

### v2.5.0
- **Interactive Sample Demo Feature**: Introduced a realistic, pre-generated Manual Lending demo workbook (`MANUAL_LENDING_REPORT_DEMO_17895000000000.xlsx`) placed directly below the upload dropzone.
- **Dual Load Mechanism**: Users can either **click** the Demo File card to immediately load full dashboard analytics, or **drag and drop** the demo card directly into the upload dropzone box.
- **Zero-Network Offline Support**: Built with embedded base64 fallback data so the demo loads instantly even in offline or local `file:///` browser sessions.
- **Dedicated Scope & Corporate Identity**: Explicitly clarified platform scope as dedicated to LenDenClub App's Manual Lending Document Analytics, developed and maintained by **Ekatraya Technologies** (`admin@ekatraya.com`).

### v2.4.2
- **Private Repository & Custom Host Migration**: Transferred codebase to private repository `https://github.com/Floo-Zen/LCD` and updated live edge endpoint to `https://lcd.ekatraya.com`.
- **Commercial Roadmap Preparation**: Updated documentation and architecture specs for future public custom domain rollout and ad network monetization.

### v2.4.1
- **Official Microsoft Excel Vector Icon (`excel.svg`)**: Upgraded `excel.svg` to the official high-resolution vector emblem featuring pixel-accurate isometric perspective, spreadsheet table grid, and exact brand geometry (`#217346`).
- **Branded Header Upload Dropzone**: Integrated the new vector Excel logo directly into the compact header upload dropzone and primary upload hero card for unmistakable file format recognition.

### v2.4.0
- **Repositioned Header Upload Dropzone**: Moved the compact Upload Excel action into the topbar right section, immediately adjacent to the Export button, styled with an unmistakable dashed/dotted dropzone border.
- **Context-Aware Header Upload Visibility**: Small header upload dropzone is automatically hidden when viewing the full-screen initial upload hero screen, and becomes active once a report is loaded.
- **Streamlined Table Actions**: Removed redundant Export PDF button from All Loan Records table, standardizing institutional report printing via the main Export menu.
- **Privacy-First Column Defaults**: Borrower Name column is now hidden by default (`borrowerName: false`) in the main loan table.
- **Settings Column Descriptions**: Added descriptive italic explanations under each column toggle in the Settings drawer explaining the exact financial meaning of every data point.
- **Persistent Column Preferences**: Automatically persists user-configured visible column toggles to browser `localStorage` across page reloads and sessions.

### v2.3.0
- **Complete SVG Icons Vector Overhaul**: Re-crafted all 33+ dashboard SVG icons using clean, mathematically balanced, pixel-perfect Lucide vector geometry with standardized 24x24 viewBoxes.
- **Dynamic Theme-Aware SVG Icon Colors**: Integrated CSS filter matrix and SVG color tokens so every icon renders with high-contrast, beautiful styling across both Light and Dark themes (including pure-white priority badges and luminous colored category headers).
- **Sun / Moon Theme Toggle**: Added custom `moon.svg` vector glyph so the topbar toggle intuitively transitions between Moon (Switch to Dark Theme) and Sun (Switch to Light Theme).
- **Mobile Long Filename Wrapping & Viewport Protection**: Fixed horizontal overflow on mobile screens (< 480px / 768px) caused by long 50+ character report filenames (`MANUAL_LENDING_REPORT_*.xlsx`) via robust `word-break: break-all` and `overflow-wrap: anywhere` container wrapping.
- **Page-Wide Dark Theme Polish**: Comprehensive dark palette re-engineering across cards, hover states, tables, dropdowns, translucent status badges, chart containers, drawers, and modal overlays.

### v2.2.1
- **High-Fidelity Print & PDF Engine**: Enabled `-webkit-print-color-adjust: exact` and `print-color-adjust: exact` across all elements to ensure donut charts, bar charts, rate meters, and colored status accents render with full graphical fidelity in print preview and PDF exports.
- **Paper Theme Calibration**: Added print-specific high-contrast color mappings so printed reports render with crisp backgrounds and clean card borders regardless of active display theme.

### v2.2.0
- **Header Drag & Drop Upload**: Added direct drag-and-drop file upload zone in the sticky header, enabling rapid report loading without resetting or navigating away.
- **Full-Width Modern Layout**: Completely removed the left sidebar and off-canvas mobile drawer in favor of an expansive, edge-to-edge financial dashboard.
- **Updated Interest Rate Distribution**: Calibrated interest yield tiers to match LenDenClub manual lending brackets (`<35%`, `35–37.99%`, `38–40.99%`, `41%+`).
- **Streamlined Export Flow**: Consolidated report actions by removing the redundant standalone print button and positioning **Printable Report (PDF)** at the very top of the Export dropdown.

### v2.1.1
- **Upload Bugfix**: Resolved `renderRecentLoans is not defined` runtime exception when parsing manual lending workbooks.
- **Multi-Workbook Verification**: Tested and verified against real multi-sheet LenDenClub manual lending statements (`MANUAL_LENDING_REPORT_*.xlsx`).

### v2.1.0
- **Unified Main Dashboard**: Consolidated all A–Z sections into a single continuous dashboard with smooth-scroll section jumping.
- **Date Format Standardization**: Enforced strict `DD/MMM/YYYY` (e.g. `14/Sep/2026`) formatting across all chips, cards, tables, and reports.
- **10 / 20 / 50 Rows Pagination**: Added row controls for All Loans Table, Overdue Accounts Table, and Loan Progress List.
- **Full 100+ Record Printout**: Print engine automatically expands 100% of rows without scroll truncation or pagination cuts.
- **Multi-Dataset Header Export**: Added dropdown for All Loans CSV, Overdue CSV, Summary & Metrics CSV, and Printable PDF.
- **Icon Settings Button**: Modernized settings button with clean SVG icon and column configuration drawer.
- **Upload Screen Header Visibility**: Auto-hides Print, Reset, and Export until valid data is loaded.

### v2.0.0
- Complete production overhaul with zero-demo initial state.
- Strict WCAG AAA financial color engineering.
- Hero 5 Priority Metrics & automated reconciliation warning system.

---

## 👤 Author & Maintainer

**Floo-Zen** (Bishal Das)  
- GitHub Organization / Account: [@Floo-Zen](https://github.com/Floo-Zen)  
- Repository: [https://github.com/Floo-Zen/LCD](https://github.com/Floo-Zen/LCD) *(Private)*  
- Live Endpoint: [https://lcd.ekatraya.com](https://lcd.ekatraya.com)

---

## ⚖️ Disclaimer

This application is an independent personal financial analytics tool. It is **not affiliated with, endorsed by, sponsored by, or officially associated with LenDenClub or Innofin Solutions Private Limited**. This software is provided for analytical purposes only and does not constitute financial, investment, legal, or tax advice.

---

## 📄 License

This project is licensed under the terms of the [MIT License](LICENSE).
