# SAYEG

A Moroccan marketplace for monthly driver contracts. Customers can provide their own car or request a driver with a vehicle.

## First milestone

Prototype a recurring commute request, compare driver offers and preview the monthly invoice using sample data. Proposed stack is Next.js, TypeScript and Supabase. No web server or database is configured yet.

## Billing

Run `node --test` with Node.js 22 or later. The prototype calculates amounts in MAD. The customer prepays each month and pays the previous month's extras when the new month starts. Final settlement after expiry remains an open decision.

Example commute from Maarif to Sidi Maarouf, weekdays at 08:00 and 18:00. At 3,500 MAD per month, four standard extras and three short-notice extras during month one bring the second payment to 3,650 MAD.
