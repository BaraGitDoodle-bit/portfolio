# InboxTriage — email triage + draft replies

A small, deterministic inbox triage tool in pure Python (stdlib only).
No network, no dependencies, no AI — plain keyword rules and templates.

## What it does

Reads a JSON inbox, then for each message:

- classifies it (Lead / Billing / Support / Spam / Newsletter / Other),
- sets a priority (High / Medium / Low),
- drafts a reply where it is safe to do so.

Money matters are **never auto-drafted**: refunds and billing are flagged
`needs_human` and escalated. Every draft is marked DRAFT and needs human
approval before sending. Nothing is sent by this tool.

## Run it

```bash
python3 inboxtriage.py sample_inbox.json --out-dir out
# total=8 high_priority=3 needs_human=1 drafts_written=4
```

## Sample output (synthetic data)

8 emails: **2 Lead, 1 Billing, 2 Support, 1 Spam, 1 Newsletter, 1 Other**.
3 high priority, 1 needs a human (refund request), 4 drafts written.

Full outputs: [`out/triage.json`](out/triage.json),
[`out/triage-report.md`](out/triage-report.md).

## Tests

```bash
python3 test_inboxtriage.py
# all 6 InboxTriage tests passed
```

Tests check every sample classification (including that "refund" beats
"rusak" by rule order), the counts, that billing is never drafted, that
drafts are marked and personal, and that the committed `out/` files match
a fresh run exactly.

## Sellable as

Inbox triage + draft-reply setup for a small business: connect their
mailbox (or WhatsApp Business), tune the rules to their products, and let
the owner approve drafts instead of reading everything. Setup fee +
monthly retainer for rule tuning.

## Honest limits

- Keyword rules only, not an LLM: a new wording needs a new rule, and
  the classifier can be fooled by unusual phrasing. Unmatched mail lands
  in "Other" for a human to look at — it is never silently filed away.
- Keywords match at the start of a word, so "nasi" does not match
  inside "donasi".
- Templates are generic on purpose. The draft is a starting point, not a
  send-ready reply.
- All sample data is synthetic, invented for the demo.
