# Transaction Ledger: build guide

A personal finance ledger with no backend of its own. A Google Sheet stores the data, a Claude scheduled job fills it from bank emails, and a Claude Artifact is the app you open on your phone.

It replaced my earlier WangKu project (Next.js + Supabase). Instead of typing every expense into an app, the money comes in by itself.

## How it fits together

```
Gmail (bank, e-wallet, ride-hailing emails)
   │  every 6 hours
   ▼
Claude scheduled job ──runs──▶ sync-ledger skill (SKILL.md)
   │  Gmail + Google Sheets connectors (MCP)
   ▼
Google Sheet: Details · Mapping · Summary · Skipped · Quarantine · Data Sources
   ▲
   │  Google Sheets connector (read + write)
Claude Artifact: Ledger Dashboard (Home · Activity · Add · Budget · Reconcile)
```

## What you need

- A Claude plan with Artifacts, Skills and scheduled tasks
- The Gmail and Google Sheets connectors switched on
- One Google Sheet you own

## Step 1: Make the sheet

Create these tabs. The header row is row 1, timezone Asia/Jakarta.

**Details** has one row per money event:

| Col | Field | Notes |
|---|---|---|
| A | Transaction ID | `TRX-YYYYMMDD-NN` |
| B | Date & time | taken from the email body, not the email header |
| C | Period | `=DATE(YEAR(B2),MONTH(B2),1)` |
| D | Source | the bank, card, PayLater or wallet the money moved through |
| E | Counterparty | the raw merchant name, used as the key into Mapping |
| F | Type | `Income` · `Expense` · `Internal Transfer` |
| G | Amount | positive whole rupiah |
| H | Category | `=IFERROR(VLOOKUP(E2,Mapping!A:B,2,FALSE),"⚠ Unmapped")` |
| I | Remark | friendly text, e.g. `Lunch · Kopi Kenangan` |
| J | Status | `Settled`, or `Unbilled` for credit card and PayLater until the bill is reconciled |
| K | Email link | a link back to the source email |
| L–O | Statement period, installment #, tenor, plan ID | credit card and PayLater only |
| P | Order / booking ID | from Grab, Gojek or Shopee receipts |
| R | Gmail message ID | **the dedupe key** |
| S–W | From/to name and bank, admin fee | transfers only |

**Mapping** maps each raw merchant to a category, a type and a friendly name. Columns G:H hold the monthly budget per category.

**Summary** holds monthly totals built with formulas on Details.

**Skipped** holds every email the job chose not to write, with the reason. That makes it a processed email too, so it is never read again.

**Quarantine** holds rows removed because they look duplicated or misread. They are moved here, never deleted.

**Data Sources** gets one log line for each run that changed something.

## Step 2: Write the sync skill

Write it as a Skill (`SKILL.md`) so the same instructions work in chat and on a schedule. The parts that matter:

1. **Two modes.** In chat mode, Claude asks you about anything unclear. Unattended mode never asks: anything unfamiliar goes to Skipped as `needs review: …`.
2. **Load state first.** The processed IDs are Details!R plus Skipped!A. Never parse an email twice.
3. **Search Gmail narrowly.** Look back the last 3 days, list only the known sender addresses, and exclude OTP, survey and verification subjects.
4. **Write one parser per email format.** Each one sets the date, amount, counterparty and type. Payments between your own accounts are `Internal Transfer` and never count as spending.
5. **Write strict amount rules.** Indonesian banks write `Rp 50.000,00` and BCA writes `IDR 50,000.00`.
   - Two digits after the last separator are cents, so drop them.
   - Three digits after a separator always mean thousands.
   - Every copy of the amount in the same email must agree.
   - Any single row above Rp20,000,000 goes to Skipped for review instead of being written.
6. **Dedupe, stopping at the first match:** same message ID → same order ID → same amount and date as a statement row.
7. **Write, then re-read** the new rows and check each amount against its email.
8. **Report in one line**, e.g. `+6 rows, 3 skipped, 1 new merchant, Nov spend Rp6.4 jt`.

Hard rules: never store account or card numbers, and never overwrite a row you have edited by hand.

## Step 3: Schedule it

Create a scheduled task that runs every 6 hours with the prompt:

> Run sync-ledger in unattended mode.

It only messages you if Gmail or Sheets fails twice, or a new sender shows up.

## Step 4: Build the dashboard Artifact

Build a single-page Artifact with the Google Sheets connector granted (`get_values`, `update_values`, `append_values`). Make it feel like a mobile banking app:

- **Home**: a hero card with spend for the period, money in, moves between own accounts, and a budget bar with a "today" marker. Below it, a category donut, the budgets closest to their limit, and recent activity.
- **Activity**: search, filters by type, category and account, and a split between transfers to people and moves between your own accounts.
- **Add**: manual entry for cash, payroll and anything else with no email.
- **Budget**: each category's spend against its budget and the month's pace, with budgets editable and saved back to Mapping.
- **Reconcile**: tick the unbilled charges that appear on the credit-card or PayLater bill, check them against the bill total, then mark them settled. Undo is available.
- **Edit**: tap a transaction to fix its type, category or note. The sync treats edited rows as final.

Before each write, the dashboard re-reads that row's ID. If the row moved, it stops instead of writing to the wrong place.

## What I learned

- A clear skill file did more for reliable results than any amount of prompt tweaking.
- Unattended jobs need a "Skipped with reason" path, not guesses.
- A sheet plus an Artifact covers a personal app without a server, a database or deploys.
