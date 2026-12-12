# Deprecated subscription architecture

The former plans were prepaid fixed terms. Each purchase required a new bank transfer or QR payment. There was no recurring charge or automatic renewal job. For the current model, see [Lifetime access](practice-access.md#lifetime-access).

## Former catalogue and checkout

| Plan ID | Term | Default price | Optional live classes |
| --- | ---: | ---: | ---: |
| `1-month` | 30 days | NPR 1,000 | NPR 7,000 |
| `3-months` | 90 days | NPR 2,000 | NPR 9,000 |
| `6-months` | 180 days | NPR 3,000 | NPR 12,000 |

1. `server/utils/plans.js` defined the terms. `server/utils/planPrices.js` applied superadmin overrides from `PaymentSettings.prices[planId]` for the base price and live classes.
2. `client/src/pricing/plans.js` loaded `GET /api/plans`. `PricingPage.jsx` displayed the effective monthly cost and savings compared with buying one month at a time.
3. `Checkout.jsx` offered live classes for the selected term. Students paid externally, uploaded proof via `POST /api/plans/payment-proof`, then submitted the method, screenshot URL and optional reference and note to `POST /api/plans/requests`.
4. `server/routes/plans.js` stored the server-calculated price, days and add-on details in a pending `PlanRequest`. The email helper notified superadmins. A submitted payment or an active pass blocked another purchase.

## Approval and expiry

After checking the payment, an administrator approved the pending request. The route updated the unique per-user `PlatformPass` using a MongoDB pipeline. It added the purchased days to the later of the existing expiry and server time. The `appliedRequests` array guarded against counting a request twice.

`server/utils/platformAccess.js` checked the expiry for course and practice access. The subscriptions API projected the pass into one row per published course for the client. Individual course grants used separate `Subscription` records. The free week used a tests-scoped `AccessRequest`. Live-class eligibility used the original approval date and purchased days in `server/utils/liveClassAccess.js`.

## Compatibility after retirement

- Existing passes appear as **Limited access**. Keep the original IDs and expiry dates. Remaining days are the positive difference from the current time rounded up to a whole day. No bulk conversion or expiry reset is needed.
- Previously submitted payments retain their price, duration and live-class history. Approving an old term cannot shorten a lifetime pass. New purchases accept only `lifetime`.
- A superadmin can approve a lifetime payment or grant lifetime access in Students. This replaces the limited pass with `plan = lifetime` and a null expiry. An absent expiry alone never grants lifetime access.
- Revoking a lifetime pass clears the plan identifier and ends the pass immediately. Independent course and free grants retain their own dates.
