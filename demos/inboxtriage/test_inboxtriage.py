#!/usr/bin/env python3
"""Tests for InboxTriage — run with: python3 test_inboxtriage.py

Expected values are hand-checked against sample_inbox.json (8 emails).
"""

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from inboxtriage import classify, run, triage  # noqa: E402

HERE = Path(__file__).parent


def load_sample():
    return json.loads((HERE / "sample_inbox.json").read_text())


def by_id(result):
    return {i["id"]: i for i in result["items"]}


def test_classification():
    result = run(load_sample())
    got = by_id(result)
    assert got["E01"]["category"] == "Lead"
    assert got["E02"]["category"] == "Lead"
    assert got["E03"]["category"] == "Billing"  # refund beats "rusak"
    assert got["E04"]["category"] == "Support"
    assert got["E05"]["category"] == "Spam"
    assert got["E06"]["category"] == "Newsletter"
    assert got["E07"]["category"] == "Support"
    assert got["E08"]["category"] == "Other"


def test_counts():
    result = run(load_sample())
    assert result["total"] == 8
    assert result["by_category"] == {
        "Billing": 1, "Lead": 2, "Newsletter": 1, "Other": 1,
        "Spam": 1, "Support": 2,
    }
    assert result["high_priority"] == 3
    assert result["needs_human"] == 1
    assert result["drafts_written"] == 4


def test_billing_never_drafted():
    result = run(load_sample())
    billing = by_id(result)["E03"]
    assert billing["needs_human"] is True
    assert billing["draft"] is None
    assert "ESCALATE" in billing["note"]


def test_drafts_are_marked_and_personal():
    result = run(load_sample())
    got = by_id(result)
    for eid in ("E01", "E02", "E04", "E07"):
        assert got[eid]["draft"] is not None
        assert "DRAFT" in got[eid]["draft"]
        assert got[eid]["name"] in got[eid]["draft"]
    assert got["E05"]["draft"] is None  # spam: never draft


def test_word_boundary():
    # "nasi" must not match inside "donasi"
    assert classify({"subject": "Donasi masjid",
                     "body": "Terima kasih atas donasinya"}) == "Other"


def test_saved_outputs_match():
    result = run(load_sample())
    saved = json.loads((HERE / "out" / "triage.json").read_text())
    assert saved == result


if __name__ == "__main__":
    test_classification()
    test_counts()
    test_billing_never_drafted()
    test_drafts_are_marked_and_personal()
    test_word_boundary()
    test_saved_outputs_match()
    print("all 6 InboxTriage tests passed")
