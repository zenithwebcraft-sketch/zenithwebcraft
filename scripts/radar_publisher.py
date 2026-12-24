#!/usr/bin/env python3
"""Automated AI Automation Radar publisher for ZenithWebCraft.

Fetches recent AI, automation, and API news from RSS feeds, deduplicates against
src/data/radar-posts.json by sourceUrl, synthesizes the newest unseen article
using Gemini 2.5 Flash with Pydantic structured output, and prepends it to
src/data/radar-posts.json.
"""

from __future__ import annotations

import json
import os
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.request import Request, urlopen

import feedparser
from google import genai
from google.genai import types
from pydantic import BaseModel, Field

RSS_FEEDS = [
    "https://n8n.io/blog/rss/",
    "https://huggingface.co/blog/feed.xml",
    "https://techcrunch.com/category/artificial-intelligence/feed/",
]

REPO_ROOT = Path(__file__).resolve().parent.parent
RADAR_JSON_PATH = REPO_ROOT / "src" / "data" / "radar-posts.json"
PRIMARY_MODEL = "gemini-3.5-flash-lite"
FALLBACK_MODEL = "gemini-3.5-flash"


class RadarBriefing(BaseModel):
    title: str = Field(
        description="Crisp, executive-ready headline (max 12 words, no hype or clickbait)."
    )
    slug: str = Field(
        description="URL-safe lowercase hyphenated slug matching the title."
    )
    whatHappened: str = Field(
        description=(
            "A 2-line plain-English summary explaining what changed or launched, "
            "free of unnecessary jargon."
        )
    )
    businessImpact: str = Field(
        description=(
            "Concrete explanation of how this saves time, reduces cost, or "
            "unlocks revenue for a small-to-midsize business."
        )
    )
    agentIdea: str = Field(
        description=(
            "A practical, buildable automation blueprint using tools like n8n, "
            "Gemini, Supabase, webhooks, or APIs."
        )
    )


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug[:80] or "ai-automation-briefing"


def strip_html(raw: str) -> str:
    clean = re.sub(r"<[^>]+>", " ", raw or "")
    return re.sub(r"\s+", " ", clean).strip()


def load_existing_posts(path: Path) -> list[dict[str, Any]]:
    if not path.exists():
        return []
    with path.open("r", encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, list):
        raise ValueError(f"Expected a JSON array in {path}")
    return data


def normalize_url(url: str) -> str:
    return url.strip().rstrip("/")


def parse_entry_timestamp(entry: Any) -> float:
    parsed = entry.get("published_parsed") or entry.get("updated_parsed")
    if parsed:
        return time.mktime(parsed)
    return 0.0


def fetch_latest_unseen_article(
    seen_urls: set[str],
) -> dict[str, str] | None:
    candidates: list[tuple[float, dict[str, str]]] = []

    for feed_url in RSS_FEEDS:
        try:
            req = Request(
                feed_url,
                headers={"User-Agent": "ZenithWebCraft-RadarBot/1.0"},
            )
            with urlopen(req, timeout=20) as resp:
                raw_feed = resp.read()
            feed = feedparser.parse(raw_feed)
        except Exception as exc:
            print(f"[warn] Failed to fetch {feed_url}: {exc}", file=sys.stderr)
            continue

        for entry in feed.entries[:15]:
            link = normalize_url(entry.get("link", ""))
            title = strip_html(entry.get("title", ""))
            if not link or not title:
                continue
            if link in seen_urls:
                continue

            summary = strip_html(
                entry.get("summary")
                or entry.get("description")
                or (
                    entry.get("content", [{}])[0].get("value", "")
                    if entry.get("content")
                    else ""
                )
            )
            ts = parse_entry_timestamp(entry)
            candidates.append(
                (
                    ts,
                    {
                        "title": title,
                        "summary": summary[:3000],
                        "sourceUrl": link,
                        "feed": feed_url,
                    },
                )
            )

    if not candidates:
        return None

    candidates.sort(key=lambda item: item[0], reverse=True)
    return candidates[0][1]


def next_post_id(existing_posts: list[dict[str, Any]], date_str: str) -> str:
    prefix = f"radar-{date_str}-"
    max_seq = 0
    for post in existing_posts:
        post_id = str(post.get("id", ""))
        if post_id.startswith(prefix):
            suffix = post_id[len(prefix) :]
            if suffix.isdigit():
                max_seq = max(max_seq, int(suffix))
    return f"{prefix}{max_seq + 1:02d}"


def _is_transient_gemini_error(exc: Exception) -> bool:
    code = getattr(exc, "code", None)
    if code in (429, 503):
        return True
    msg = str(exc).upper()
    return (
        "503" in msg
        or "UNAVAILABLE" in msg
        or "429" in msg
        or "RESOURCE_EXHAUSTED" in msg
    )


def synthesize_briefing(article: dict[str, str]) -> RadarBriefing:
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY environment variable is not set.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
You are a Senior Applied AI & Workflow Automation Architect writing an executive
briefing for ZenithWebCraft's "AI Automation Radar".

Audience: Founders, COOs, and operations leaders who want practical ROI,
calm systems, and concrete automation blueprints—never hype or buzzwords.

Source Article:
- Headline: {article['title']}
- URL: {article['sourceUrl']}
- Excerpt: {article['summary']}

Instructions:
1. Synthesize this news into an actionable briefing.
2. Keep `whatHappened` to 2 concise sentences in plain English.
3. Make `businessImpact` specific about time saved, cost reduced, or errors prevented.
4. Make `agentIdea` a concrete, buildable workflow blueprint (e.g., using n8n, Gemini, Supabase, webhooks, or APIs).
5. Generate a clean `title` and lowercase hyphenated `slug`.
""".strip()

    config = types.GenerateContentConfig(
        response_mime_type="application/json",
        response_schema=RadarBriefing,
        temperature=0.3,
    )

    model_plan: list[tuple[str, list[int]]] = [
        (PRIMARY_MODEL, [5, 15, 30]),
        (FALLBACK_MODEL, [15]),
    ]

    last_exc: Exception | None = None

    for model_idx, (model_name, wait_schedule) in enumerate(model_plan):
        max_attempts = len(wait_schedule) if model_idx == 0 else len(wait_schedule) + 1
        for attempt in range(1, max_attempts + 1):
            print(
                f"[gemini] Calling {model_name} (attempt {attempt}/{max_attempts})...",
                flush=True,
            )
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config=config,
                )
                if not response.text:
                    raise RuntimeError(f"{model_name} returned an empty response.")
                return RadarBriefing.model_validate_json(response.text)
            except Exception as exc:
                last_exc = exc
                if not _is_transient_gemini_error(exc):
                    print(
                        f"[gemini] Non-transient error from {model_name}: {exc}",
                        file=sys.stderr,
                        flush=True,
                    )
                    raise

                if attempt <= len(wait_schedule):
                    delay = wait_schedule[attempt - 1]
                    if attempt < max_attempts:
                        print(
                            f"[gemini] Transient error on {model_name} ({exc}). "
                            f"Retrying in {delay}s...",
                            file=sys.stderr,
                            flush=True,
                        )
                    else:
                        print(
                            f"[gemini] {model_name} exhausted {max_attempts} attempts ({exc}). "
                            f"Waiting {delay}s before falling back to {FALLBACK_MODEL}...",
                            file=sys.stderr,
                            flush=True,
                        )
                    time.sleep(delay)
                else:
                    print(
                        f"[gemini] {model_name} failed on final attempt: {exc}",
                        file=sys.stderr,
                        flush=True,
                    )

    raise RuntimeError(
        f"All Gemini synthesis attempts failed. Last error: {last_exc}"
    )


def main() -> int:
    existing_posts = load_existing_posts(RADAR_JSON_PATH)
    seen_urls = {
        normalize_url(str(post.get("sourceUrl", "")))
        for post in existing_posts
        if post.get("sourceUrl")
    }

    article = fetch_latest_unseen_article(seen_urls)
    if article is None:
        print("No new unseen articles found across RSS feeds. Exiting cleanly.")
        return 0

    print(f"Selected article: {article['title']} ({article['sourceUrl']})")
    briefing = synthesize_briefing(article)

    today_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    new_entry = {
        "id": next_post_id(existing_posts, today_iso),
        "slug": slugify(briefing.slug or briefing.title),
        "date": today_iso,
        "title": briefing.title.strip(),
        "whatHappened": briefing.whatHappened.strip(),
        "businessImpact": briefing.businessImpact.strip(),
        "agentIdea": briefing.agentIdea.strip(),
        "sourceUrl": article["sourceUrl"],
    }

    updated_posts = [new_entry, *existing_posts]
    RADAR_JSON_PATH.parent.mkdir(parents=True, exist_ok=True)
    with RADAR_JSON_PATH.open("w", encoding="utf-8") as f:
        json.dump(updated_posts, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print(f"Published new radar entry {new_entry['id']} to {RADAR_JSON_PATH}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
