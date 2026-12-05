# SpendLens — expense CSV analyzer

A small, deterministic expense analyzer in pure Python (stdlib only).
No network, no dependencies, no AI — plain keyword rules and integer math.

## What it does

Reads a CSV of expenses (`date,description,amount_idr`), then:

- categorizes each row by keyword rules (first match wins),
- totals spending per category,
- flags exact duplicates (same date + description + amount),
- lists uncategorized rows for manual review,
- writes `summary.json` + a Markdown `report.md`.

## Run it

```bash
python3 spendlens.py sample_expenses.csv --out-dir out
# rows=14 total_idr=953000 duplicates=1 uncategorized=1
```

## Sample output (synthetic data)

14 rows, **Rp953.000** total:

| Category | Rows | Total (Rp) |
|---|---|---:|
| Utilities | 3 | 502.000 |
| Subscriptions | 1 | 135.000 |
| Shopping & Supplies | 2 | 101.000 |
| Transport | 4 | 90.000 |
| Food & Drink | 3 | 75.000 |
| Uncategorized | 1 | 50.000 |

- Duplicate flagged: `2026-11-03 — GrabBike ke kantor, Rp15.000` (appears 2x)
- Uncategorized: `2026-11-13 — Donasi masjid, Rp50.000` (no rule matches — needs review, not silently forced into a category)

Full outputs: [`out/summary.json`](out/summary.json),
[`out/report.md`](out/report.md).

## Tests

```bash
python3 test_spendlens.py
# all 5 SpendLens tests passed
```

Tests check the category rules, the hand-computed totals, duplicate
detection, the uncategorized row, and that the committed `out/` files
match a fresh run exactly.

## Honest limits

- Keyword rules only: a new wording needs a new rule. Nothing is
  guessed — unmatched rows are reported, not auto-categorized.
- Keywords match at the start of a word, so "nasi" does not match
  inside "donasi".
- One currency (IDR), one CSV shape. It is a demo, not an accounting
  product — no real expenses, no real business data.
- All sample data is synthetic, invented for the demo.
