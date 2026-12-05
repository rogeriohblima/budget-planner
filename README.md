# Budget Planner

Mobile-first personal budget planner: track expenses, credit card bills and installments, recurring bills, payslip breakdown and monthly balance projections. Single-file PWA, no backend.

**Live demo:** https://rogeriohblima.github.io/budget-planner/

<img src="docs/screenshot.png" alt="Monthly summary screen" width="320">

> The UI is in Brazilian Portuguese (BRL currency, `dd/mm/yyyy` dates).

## Features

- **Expense and income tracking** with categories, payment methods (credit, Pix, debit, automatic debit, payroll deduction, cash) and description suggestions based on history.
- **Credit card billing logic**: purchases are assigned to the right bill based on the card's closing day; refunds and negative bills roll over as credit to the following months.
- **Installments**: credit purchases split into N installments across future bills, with a timeline of committed amounts per month.
- **Recurring bills** with optional end date, one-tap posting per month and pending amount tracking.
- **Payslip calculator**: base pay, allowances (fixed or % of base / calculation base), deductions, income tax formula, and a default payslip used to project future months.
- **Monthly balance and projections**: net salary minus expenses, including forecasts and recurring bills not yet posted in future months.
- **Forecasts**: planned expenses that count in the balance until they are confirmed as paid.
- **Investment return tracker**: monthly returns, accumulated percentage and averages over the invested amount.
- **CSV import/export** compatible with Google Sheets downloads (comma or semicolon separated).
- **Installable PWA** with light and dark themes.

## Tech

- Vanilla JavaScript (ES2020), HTML and CSS in a single `index.html`; no build step and no dependencies.
- Money is stored as integer cents to avoid floating-point errors.
- Data is persisted in the browser's `localStorage`. When the page runs as a Claude artifact, it uses the account's private storage instead.

## Running locally

```bash
git clone https://github.com/rogeriohblima/budget-planner.git
cd budget-planner
python3 -m http.server 8000
# open http://localhost:8000
```

## Install on your phone

Open the live demo in Chrome (Android) or Safari (iOS) and choose **Add to Home Screen**.

## Data and privacy

All data stays on your device. There is no server, account or tracking. Use **Ajustes › Backup** to export a CSV regularly, since clearing the browser data erases the records.

## License

[MIT](LICENSE)
