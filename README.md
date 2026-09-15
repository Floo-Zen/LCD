# LCD — LenDenClub Lending Dashboard

<p align="center">
  <strong>A modern, premium, privacy-focused lending analytics dashboard for LenDenClub Manual Lending reports.</strong>
</p>

<p align="center">
  Upload a supported Excel report and turn raw lending data into a clean, interactive portfolio dashboard — directly inside your browser.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-Frontend-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Modern_Design-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Excel-SheetJS-217346?logo=microsoftexcel&logoColor=white" alt="SheetJS">
  <img src="https://img.shields.io/badge/Theme-Light%20%2F%20Dark-8B5CF6" alt="Light/Dark Mode">
  <img src="https://img.shields.io/badge/Privacy-100%25%20Client--Side-10B981" alt="100% Client-Side">
</p>

---

## Overview

**LCD** is an executive-grade financial dashboard built to analyze **LenDenClub Manual Lending Excel reports**.

Instead of manually inspecting rows inside an Excel workbook, LCD parses the report and converts it into a structured, responsive dashboard containing portfolio metrics, repayment analytics, loan-level information, overdue tracking, NPA indicators, interactive charts, and derived smart insights.

> **Privacy-first:** lending data is processed 100% locally in your browser. Your financial information is never uploaded to any remote server or backend.

---

## Key Features

### 1. Executive Priority Metrics
Strong visual emphasis with custom badges, color coding, and informative tooltips for the core portfolio indicators:
- **Bank Credited** (`Principal Received + Interest Received` credited to your account)
- **Principal Received** (Capital returned)
- **Interest Received** (Earnings credited)
- **Overdue Count** (Loans past due)
- **NPA Count** (Non-performing assets)

### 2. Secondary KPI Metrics
- **Total Invested Capital**
- **Principal Outstanding**
- **Platform Fee** (Handled & informational)
- **Loans Repaid** (Count and percentage)
- **Active Loans**
- **Closed Loans**
- Supplementary metrics: Report P&L, Illustrative Repayments, Weighted Average Rate

### 3. Visual Charts & Analytics
- **Principal Overview**: Donut chart displaying repaid capital share versus outstanding balance.
- **Income Overview**: Comparative bar chart of Principal Received vs. Interest Received with clean gridlines.
- **Loan Status**: Donut breakdown of Repaid, Overdue, and NPA distribution.
- **DPD & Risk Analysis**: Categorized days-past-due meters and risk snapshot cards.
- **Rate & Score Distribution**: Tiered pricing and LenDenClub borrower credit score distributions.
- **Repayment Progress**: Loan-by-loan visual progress bars.

### 4. Interactive Data Table
- Search by Loan ID, Order ID, or Borrower Name
- Filter by Loan Status (Active / Closed), Repayment Status (Paid / Pending), or DPD (On Time / Overdue)
- Sortable column headers (ascending / descending)
- CSV export for filtered records
- Configurable column visibility

### 5. UI/UX & Experience Enhancements
- **Dark Obsidian Sidebar**: Fixed desktop navigation with smooth anchor scrolling and docked Excel upload card.
- **Mobile Responsive**: Smooth off-canvas drawer navigation for tablets and smartphones.
- **Light / Dark Theme**: Built-in theme switcher with instant persistence via `localStorage`.
- **Demo Mode**: Built-in 36-loan realistic sample portfolio for immediate testing and verification.
- **Customization Settings Drawer**: Toggle visible sections and table columns to personalize your view.

---

## Financial Calculation Logic

A central principle of this dashboard is:

```text
Bank Credited = Principal Received + Interest Received
```

Example:

```text
Principal Received : ₹11,848.33
Interest Received  : ₹1,073.20
--------------------------------
Bank Credited      : ₹12,921.53
```

### Platform Fee Handling

The **Platform Fee** reported by LenDenClub is displayed separately for reference. It is **not deducted again** from Principal Received or Interest Received because those received figures represent the net credited amounts.

---

## Supported Excel Reports

LCD is designed for **LenDenClub Manual Lending Reports**.

The parser automatically detects workbooks containing:

```text
Manual Lending Summary
```

and a loan table with standard fields:
- Loan ID
- Disbursed Amount
- Total Amount Received
- Principal Received
- Interest Received
- Loan Status
- DPD
- Interest Rate
- Tenure
- LenDenClub Score

---

## Project Structure

```text
LCD/
│
├── index.html          # Main HTML structure, layout & semantic templates
├── README.md           # Documentation
├── LICENSE             # Open-source license
├── .gitignore
│
├── css/
│   ├── styles.css      # Design system, color themes, charts & component styling
│   └── responsive.css  # Mobile off-canvas drawer and breakpoint adjustments
│
├── js/
│   └── app.js          # Client-side parser, reactive state, demo mode & charts
│
└── assets/
    └── icons/          # Optimized SVG icons for navigation, metrics, and actions
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Bishal-279/LCD.git
cd LCD
```

### 2. Run locally

You can directly open `index.html` in any modern browser.

Or start a local static server:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then visit:
```text
http://localhost:8080
```

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic, accessible application structure |
| **CSS3** | Modern design system, grid, flexbox, custom properties, and dark mode |
| **JavaScript (ES6+)** | SheetJS parsing, reactive filters, financial calculations & DOM rendering |
| **SheetJS** | In-browser Excel workbook processing |
| **SVGs** | Crisp, scalable iconography |
| **LocalStorage** | Persistence for theme, visible sections, and column preferences |

---

## Browser Compatibility

- Google Chrome / Chromium
- Microsoft Edge
- Mozilla Firefox
- Apple Safari

---

## Deployment

LCD is a zero-build, purely static web app. It can be hosted on:
- **GitHub Pages**
- **Cloudflare Pages**
- **Vercel**
- **Netlify**

### Deploy to GitHub Pages:
1. Go to repository **Settings** &gt; **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Set branch to `main` and folder to `/(root)`.
4. Click **Save**.

---

## Author

**Bishal Das**  
GitHub: [@Bishal-279](https://github.com/Bishal-279)

---

## License

This project is licensed under the terms specified in the [`LICENSE`](LICENSE) file.
