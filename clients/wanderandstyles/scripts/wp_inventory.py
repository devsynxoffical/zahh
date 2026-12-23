"""Export every post and page with its SEO fields via the WP REST API.

Reads Yoast (yoast_head_json) or Rank Math meta when the plugin exposes it.
Usage: python scripts/wp_inventory.py
Output: data/content_inventory.csv
"""
import csv
import re

from common import ROOT, wp_get_all, wp_session


def strip_html(html):
    return re.sub(r"<[^>]+>", " ", html or "")


def main():
    s, base = wp_session()
    cats = {c["id"]: c["name"] for c in wp_get_all(s, base, "categories")}
    rows = []
    for kind in ("posts", "pages"):
        params = {"status": "publish,draft,private"} if s.auth else {}
        for p in wp_get_all(s, base, kind, params):
            y = p.get("yoast_head_json") or {}
            meta = p.get("meta") or {}
            text = strip_html(p.get("content", {}).get("rendered"))
            rows.append({
                "id": p["id"],
                "type": kind[:-1],
                "status": p.get("status"),
                "url": p.get("link"),
                "slug": p.get("slug"),
                "date": p.get("date"),
                "modified": p.get("modified"),
                "wp_title": strip_html(p["title"]["rendered"]).strip(),
                "seo_title": y.get("title") or meta.get("rank_math_title", ""),
                "meta_desc": y.get("description") or meta.get("rank_math_description", ""),
                "focus_kw": meta.get("_yoast_wpseo_focuskw") or meta.get("rank_math_focus_keyword", ""),
                "robots": " ".join(f"{k}:{v}" for k, v in (y.get("robots") or {}).items()),
                "categories": ", ".join(cats.get(c, str(c)) for c in p.get("categories", [])),
                "word_count": len(re.findall(r"\w+", text)),
                "featured_media": p.get("featured_media"),
            })
    out = ROOT / "data" / "content_inventory.csv"
    out.parent.mkdir(exist_ok=True)
    with out.open("w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0]) if rows else ["id"])
        w.writeheader()
        w.writerows(rows)
    print(f"{len(rows)} items -> {out}")


if __name__ == "__main__":
    main()
