# LenDenClub Lending Dashboard

A private, client-side dashboard for **LenDenClub Manual Lending Excel reports**. Upload a compatible `.xlsx`, `.xls`, or `.xlsm` report and the dashboard builds portfolio summaries, repayment analytics, risk views, filters, and loan-level detail in the browser.

## Key behavior

- Nothing is shown until a compatible Excel report is selected.
- **Bank Credited = Principal Received + Interest Received.**
- Platform Fee is displayed for reference and is **not deducted again** from Principal Received or Interest Received.
- Official summary KPIs come from the report's `Manual Lending Summary` block.
- Loan-level charts, DPD, status, and filters are calculated from the detailed loan rows.
- A reconciliation warning appears if summary totals and loan-row totals differ.
- Dashboard section visibility and table-column visibility are saved in browser `localStorage`.
- No lending data is intentionally sent to a backend by this project.

## Project structure

```text
lendenclub-dashboard/
├─ index.html
├─ css/
│  ├─ styles.css
│  └─ responsive.css
├─ js/
│  └─ app.js
├─ assets/
│  └─ icons/
│     └─ *.svg
├─ README.md
├─ .gitignore
└─ LICENSE
```

## Run locally

The simplest option is to open `index.html` in a modern browser. For a normal development workflow, serve the folder with any static HTTP server, for example VS Code Live Server or:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Excel dependency

The project loads **SheetJS** from its official CDN in `index.html` to parse Excel files. An internet connection is therefore required when the page first loads unless you choose to vendor that library locally later.

## GitHub / GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root.
3. For GitHub Pages, enable **Settings → Pages → Deploy from a branch** and select the branch/root containing `index.html`.

No build command is required.

## Supported report shape

The parser looks for a LenDenClub workbook containing:

- a `Manual Lending Summary` section, and
- a loan table with `Loan ID`, `Disbursed Amount`, and `Total Amount Received` columns.

It tolerates column order changes and common header variants already handled in `js/app.js`. A completely different LenDenClub export format may require parser updates.

## Privacy note

Excel parsing and calculations run in browser JavaScript. Review third-party CDN/privacy requirements before deploying in a regulated environment.
