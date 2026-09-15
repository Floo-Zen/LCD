<div align="center">

  <img src="assets/icons/logo-mark.svg" alt="LenDenClub Analyzer Logo" width="88" height="88">

  # LenDenClub Lending Dashboard (LCD)

  <p align="center">
    <strong>An executive-grade, client-side financial analytics platform engineered for LenDenClub P2P manual lending investors.</strong>
  </p>

  <p align="center">
    Transform raw Manual Lending Excel workbooks into an interactive, institutional-quality portfolio workstation — 100% private and computed entirely within your browser.
  </p>

  <p align="center">
    <a href="https://github.com/Bishal-279/LCD/stargazers"><img src="https://img.shields.io/github/stars/Bishal-279/LCD?style=for-the-badge&color=2563EB&logo=star&logoColor=white" alt="Stars"></a>
    <a href="https://github.com/Bishal-279/LCD/network/members"><img src="https://img.shields.io/github/forks/Bishal-279/LCD?style=for-the-badge&color=3B82F6&logo=git&logoColor=white" alt="Forks"></a>
    <img src="https://img.shields.io/badge/Version-2.0.0-2563EB?style=for-the-badge&logo=semver&logoColor=white" alt="Version 2.0.0">
    <a href="https://github.com/Bishal-279/LCD/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-10B981.svg?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License"></a>
    <img src="https://img.shields.io/badge/Privacy-100%25%20Local-10B981?style=for-the-badge&logo=shield&logoColor=white" alt="Privacy">
    <img src="https://img.shields.io/badge/Architecture-Zero%20Backend-0B1526?style=for-the-badge&logo=html5&logoColor=white" alt="Zero Backend">
    <img src="https://img.shields.io/badge/Theme-Light%20%26%20Dark-8B5CF6?style=for-the-badge&logo=sublimetext&logoColor=white" alt="Theme">
  </p>

  <p align="center">
    <a href="#-preview">Preview</a> •
    <a href="#-key-features">Key Features</a> •
    <a href="#-financial-calculation-engine">Financial Engine</a> •
    <a href="#-view-architecture">View Architecture</a> •
    <a href="#-data-pipeline--workflow">Data Pipeline</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-security--privacy-guarantee">Security</a> •
    <a href="#-author">Author</a>
  </p>

  <br>

  <div id="-preview">
    <a href="https://github.com/Bishal-279/LCD">
      <img src="assets/preview.jpg" alt="LenDenClub Lending Dashboard Interface Preview" width="94%" style="border-radius: 14px; box-shadow: 0 20px 50px rgba(11, 21, 38, 0.25); border: 1px solid rgba(226, 232, 240, 0.8);">
    </a>
    <p><em>Executive Overview: 5 Priority KPIs, Donut Capital Recovery, Comparative Income Bars &amp; Interactive Table.</em></p>
  </div>

</div>

---

## ⚡ Highlights at a Glance

| Feature | Description | Benefit |
|:---|:---|:---|
| 🛡️ **Air-Gapped Privacy** | All Excel parsing and formula executions occur purely inside your browser memory. | Zero risk of financial data leaking to external servers. |
| 💎 **Financial Color Hierarchy** | Strict WCAG AAA color engineering across Emerald, Royal Blue, Violet, Amber, and Crimson. | Instant cognitive clarity on cash inflows, yield, and risk. |
| 🗂️ **8 Modular Workspaces** | Dedicated single-page view router (Dashboard, Portfolio, Analytics, Risk, Data Table, etc.). | No endless scrolling; clean and purpose-driven views. |
| ⚡ **Zero-Latency In-Browser Engine** | Powered by SheetJS and vanilla ES6+ with zero framework overhead. | Instant parsing of workbooks with thousands of rows in milliseconds. |
| 🔄 **Instant Reset Controls** | Click top-left logo to reload/reset, or use the header "Reset Data" button. | Quick, clean slate for testing new reports or clearing data. |
| 📱 **Adaptive Multi-Device UI** | Fluid breakpoint scaling across 4K, laptop, tablet, and mobile with off-canvas sidebar. | Seamless experience on iPhone, iPad, and desktop alike. |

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
- **Borrower Score Bands**: Distribution curves across LenDenClub credit rating tiers (`<750`, `750–774`, `775–799`, `800+`).

### 4. Interactive Loan Records Table
- **Instant Search**: Filter by Loan ID, Order ID, or Borrower Name.
- **Multi-Filter Controls**: Filter by Status (`Active`/`Closed`), Repayment (`Has Repayment`/`No Repayment`), and DPD (`On Time`/`Overdue`).
- **Sortable Columns**: Click any column header to toggle ascending or descending sorting.
- **CSV Export**: Download filtered or complete portfolio records as structured `.csv` files.
- **Column Customization**: Enable or disable specific columns via the Settings drawer, saved to `localStorage`.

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

## 🗂️ View Architecture

The platform is structured into **8 modular Single-Page Application (SPA) workspaces**:

```
LCD Platform
├── 1. Upload Report       [#upload]      -> Dedicated drag & drop workbook intake screen
├── 2. Lending Dashboard   [#dashboard]   -> Executive overview, 5 priority KPIs, charts & recent loans
├── 3. Loan Portfolio      [#portfolio]   -> Capital recovery split, balances & loan progress meters
├── 4. Portfolio Analytics [#analytics]   -> Income comparison, interest tiers, score distribution & insights
├── 5. Repayment Health    [#repayments]  -> Borrower participation, repayment status & completion
├── 6. Borrower & Risk     [#risk]        -> DPD aging analysis, default exposure & at-risk accounts table
├── 7. All Loans Table     [#table]       -> Full-screen searchable, sortable & exportable record table
└── 8. Workbook Summary    [#report]      -> Official summary values, lender identity & workbook glossary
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
Because LCD is built without build tools, package managers, or compilers, you can simply clone and open:

```bash
# 1. Clone repository
git clone https://github.com/Bishal-279/LCD.git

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
│   ├── styles.css        # Design tokens, financial color engineering & view styles
│   └── responsive.css    # Fluid breakpoints, touch targets & off-canvas drawer
│
├── js/
│   └── app.js            # SheetJS parser, financial calculations, SPA router & rendering
│
└── assets/
    ├── preview.jpg       # Dashboard preview screenshot
    └── icons/            # 33+ optimized scalable vector graphics (SVG)
```

---

## 🛡️ Security & Privacy Guarantee

- 🔒 **Zero Server Communication**: The application makes **zero network requests** containing your financial data.
- 💻 **Client-Side Execution**: All processing is handled entirely inside the browser's V8 / JavaScriptCore engine.
- 📦 **Air-Gap Capable**: Once opened or cached, you can disconnect your internet completely and process confidential spreadsheets safely offline.

---

## 🌐 Deployment

Deploy instantly with zero build configuration to any static web hosting service:

### GitHub Pages (Recommended)
1. Go to repository **Settings** > **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/(root)`.
4. Click **Save** — live URL generated automatically.

### Also compatible with:
- **Cloudflare Pages**: Connect repo, set output directory to `/`.
- **Vercel**: Import repository as a static site.
- **Netlify**: Drag-and-drop the directory or link the Git repo.

---

## 👤 Author

**Bishal Das**  
- GitHub: [@Bishal-279](https://github.com/Bishal-279)  
- Repository: [https://github.com/Bishal-279/LCD](https://github.com/Bishal-279/LCD)

---

## ⚖️ Disclaimer

This application is an independent personal financial analytics tool. It is **not affiliated with, endorsed by, sponsored by, or officially associated with LenDenClub or Innofin Solutions Private Limited**. This software is provided for analytical purposes only and does not constitute financial, investment, legal, or tax advice.

---

## 📄 License

This project is licensed under the terms of the [MIT License](LICENSE).
