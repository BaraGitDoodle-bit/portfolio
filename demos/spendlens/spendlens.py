#!/usr/bin/env python3
"""SpendLens — small expense CSV analyzer (deterministic, stdlib only).

Reads a CSV of expenses (date, description, amount_idr), categorizes each
row by keyword rules, flags exact duplicates, and writes a JSON summary
plus a Markdown report.

Usage:
    python3 spendlens.py sample_expenses.csv --out-dir out

No network, no dependencies, no AI — plain rules code. All sample data is
synthetic, invented for the demo.
"""

import argparse
import csv
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

# Keyword rules, checked in order. First match wins.
# A keyword matches at the START of a word (so "nasi" does not match
# inside "donasi", but "grab" does match "GrabBike").
RULES = [
    ("Utilities", ["pulsa", "listrik", "internet", "wifi", "pln", "indihome",
                    "telkomsel", "token"]),
    ("Food & Drink", ["kopi", "makan", "warteg", "gofood", "grabfood",
                       "restoran", "lunch", "dinner", "nasi"]),
    ("Transport", ["grab", "gojek", "bensin", "parkir", "tol", "ojek",
                    "transport"]),
    ("Shopping & Supplies", ["shopee", "tokopedia", "belanja", "atk",
                              "fotokopi", "kabel", "stationery"]),
    ("Subscriptions", ["langganan", "subscription", "domain", "hosting"]),
]


def categorize(description: str) -> str:
    """Return the first matching category, or 'Uncategorized'."""
    text = description.lower()
    for category, keywords in RULES:
        if any(re.search(r"\b" + re.escape(k), text) for k in keywords):
            return category
    return "Uncategorized"


def _clean(text: str) -> str:
    return re.sub(r"\s+", " ", text.strip().lower())


def analyze(rows):
    """rows: list of dicts with date, description, amount_idr (int).

    Returns a summary dict. Amounts are summed with plain integer math.
    """
    total = 0
    by_category = defaultdict(lambda: {"total_idr": 0, "count": 0})
    seen = Counter()
    duplicates = []
    uncategorized = []

    for row in rows:
        amount = int(row["amount_idr"])
        total += amount
        category = categorize(row["description"])
        by_category[category]["total_idr"] += amount
        by_category[category]["count"] += 1
        key = (row["date"], _clean(row["description"]), amount)
        seen[key] += 1
        if category == "Uncategorized":
            uncategorized.append(row)

    for (date, desc, amount), count in sorted(seen.items()):
        if count > 1:
            duplicates.append({
                "date": date, "description": desc, "amount_idr": amount,
                "occurrences": count,
            })

    top = sorted(rows, key=lambda r: int(r["amount_idr"]), reverse=True)[:5]
    top_expenses = [
        {"date": r["date"], "description": r["description"],
         "amount_idr": int(r["amount_idr"])} for r in top
    ]

    return {
        "row_count": len(rows),
        "total_idr": total,
        "by_category": {k: v for k, v in
                        sorted(by_category.items(),
                               key=lambda kv: -kv[1]["total_idr"])},
        "top_expenses": top_expenses,
        "duplicates": duplicates,
        "uncategorized": uncategorized,
    }


def render_markdown(summary) -> str:
    lines = ["# SpendLens report (synthetic demo data)", ""]
    lines.append(f"Rows: **{summary['row_count']}** — "
                 f"total **Rp{summary['total_idr']:,}**".replace(",", "."))
    lines.append("")
    lines.append("## By category")
    lines.append("")
    lines.append("| Category | Rows | Total (Rp) |")
    lines.append("|---|---:|---:|")
    for cat, data in summary["by_category"].items():
        lines.append(f"| {cat} | {data['count']} | "
                     f"{data['total_idr']:,} |".replace(",", "."))
    lines.append("")
    lines.append("## Top 5 expenses")
    lines.append("")
    for item in summary["top_expenses"]:
        lines.append(f"- {item['date']} — {item['description']}: "
                     f"Rp{item['amount_idr']:,}".replace(",", "."))
    lines.append("")
    lines.append("## Duplicates flagged")
    lines.append("")
    if summary["duplicates"]:
        for d in summary["duplicates"]:
            lines.append(f"- {d['date']} — {d['description']}: "
                         f"Rp{d['amount_idr']:,}".replace(",", ".")
                         + f" (appears {d['occurrences']}x)")
    else:
        lines.append("None.")
    lines.append("")
    lines.append("## Uncategorized (needs a rule or manual review)")
    lines.append("")
    if summary["uncategorized"]:
        for r in summary["uncategorized"]:
            lines.append(f"- {r['date']} — {r['description']}: "
                         f"Rp{int(r['amount_idr']):,}".replace(",", "."))
    else:
        lines.append("None.")
    lines.append("")
    return "\n".join(lines)


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv_file", help="CSV with date,description,amount_idr")
    parser.add_argument("--out-dir", default="out",
                        help="directory for summary.json + report.md")
    args = parser.parse_args(argv)

    with open(args.csv_file, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    summary = analyze(rows)

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "summary.json").write_text(
        json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8")
    (out_dir / "report.md").write_text(
        render_markdown(summary), encoding="utf-8")

    print(f"rows={summary['row_count']} total_idr={summary['total_idr']} "
          f"duplicates={len(summary['duplicates'])} "
          f"uncategorized={len(summary['uncategorized'])}")
    print(f"wrote {out_dir / 'summary.json'} and {out_dir / 'report.md'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
