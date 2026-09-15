# LCD — LenDenClub Lending Dashboard

<p align="center">
  <strong>A privacy-focused lending analytics dashboard for LenDenClub Manual Lending reports.</strong>
</p>

<p align="center">
  Upload a supported Excel report and turn raw lending data into a clean, interactive portfolio dashboard — directly inside your browser.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-Frontend-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Excel-SheetJS-217346?logo=microsoftexcel&logoColor=white" alt="SheetJS">
  <img src="https://img.shields.io/badge/Backend-None-111827" alt="No Backend">
</p>

---

## Overview

**LCD** is a client-side financial dashboard built to analyze **LenDenClub Manual Lending Excel reports**.

Instead of manually inspecting rows inside an Excel workbook, LCD parses the report and converts it into a structured dashboard containing portfolio metrics, repayment analytics, loan-level information, overdue tracking, NPA indicators, charts, filters, and derived insights.

The dashboard remains empty until a compatible LenDenClub report is uploaded.

> **Privacy-first:** lending data is processed locally in the browser. This project does not intentionally upload report data to an application backend.

---

## Key Features

### Portfolio Dashboard

View important lending metrics at a glance:

- **Bank Credited**
- **Principal Received**
- **Interest Received**
- **Total Disbursed**
- **Principal Outstanding**
- **Platform Fee**
- **Overdue Count**
- **NPA Count**
- Active and closed loans
- Paid and pending loans
- Recovery and outstanding percentages

### Repayment Analytics

Interactive visualizations help understand:

- Principal recovered vs outstanding
- Principal vs interest received
- Paid vs pending loans
- Loan status distribution
- DPD / overdue distribution
- Interest-rate distribution
- LenDenClub score distribution
- Loan-wise repayment progress
- Available repayment trends

### Loan-Level Analysis

Every supported loan record can be inspected using a detailed table with:

- Search
- Filters
- Sorting
- Configurable columns
- Loan status
- DPD
- Principal received
- Interest received
- Platform fee
- Interest rate
- Tenure
- LenDenClub score
- Closure / NPA information

### Customizable Dashboard

Dashboard sections and table columns can be individually enabled or disabled.

Preferences are stored using browser `localStorage`, allowing the dashboard layout to remain consistent between sessions.

### Data Validation

LCD compares the official **Manual Lending Summary** against calculations derived from individual loan rows.

If the values do not reconcile, the dashboard displays a warning instead of silently presenting inconsistent data.

---

## Financial Calculation Logic

One important rule used by this dashboard is:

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

### Platform Fee

The **Platform Fee** reported by LenDenClub is displayed separately for informational purposes.

It is **not deducted again** from Principal Received or Interest Received because those received values are treated as the amounts already credited after the platform's applicable processing.

---

## Supported Excel Reports

LCD is designed primarily for **LenDenClub Manual Lending Reports**.

The parser identifies workbooks containing:

```text
Manual Lending Summary
```

and a loan-level table containing fields such as:

```text
Loan ID
Disbursed Amount
Total Amount Received
Principal Received
Interest Received
Loan Status
DPD
Interest Rate
Tenure
LenDenClub Score
```

The parser tolerates supported column-order changes and several common header variations.

> A completely different LenDenClub export format may require parser updates.

---

## Project Structure

```text
LCD/
│
├── index.html
├── README.md
├── LICENSE
├── .gitignore
│
├── css/
│   ├── styles.css
│   └── responsive.css
│
├── js/
│   └── app.js
│
└── assets/
    └── icons/
        └── *.svg
```

The project intentionally keeps the architecture lightweight and does not require a framework, backend, database, or build pipeline.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Bishal-279/LCD.git
```

> This repository may require GitHub authentication if it is private.

### 2. Open the project

```bash
cd LCD
```

### 3. Run locally

The simplest method is to open:

```text
index.html
```

directly in a modern browser.

For development, using a local static server is recommended.

With Python:

```bash
python -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

VS Code **Live Server** can also be used.

---

## How to Use

1. Open the dashboard.
2. Select **Choose Excel File**.
3. Upload a compatible LenDenClub Manual Lending `.xlsx`, `.xls`, or `.xlsm` report.
4. The report is validated and parsed.
5. Portfolio metrics and analytics are generated automatically.
6. Use dashboard settings, filters, and table controls to customize the analysis.
7. Upload a newer report whenever you want to refresh the dashboard with updated lending data.

---

## Excel Processing

LCD uses **SheetJS** to parse Excel workbooks.

SheetJS is currently loaded through a CDN from `index.html`.

Because of this, an internet connection may be required when loading the application unless the SheetJS library is bundled locally in a future version.

The uploaded workbook itself is processed using browser-side JavaScript.

---

## Data Flow

```text
LenDenClub Excel Report
        │
        ▼
Browser File Upload
        │
        ▼
SheetJS Workbook Parser
        │
        ▼
Report Validation
        │
        ├── Manual Lending Summary
        │
        └── Individual Loan Records
        │
        ▼
Normalization & Calculations
        │
        ▼
Dashboard / Charts / Tables / Insights
```

No application backend is required.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Dashboard design and responsive layout |
| JavaScript | Parsing, calculations and interactions |
| SheetJS | Excel workbook processing |
| SVG | Lightweight interface icons |
| LocalStorage | Dashboard preferences |

---

## Privacy

The project is designed around local browser processing.

Uploaded lending reports are not intentionally transmitted to an application backend.

However, the application currently loads third-party frontend dependencies from a CDN. If this project is used in an environment with stricter privacy, security, or regulatory requirements, dependencies should be self-hosted and the deployment environment should be reviewed accordingly.

---

## Browser Compatibility

Recommended modern browsers:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

JavaScript and File API support must be enabled.

---

## Deployment

LCD is a static frontend project and therefore does not require server-side infrastructure.

It can be deployed using:

- GitHub Pages
- Cloudflare Pages
- Netlify
- Vercel
- Any static web server

No build command is currently required.

### GitHub Pages

```text
Repository
→ Settings
→ Pages
→ Deploy from a branch
→ main
→ / (root)
```

---

## Roadmap

Possible future improvements:

- Local SheetJS bundling for fully self-contained deployment
- Multi-report historical comparison
- Monthly repayment history
- Portfolio performance timeline
- Improved export options
- Additional risk analytics
- Advanced report-format compatibility
- Optional dark mode
- Progressive Web App support

---

## Disclaimer

This project is an independent personal analytics tool.

It is **not affiliated with, endorsed by, sponsored by, or officially connected with LenDenClub or Innofin Solutions Private Limited**.

All financial values displayed by the dashboard depend on the information contained in the uploaded report and the interpretation implemented by the application.

This software should not be treated as financial, investment, tax, or legal advice.

---

## Author

**Bishal Das**

GitHub: [@Bishal-279](https://github.com/Bishal-279)

---

## License

This project is distributed under the terms specified in the [`LICENSE`](LICENSE) file.
