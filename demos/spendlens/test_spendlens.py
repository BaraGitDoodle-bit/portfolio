#!/usr/bin/env python3
"""Tests for SpendLens — run with: python3 test_spendlens.py

Expected values are hand-computed from sample_expenses.csv (14 rows).
If the CSV changes, update the numbers here by hand too.
"""

import csv
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from spendlens import analyze, categorize  # noqa: E402

HERE = Path(__file__).parent


def load_sample():
    with open(HERE / "sample_expenses.csv", newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def test_categorize():
    assert categorize("Kopi Kenangan") == "Food & Drink"
    assert categorize("GrabBike ke kantor") == "Transport"
    assert categorize("Pulsa Telkomsel 50rb") == "Utilities"
    assert categorize("Shopee - kabel USB-C") == "Shopping & Supplies"
    assert categorize("Langganan domain .id") == "Subscriptions"
    assert categorize("Donasi masjid") == "Uncategorized"


def test_totals():
    summary = analyze(load_sample())
    assert summary["row_count"] == 14
    assert summary["total_idr"] == 953_000
    by_cat = summary["by_category"]
    assert by_cat["Utilities"]["total_idr"] == 502_000
    assert by_cat["Food & Drink"]["total_idr"] == 75_000
    assert by_cat["Transport"]["total_idr"] == 90_000
    assert by_cat["Shopping & Supplies"]["total_idr"] == 101_000
    assert by_cat["Subscriptions"]["total_idr"] == 135_000
    assert by_cat["Uncategorized"]["total_idr"] == 50_000


def test_duplicates_and_uncategorized():
    summary = analyze(load_sample())
    assert len(summary["duplicates"]) == 1
    dup = summary["duplicates"][0]
    assert dup["description"] == "grabbike ke kantor"
    assert dup["amount_idr"] == 15_000
    assert dup["occurrences"] == 2
    assert len(summary["uncategorized"]) == 1
    assert summary["uncategorized"][0]["description"] == "Donasi masjid"


def test_top_expense():
    summary = analyze(load_sample())
    assert summary["top_expenses"][0]["description"] == "Internet IndiHome"
    assert summary["top_expenses"][0]["amount_idr"] == 350_000


def test_saved_outputs_match():
    """The committed out/ files must match a fresh run exactly."""
    summary = analyze(load_sample())
    saved = json.loads((HERE / "out" / "summary.json").read_text())
    assert saved == summary


if __name__ == "__main__":
    test_categorize()
    test_totals()
    test_duplicates_and_uncategorized()
    test_top_expense()
    test_saved_outputs_match()
    print("all 5 SpendLens tests passed")
