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

## Android app (branch `android`)

The same app packaged as a native Android app with [Capacitor](https://capacitorjs.com/), storing data in an on-device **SQLite** database ([`@capacitor-community/sqlite`](https://github.com/capacitor-community/sqlite)) instead of the browser.

| Layer | Web (GitHub Pages) | Android |
|---|---|---|
| UI and business rules | `index.html` | same `index.html`, copied to `www/` |
| Storage | `localStorage` | SQLite (`lancamentos` and `config` tables) |
| Backup export | file download | Android share sheet (Drive, WhatsApp, Files…) |
| Fonts | Google Fonts | bundled in the APK (works fully offline) |
| Back button | — | closes open forms, returns to Summary, then minimizes |

The storage backend is picked at startup: SQLite when running inside the native app, `localStorage` otherwise.

### Getting the APK

Every push to `android` runs the **Android APK** workflow. Download `planejador-debug-apk` from the run's *Artifacts* section, copy it to the phone and install it (allow installs from unknown sources).

### Signed release

Releases are signed in GitHub Actions with a keystore kept in repository secrets (never committed).

1. Create a keystore once and keep a backup — losing it means you can no longer update the app on Google Play:

   ```bash
   keytool -genkeypair -v -keystore planejador-release.jks -alias planejador \
     -keyalg RSA -keysize 2048 -validity 10000
   base64 -w0 planejador-release.jks > keystore.b64   # macOS: base64 -i planejador-release.jks
   ```

2. In **Settings › Secrets and variables › Actions**, add:

   | Secret | Value |
   |---|---|
   | `ANDROID_KEYSTORE_BASE64` | contents of `keystore.b64` |
   | `ANDROID_KEYSTORE_PASSWORD` | keystore password |
   | `ANDROID_KEY_ALIAS` | `planejador` |
   | `ANDROID_KEY_PASSWORD` | key password |

3. Push a tag (`git tag v1.0.0 && git push origin v1.0.0`) or run **Actions › Android release › Run workflow**. The release page gets a signed `.apk` (install directly) and `.aab` (upload to Google Play).

### Building locally

Requirements: Node 22, JDK 21 and Android Studio (or the Android SDK).

```bash
npm install
npm run android   # copies the web app, syncs and opens Android Studio
npm run apk       # or build the debug APK from the command line
```

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Install on your phone

Open the live demo in Chrome (Android) or Safari (iOS) and choose **Add to Home Screen**.

## Data and privacy

All data stays on your device. There is no server, account or tracking. Use **Ajustes › Backup** to export a CSV regularly, since clearing the browser data erases the records.

## License

[MIT](LICENSE)
