#!/usr/bin/env python3
"""FollowUpFlow — lead follow-up scheduler + draft messages (stdlib only).

Reads a CSV of leads (name, channel, interest, stage, last_contact,
value_idr), decides who is due for a follow-up today, and drafts a short
message per due lead. Nothing is sent — every message is a DRAFT for a
human to review and send. Leads ignored too long are marked STOP so nobody
keeps chasing them.

Usage:
    python3 followupflow.py sample_leads.csv --today 2026-12-05 --out-dir out

No network, no dependencies, no AI — plain date rules. All sample data is
synthetic, invented for the demo.
"""

import argparse
import csv
import json
import sys
from datetime import date, timedelta
from pathlib import Path

# stage -> (wait_days, action label). A lead is DUE when the days since the
# last contact reach wait_days.
STAGE_RULES = {
    "new": (1, "intro"),
    "quoted": (3, "check-in on quote"),
    "negotiating": (2, "nudge to close"),
    "no_reply": (7, "final nudge"),
    "customer": (30, "check-in / upsell"),
}

# A no_reply lead older than this is STOP, not due — do not keep chasing.
NO_REPLY_STOP_DAYS = 14

DRAFT_TEMPLATES = {
    "new": ("Halo {name}, terima kasih sudah tanya-tanya soal {interest}. "
            "Boleh saya bantu info lebih lanjut?"),
    "quoted": ("Halo {name}, saya follow up soal penawaran {interest} "
               "kemarin — ada yang bisa saya bantu putuskan?"),
    "negotiating": ("Halo {name}, untuk {interest}, saya bisa bantu "
                    "sesuaikan — mau lanjut ke pemesanan?"),
    "no_reply": ("Halo {name}, saya follow up terakhir soal {interest} — "
                 "kalau sudah tidak berminat tidak apa-apa, kabari saja ya."),
    "customer": ("Halo {name}, terima kasih sudah jadi pelanggan. Ada "
                 "kebutuhan {interest} lagi bulan ini?"),
}

DRAFT_SUFFIX = " [DRAFT — human to review and send]"


def _parse_day(text: str) -> date:
    return date.fromisoformat(text.strip())


def decide(lead: dict, today: date) -> dict:
    stage = lead["stage"].strip()
    last = _parse_day(lead["last_contact"])
    days = (today - last).days
    wait, action = STAGE_RULES[stage]

    if stage == "no_reply" and days >= NO_REPLY_STOP_DAYS:
        status, next_action, draft = "stop", None, None
        note = "Stop — chased too long, do not message again."
    elif days >= wait:
        status = "due"
        next_action = (last + timedelta(days=wait)).isoformat()
        draft = DRAFT_TEMPLATES[stage].format(
            name=lead["name"], interest=lead["interest"]) + DRAFT_SUFFIX
        note = f"Due: {action}."
    else:
        status = "wait"
        next_action = (last + timedelta(days=wait)).isoformat()
        draft = None
        note = f"Wait — next {action} on {next_action}."

    return {
        "name": lead["name"],
        "channel": lead["channel"],
        "interest": lead["interest"],
        "stage": stage,
        "last_contact": lead["last_contact"],
        "days_since_contact": days,
        "value_idr": int(lead["value_idr"]) if lead.get("value_idr") else 0,
        "status": status,
        "next_action": next_action,
        "draft": draft,
        "note": note,
    }


def run(leads, today: date):
    items = [decide(l, today) for l in leads]
    due = [i for i in items if i["status"] == "due"]
    return {
        "today": today.isoformat(),
        "total_leads": len(items),
        "due": len(due),
        "waiting": sum(1 for i in items if i["status"] == "wait"),
        "stopped": sum(1 for i in items if i["status"] == "stop"),
        "due_value_idr": sum(i["value_idr"] for i in due),
        "items": items,
    }


def render_markdown(result) -> str:
    lines = ["# FollowUpFlow schedule (synthetic demo data)", ""]
    lines.append(f"Today: **{result['today']}** — "
                 f"{result['total_leads']} leads, **{result['due']} due**, "
                 f"{result['waiting']} waiting, {result['stopped']} stopped. "
                 f"Due pipeline value: **Rp{result['due_value_idr']:,}**"
                 .replace(",", ".") + ".")
    lines.append("")
    lines.append("## Due today")
    lines.append("")
    due = [i for i in result["items"] if i["status"] == "due"]
    if due:
        for i in due:
            lines.append(f"- **{i['name']}** ({i['channel']}, {i['stage']}, "
                         f"{i['interest']}) — {i['days_since_contact']} days "
                         f"since contact, Rp{i['value_idr']:,}"
                         .replace(",", ".") + f". {i['note']}")
    else:
        lines.append("None.")
    lines.append("")
    lines.append("## Draft messages (human to review and send)")
    lines.append("")
    if due:
        for i in due:
            lines.append(f"### {i['name']} — {i['channel']}")
            lines.append("")
            lines.append(f"> {i['draft']}")
            lines.append("")
    else:
        lines.append("None.")
    lines.append("")
    lines.append("## Waiting / stopped")
    lines.append("")
    for i in result["items"]:
        if i["status"] != "due":
            lines.append(f"- **{i['name']}** ({i['stage']}): {i['note']}")
    lines.append("")
    return "\n".join(lines)


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("leads_csv",
                        help="CSV: name,channel,interest,stage,last_contact,"
                             "value_idr")
    parser.add_argument("--today", default="2026-12-05",
                        help="reference date YYYY-MM-DD (default 2026-12-05)")
    parser.add_argument("--out-dir", default="out",
                        help="directory for schedule.json + followups.md")
    args = parser.parse_args(argv)

    today = _parse_day(args.today)
    with open(args.leads_csv, newline="", encoding="utf-8") as f:
        leads = list(csv.DictReader(f))

    result = run(leads, today)

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "schedule.json").write_text(
        json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
    (out_dir / "followups.md").write_text(
        render_markdown(result), encoding="utf-8")

    print(f"today={result['today']} total={result['total_leads']} "
          f"due={result['due']} waiting={result['waiting']} "
          f"stopped={result['stopped']} "
          f"due_value_idr={result['due_value_idr']}")
    print(f"wrote {out_dir / 'schedule.json'} and {out_dir / 'followups.md'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
