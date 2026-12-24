#!/usr/bin/env python3
"""Generate a 4-slide 1080x1350 (4:5) Instagram carousel from src/data/radar-posts.json.

Reads the latest (index 0) briefing from src/data/radar-posts.json, renders 4
high-contrast dark-mode slides using Playwright/Chromium, writes them to
out/ig-carousel/slide-{1..4}.png, and writes a ready-to-paste Instagram
caption to out/ig-carousel/caption.txt.
"""

from __future__ import annotations

import argparse
import html
import json
import sys
from pathlib import Path
from typing import Any

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
RADAR_JSON_PATH = REPO_ROOT / "src" / "data" / "radar-posts.json"
OUT_DIR = REPO_ROOT / "out" / "ig-carousel"

VIEWPORT_WIDTH = 1080
VIEWPORT_HEIGHT = 1350

BASE_CSS = """
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 1080px;
  height: 1350px;
  background-color: #121212;
  color: #E6E0D4;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

.canvas {
  position: relative;
  width: 1080px;
  height: 1350px;
  padding: 84px 80px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background:
    radial-gradient(circle at 88% 12%, rgba(214, 199, 169, 0.08), transparent 42%),
    radial-gradient(circle at 12% 88%, rgba(214, 199, 169, 0.05), transparent 45%),
    #121212;
}

.frame {
  position: absolute;
  inset: 28px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  pointer-events: none;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-family: 'JetBrains Mono', monospace;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #E6E0D4;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background-color: #10B981;
  box-shadow: 0 0 12px rgba(16, 185, 129, 0.7);
}

.meta-mono {
  font-family: 'JetBrains Mono', monospace;
  font-size: 18px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(230, 224, 212, 0.6);
}

.section-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #D6C7A9;
  margin-bottom: 28px;
}

.cover-title {
  font-family: 'Archivo Black', 'Inter', sans-serif;
  font-size: 72px;
  line-height: 1.08;
  letter-spacing: -0.01em;
  color: #E6E0D4;
  text-transform: uppercase;
}

.cover-sub {
  margin-top: 36px;
  font-size: 28px;
  line-height: 1.5;
  color: rgba(230, 224, 212, 0.72);
  max-width: 820px;
}

.content-card {
  padding: 56px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.content-copy {
  font-size: 38px;
  line-height: 1.52;
  font-weight: 400;
  color: #E6E0D4;
}

.context-title {
  margin-top: 28px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 17px;
  line-height: 1.5;
  color: rgba(230, 224, 212, 0.52);
  letter-spacing: 0.04em;
}

.cta-box {
  margin-top: 36px;
  padding: 32px 40px;
  border-radius: 16px;
  background: rgba(214, 199, 169, 0.08);
  border: 1px solid rgba(214, 199, 169, 0.28);
  font-size: 26px;
  font-weight: 500;
  line-height: 1.45;
  color: #E6E0D4;
}

.cta-box strong {
  color: #D6C7A9;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
}

.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-family: 'JetBrains Mono', monospace;
  font-size: 18px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(230, 224, 212, 0.65);
}

.brand-accent {
  color: #D6C7A9;
}
"""


def wrap_html(body: str) -> str:
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>{BASE_CSS}</style>
</head>
<body>
  <div class="canvas">
    <div class="frame"></div>
    {body}
  </div>
</body>
</html>
"""


def build_slides(post: dict[str, Any]) -> list[str]:
    title = html.escape(str(post.get("title", "")))
    date = html.escape(str(post.get("date", "")))
    post_id = html.escape(str(post.get("id", "")))
    what_happened = html.escape(str(post.get("whatHappened", "")))
    business_impact = html.escape(str(post.get("businessImpact", "")))
    agent_idea = html.escape(str(post.get("agentIdea", "")))

    slide_1 = wrap_html(
        f"""
        <div class="top-bar">
          <div class="pill">
            <span class="dot"></span>
            <span>AI AUTOMATION RADAR</span>
          </div>
          <span class="meta-mono">{date}</span>
        </div>

        <div>
          <div class="section-tag">EXECUTIVE BRIEFING // {post_id}</div>
          <h1 class="cover-title">{title}</h1>
          <p class="cover-sub">
            Applied AI workflows, business ROI, and buildable agent architectures—distilled in 4 slides.
          </p>
        </div>

        <div class="footer">
          <span class="brand-accent">@zenithwebcraft</span>
          <span>SWIPE → &nbsp; 01 / 04</span>
        </div>
        """
    )

    slide_2 = wrap_html(
        f"""
        <div class="top-bar">
          <span class="meta-mono">AI AUTOMATION RADAR</span>
          <span class="meta-mono">{date}</span>
        </div>

        <div>
          <div class="section-tag">01 / WHAT HAPPENED</div>
          <div class="content-card">
            <p class="content-copy">{what_happened}</p>
          </div>
          <p class="context-title">BRIEFING: {title}</p>
        </div>

        <div class="footer">
          <span class="brand-accent">@zenithwebcraft</span>
          <span>02 / 04</span>
        </div>
        """
    )

    slide_3 = wrap_html(
        f"""
        <div class="top-bar">
          <span class="meta-mono">AI AUTOMATION RADAR</span>
          <span class="meta-mono">{date}</span>
        </div>

        <div>
          <div class="section-tag">02 / BUSINESS IMPACT</div>
          <div class="content-card">
            <p class="content-copy">{business_impact}</p>
          </div>
          <p class="context-title">BRIEFING: {title}</p>
        </div>

        <div class="footer">
          <span class="brand-accent">@zenithwebcraft</span>
          <span>03 / 04</span>
        </div>
        """
    )

    slide_4 = wrap_html(
        f"""
        <div class="top-bar">
          <span class="meta-mono">AI AUTOMATION RADAR</span>
          <span class="meta-mono">{date}</span>
        </div>

        <div>
          <div class="section-tag">03 / AGENT BLUEPRINT</div>
          <div class="content-card">
            <p class="content-copy">{agent_idea}</p>
          </div>
          <div class="cta-box">
            Want this running in your business? Link in bio · <strong>zenithwebcraft.com</strong>
          </div>
        </div>

        <div class="footer">
          <span class="brand-accent">@zenithwebcraft</span>
          <span>04 / 04</span>
        </div>
        """
    )

    return [slide_1, slide_2, slide_3, slide_4]


def build_caption(post: dict[str, Any]) -> str:
    title = str(post.get("title", "")).strip()
    what_happened = str(post.get("whatHappened", "")).strip()
    business_impact = str(post.get("businessImpact", "")).strip()
    agent_idea = str(post.get("agentIdea", "")).strip()
    source_url = str(post.get("sourceUrl", "")).strip()

    caption = (
        f"{title}\n\n"
        f"Here is what matters for your operations this week:\n\n"
        f"• What happened: {what_happened}\n"
        f"• Business impact: {business_impact}\n"
        f"• Agent blueprint: {agent_idea}\n\n"
        f"Want a custom AI pipeline built for your team? Link in bio → zenithwebcraft.com/radar\n\n"
        f"Source: {source_url}\n\n"
        f"#AIAgents #WorkflowAutomation #AppliedAI #n8n #GeminiAI #BusinessAutomation #ZenithWebCraft"
    )
    return caption


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate a 4-slide 1080x1350 IG carousel from radar-posts.json."
    )
    parser.add_argument(
        "--index",
        type=int,
        default=0,
        help="Zero-based index of the entry in src/data/radar-posts.json (default: 0).",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()

    if not RADAR_JSON_PATH.exists():
        print(f"[error] Missing {RADAR_JSON_PATH}", file=sys.stderr)
        return 1

    with RADAR_JSON_PATH.open("r", encoding="utf-8") as f:
        posts = json.load(f)

    if not isinstance(posts, list) or not posts:
        print("No radar posts found in radar-posts.json; skipping carousel generation.")
        return 0

    if args.index < 0 or args.index >= len(posts):
        print(
            f"[error] --index {args.index} is out of range (valid: 0..{len(posts) - 1}).",
            file=sys.stderr,
        )
        return 1

    selected_post = posts[args.index]
    print(
        f"Rendering IG carousel for index {args.index}: "
        f"{selected_post.get('id', '')} - {selected_post.get('title', '')}"
    )
    slides_html = build_slides(selected_post)
    caption_text = build_caption(selected_post)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    caption_path = OUT_DIR / "caption.txt"
    caption_path.write_text(caption_text, encoding="utf-8")

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(
            viewport={"width": VIEWPORT_WIDTH, "height": VIEWPORT_HEIGHT},
            device_scale_factor=1,
        )
        for idx, slide_html in enumerate(slides_html, start=1):
            page.set_content(slide_html, wait_until="networkidle")
            out_file = OUT_DIR / f"slide-{idx}.png"
            page.screenshot(path=str(out_file), type="png")
            print(f"Generated {out_file}")
        browser.close()

    print(f"Saved Instagram caption to {caption_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
