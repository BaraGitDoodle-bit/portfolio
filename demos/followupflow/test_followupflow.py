#!/usr/bin/env python3
"""Tests for FollowUpFlow — run with: python3 test_followupflow.py

Expected values are hand-computed against sample_leads.csv with
--today 2026-12-05.
"""

import csv
import json
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from followupflow import decide, run  # noqa: E402

HERE = Path(__file__).parent
TODAY = date(2026, 12, 5)


def load_sample():
    with open(HERE / "sample_leads.csv", newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def by_name(result):
    return {i["name"]: i for i in result["items"]}


def test_counts():
    result = run(load_sample(), TODAY)
    assert result["total_leads"] == 8
    assert result["due"] == 5
    assert result["waiting"] == 2
    assert result["stopped"] == 1
    # due value: Sari 750k + Andi 2.5jt + Budi 900k + Rina 1.2jt + Joko 800k
    assert result["due_value_idr"] == 6_150_000


def test_statuses():
    result = run(load_sample(), TODAY)
    got = by_name(result)
    assert got["Sari"]["status"] == "due"      # new, 1 day
    assert got["Andi"]["status"] == "due"      # quoted, 4 days
    assert got["Dewi"]["status"] == "wait"     # quoted, 1 day
    assert got["Budi"]["status"] == "due"      # negotiating, 3 days
    assert got["Rina"]["status"] == "due"      # no_reply, 10 days (final nudge)
    assert got["Agus"]["status"] == "stop"     # no_reply, 15 days
    assert got["Maya"]["status"] == "wait"     # customer, 25 days
    assert got["Joko"]["status"] == "due"      # customer, 34 days (check-in)


def test_next_action_dates():
    result = run(load_sample(), TODAY)
    got = by_name(result)
    assert got["Sari"]["next_action"] == "2026-12-05"
    assert got["Dewi"]["next_action"] == "2026-12-07"
    assert got["Maya"]["next_action"] == "2026-12-10"
    assert got["Agus"]["next_action"] is None


def test_drafts():
    result = run(load_sample(), TODAY)
    got = by_name(result)
    for name in ("Sari", "Andi", "Budi", "Rina", "Joko"):
        assert got[name]["draft"] is not None
        assert "DRAFT" in got[name]["draft"]
        assert got[name]["name"] in got[name]["draft"]
        assert got[name]["interest"] in got[name]["draft"]
    # stopped and waiting leads get no draft
    assert got["Agus"]["draft"] is None
    assert got["Dewi"]["draft"] is None
    assert got["Maya"]["draft"] is None
    assert "final nudge" in got["Rina"]["draft"] or "terakhir" in got["Rina"]["draft"]


def test_saved_outputs_match():
    result = run(load_sample(), TODAY)
    saved = json.loads((HERE / "out" / "schedule.json").read_text())
    assert saved == result


if __name__ == "__main__":
    test_counts()
    test_statuses()
    test_next_action_dates()
    test_drafts()
    test_saved_outputs_match()
    print("all 5 FollowUpFlow tests passed")
