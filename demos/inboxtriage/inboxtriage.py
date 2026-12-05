#!/usr/bin/env python3
"""InboxTriage — email triage + draft replies (deterministic, stdlib only).

Reads a JSON inbox (synthetic emails), classifies each message by keyword
rules, sets a priority, and drafts a reply where it is safe to do so.
Money matters (refunds, billing) are NEVER auto-drafted — they are flagged
for a human. Every draft is marked DRAFT and needs human approval before
sending. Nothing is sent by this tool.

Usage:
    python3 inboxtriage.py sample_inbox.json --out-dir out

No network, no dependencies, no AI — plain rules code. All sample data is
synthetic, invented for the demo.
"""

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

# Rules are checked in order; first match wins. A pattern with a space is
# matched as a phrase; a single word matches at the start of a word
# (so "nasi" does not match inside "donasi").
RULES = [
    ("Spam", ["undian", "menang hadiah", "klik link", "transfer dulu",
              "dp dulu", "gratis uang"]),
    ("Billing", ["refund", "pengembalian dana", "tagihan", "invoice",
                 "pembayaran gagal", "chargeback"]),
    ("Lead", ["mau order", "price list", "penawaran", "bisa kirim", "stok",
              "order", "harga"]),
    ("Support", ["tidak bisa", "error", "rusak", "komplain", "gagal",
                 "bantuan", "cara reset", "password"]),
    ("Newsletter", ["newsletter", "promo", "diskon", "katalog"]),
]

PRIORITY = {"Billing": "High", "Lead": "High", "Support": "Medium",
            "Spam": "Low", "Newsletter": "Low", "Other": "Low"}

DRAFT_TEMPLATES = {
    "Lead": ("Halo {name}, terima kasih sudah menghubungi kami. Untuk "
             "{topic}, kami bantu cek dulu ya — boleh info jumlah dan alamat "
             "kirimnya?"),
    "Support": ("Halo {name}, terima kasih laporannya. Untuk {topic}, coba "
                "langkah ini dulu: tutup lalu buka lagi aplikasinya, lalu "
                "coba sekali lagi. Kalau masih bermasalah, kami teruskan ke "
                "tim teknis."),
}

DRAFT_SUFFIX = " [DRAFT — needs human approval before sending]"


def _matches(pattern: str, text: str) -> bool:
    if " " in pattern:
        return pattern in text
    return re.search(r"\b" + re.escape(pattern), text) is not None


def classify(email: dict) -> str:
    """Return the first matching category, or 'Other'."""
    text = (email.get("subject", "") + " " + email.get("body", "")).lower()
    for category, patterns in RULES:
        if any(_matches(p, text) for p in patterns):
            return category
    return "Other"


def triage(email: dict) -> dict:
    category = classify(email)
    priority = PRIORITY[category]
    needs_human = category == "Billing"
    draft = None
    note = ""
    if category in DRAFT_TEMPLATES:
        topic = email.get("subject", "").strip().lower() or "pesan Anda"
        draft = DRAFT_TEMPLATES[category].format(
            name=email.get("name", "kak"), topic=topic) + DRAFT_SUFFIX
    elif category == "Billing":
        note = "ESCALATE — money matter, a human must reply."
    elif category == "Spam":
        note = "Ignore — do not reply, do not click links."
    elif category == "Newsletter":
        note = "Archive — no reply needed."
    else:
        note = "No draft — low priority, review when free."
    return {
        "id": email.get("id"),
        "from": email.get("from"),
        "name": email.get("name"),
        "subject": email.get("subject"),
        "category": category,
        "priority": priority,
        "needs_human": needs_human,
        "draft": draft,
        "note": note,
    }


def run(inbox):
    items = [triage(e) for e in inbox]
    counts = Counter(i["category"] for i in items)
    return {
        "total": len(items),
        "by_category": dict(sorted(counts.items())),
        "high_priority": sum(1 for i in items if i["priority"] == "High"),
        "needs_human": sum(1 for i in items if i["needs_human"]),
        "drafts_written": sum(1 for i in items if i["draft"]),
        "items": items,
    }


def render_markdown(result) -> str:
    lines = ["# InboxTriage report (synthetic demo data)", ""]
    lines.append(f"Total: **{result['total']}** emails — "
                 f"high priority **{result['high_priority']}**, "
                 f"needs human **{result['needs_human']}**, "
                 f"drafts written **{result['drafts_written']}**.")
    lines.append("")
    lines.append("## By category")
    lines.append("")
    lines.append("| Category | Count |")
    lines.append("|---|---:|")
    for cat, count in result["by_category"].items():
        lines.append(f"| {cat} | {count} |")
    lines.append("")
    lines.append("## High priority (act today)")
    lines.append("")
    for i in result["items"]:
        if i["priority"] == "High":
            lines.append(f"- **{i['id']}** — {i['subject']} "
                         f"({i['category']}, needs human: {i['needs_human']})")
    lines.append("")
    lines.append("## Draft replies (send only after human approval)")
    lines.append("")
    drafted = [i for i in result["items"] if i["draft"]]
    if drafted:
        for i in drafted:
            lines.append(f"### {i['id']} — {i['subject']}")
            lines.append("")
            lines.append(f"> {i['draft']}")
            lines.append("")
    else:
        lines.append("None.")
    lines.append("")
    lines.append("## Flagged, no draft")
    lines.append("")
    for i in result["items"]:
        if not i["draft"]:
            lines.append(f"- **{i['id']}** — {i['subject']} "
                         f"({i['category']}): {i['note']}")
    lines.append("")
    return "\n".join(lines)


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inbox_json", help="JSON list of emails")
    parser.add_argument("--out-dir", default="out",
                        help="directory for triage.json + triage-report.md")
    args = parser.parse_args(argv)

    inbox = json.loads(Path(args.inbox_json).read_text(encoding="utf-8"))
    result = run(inbox)

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "triage.json").write_text(
        json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
    (out_dir / "triage-report.md").write_text(
        render_markdown(result), encoding="utf-8")

    print(f"total={result['total']} high_priority={result['high_priority']} "
          f"needs_human={result['needs_human']} "
          f"drafts_written={result['drafts_written']}")
    print(f"wrote {out_dir / 'triage.json'} and {out_dir / 'triage-report.md'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
