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
    for path in slide_paths:
        if not path.exists():
            print(f"[error] Missing generated slide file: {path}", file=sys.stderr, flush=True)
            return 1
        size = path.stat().st_size
        if size == 0:
            print(f"[error] Generated slide file is empty (0 bytes): {path}", file=sys.stderr, flush=True)
            return 1
        print(f"[telegram] Verified {path.name} ({size} bytes)", flush=True)

    caption_path = OUT_DIR / "caption.txt"
    caption_text = (
        caption_path.read_text(encoding="utf-8").strip()
        if caption_path.exists()
        else ""
    )

    api_base = f"https://api.telegram.org/bot{bot_token}"

    # 1. Send all 4 PNGs cleanly as a media album (no caption in media items)
    media_payload = [
        {"type": "photo", "media": f"attach://slide_{idx}.png"}
        for idx in range(len(slide_paths))
    ]

    opened_files = []
    try:
        files = {}
        for idx, path in enumerate(slide_paths):
            fh = path.open("rb")
            opened_files.append(fh)
            files[f"slide_{idx}.png"] = (path.name, fh, "image/png")

        resp = requests.post(
            f"{api_base}/sendMediaGroup",
            data={
                "chat_id": chat_id,
                "media": json.dumps(media_payload),
            },
            files=files,
            timeout=60,
        )
        if not resp.ok:
            print(
                f"[telegram] sendMediaGroup failed ({resp.status_code}): {resp.text}",
                file=sys.stderr,
                flush=True,
            )
        resp.raise_for_status()
        print("Sent 4-slide IG carousel album to Telegram.", flush=True)
    finally:
        for fh in opened_files:
            fh.close()

    # 2. Send the ready-to-paste Instagram caption as plain text (no parse_mode)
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
        if not msg_resp.ok:
            print(
                f"[telegram] sendMessage failed ({msg_resp.status_code}): {msg_resp.text}",
                file=sys.stderr,
                flush=True,
            )
        msg_resp.raise_for_status()
        print("Sent ready-to-paste Instagram caption to Telegram.", flush=True)

    return 0


if __name__ == "__main__":
    sys.exit(main())
