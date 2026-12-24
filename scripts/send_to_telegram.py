#!/usr/bin/env python3
"""Send generated 4-slide IG carousel PNGs and caption to Telegram.

Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID strictly from environment
variables. If either is missing, logs a clear message and exits with code 0
so CI builds never fail while secrets are pending.
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = REPO_ROOT / "out" / "ig-carousel"


def main() -> int:
    bot_token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_CHAT_ID", "").strip()

    if not bot_token or not chat_id:
        print(
            "TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set. "
            "Skipping Telegram delivery gracefully."
        )
        return 0

    import requests

    slide_paths = [OUT_DIR / f"slide-{i}.png" for i in range(1, 5)]
    missing = [str(p) for p in slide_paths if not p.exists()]
    if missing:
        print(f"[error] Missing generated slide files: {', '.join(missing)}", file=sys.stderr)
        return 1

    caption_path = OUT_DIR / "caption.txt"
    caption_text = (
        caption_path.read_text(encoding="utf-8").strip()
        if caption_path.exists()
        else ""
    )

    api_base = f"https://api.telegram.org/bot{bot_token}"

    # 1. Send all 4 PNGs as a media album (sendMediaGroup)
    media_payload = [
        {"type": "photo", "media": f"attach://slide_{i}"}
        for i in range(1, 5)
    ]

    opened_files = []
    try:
        files = {}
        for i, path in enumerate(slide_paths, start=1):
            fh = path.open("rb")
            opened_files.append(fh)
            files[f"slide_{i}"] = (path.name, fh, "image/png")

        resp = requests.post(
            f"{api_base}/sendMediaGroup",
            data={
                "chat_id": chat_id,
                "media": json.dumps(media_payload),
            },
            files=files,
            timeout=60,
        )
        resp.raise_for_status()
        print("Sent 4-slide IG carousel album to Telegram.")
    finally:
        for fh in opened_files:
            fh.close()

    # 2. Send the ready-to-paste Instagram caption as a follow-up message
    if caption_text:
        msg_resp = requests.post(
            f"{api_base}/sendMessage",
            json={
                "chat_id": chat_id,
                "text": caption_text,
                "disable_web_page_preview": True,
            },
            timeout=30,
        )
        msg_resp.raise_for_status()
        print("Sent ready-to-paste Instagram caption to Telegram.")

    return 0


if __name__ == "__main__":
    sys.exit(main())
