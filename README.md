# LedgerSync | Reconciliation dashboard

A finance analyst needs to know which transactions still require attention. LedgerSync reads reconciliation records from Airtable, counts the exceptions and surfaces recent cases alongside the match rate.

## Architecture

```mermaid
flowchart TD
    A[Airtable] -->|Timestamp descending| B[Next.js dashboard]
    B --> C[Match rate and counts]
    B --> D[Recent exceptions]
    E[Static sample series] --> F[Trend chart]
```

## Implementation decisions

**Read current records on the server.** The [Airtable adapter](src/lib/airtable.ts) uses a bearer token and disables fetch caching. Each fresh dashboard read depends on Airtable availability. An unsuccessful HTTP response produces an empty record set, so check server logs before interpreting zero transactions as an empty ledger.

**Make the counting rule explicit.** The [dashboard](src/app/%28dashboard%29/dashboard/page.tsx) counts only an exact `Matched` status as a match. Missing and unfamiliar statuses count as exceptions. It calculates the percentage over the returned page of records. Larger ledgers need pagination for a complete total.

**Separate current counts from historical trends.** The [trend chart](src/components/dashboard/ReconciliationTrendChart.tsx) uses an embedded series. A historical reporting implementation would need dated snapshots or equivalent event history.

## Run locally

Use Node.js 22 and npm from the repository root. Set `AIRTABLE_BASE_ID` and `AIRTABLE_ACCESS_TOKEN` in `.env.local`. Point the dashboard’s table ID at a test table with `Timestamp` and `Match Status` fields.

```sh
npm install
npm run dev
```

Open [the dashboard](http://localhost:3000/dashboard) with three test rows. Give two the status `Matched` and leave one blank. Expect two matches, one exception and a 66.7% match rate.

Run `npm run build` to check the production build.
