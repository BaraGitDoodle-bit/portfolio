# FollowUpFlow — lead follow-up scheduler + draft messages

A small, deterministic follow-up scheduler in pure Python (stdlib only).
No network, no dependencies, no AI — plain date rules and templates.

## What it does

Reads a CSV of leads (`name,channel,interest,stage,last_contact,
value_idr`), then for each lead:

- decides whether a follow-up is **due**, **waiting**, or **stopped**,
- computes the next action date from the stage rules,
- drafts a short message for every due lead.

Nothing is sent — every message is a DRAFT for a human to review and
send. A lead ignored too long is marked STOP so nobody keeps chasing it.

## Stage rules

| Stage | Follow up after | Action |
|---|---:|---|
| new | 1 day | intro |
| quoted | 3 days | check-in on quote |
| negotiating | 2 days | nudge to close |
| no_reply | 7 days | final nudge (STOP after 14 days) |
| customer | 30 days | check-in / upsell |

## Run it

```bash
python3 followupflow.py sample_leads.csv --today 2026-12-05 --out-dir out
# today=2026-12-05 total=8 due=5 waiting=2 stopped=1 due_value_idr=6150000
```

## Sample output (synthetic data)

8 leads, **5 due, 2 waiting, 1 stopped**. Due pipeline value:
**Rp6.150.000**. The stopped lead (Agus, no reply for 15 days) gets no
draft — chasing it further would only annoy a prospect.

Full outputs: [`out/schedule.json`](out/schedule.json),
[`out/followups.md`](out/followups.md).

## Tests

```bash
python3 test_followupflow.py
# all 5 FollowUpFlow tests passed
```

Tests check the due/wait/stop counts, the due pipeline value
(hand-computed), every lead's status, the next-action dates, that drafts
contain the lead's name and interest, and that the committed `out/` files
match a fresh run exactly.

## Sellable as

Lead follow-up automation for small sellers: take their leads from a
form or spreadsheet, schedule the follow-ups, and hand them drafts to
send each morning. Setup fee + monthly retainer. It plugs into whatever
they already use — a sheet, a form, WhatsApp.

## Honest limits

- Date rules only: the tool does not know whether a lead is actually
  hot. A human still decides whether to send each draft.
- One message template per stage — real follow-ups should be
  personalized beyond name and interest.
- All sample data is synthetic, invented for the demo.
