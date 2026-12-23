"""Technical + on-page crawl audit from the XML sitemap.

Usage: python scripts/crawl_audit.py [--site URL] [--limit N]
Output: reports/crawl_audit_YYYY-MM-DD.csv plus a summary in the terminal.
"""
import argparse
import csv
import datetime
import json
import re
import sys
import xml.etree.ElementTree as ET
from collections import Counter
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

from common import ROOT

NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
UA = {"User-Agent": "Mozilla/5.0 (compatible; seo-pipeline/1.0)"}


def sitemap_urls(session, url, seen=None):
    seen = seen or set()
    if url in seen:
        return []
    seen.add(url)
    r = session.get(url, timeout=30)
    if r.status_code != 200:
        print(f"sitemap {url}: HTTP {r.status_code}", file=sys.stderr)
        return []
    root = ET.fromstring(r.content)
    if root.tag.endswith("sitemapindex"):
        urls = []
        for loc in root.findall("sm:sitemap/sm:loc", NS):
            urls += sitemap_urls(session, loc.text.strip(), seen)
        return urls
    return [loc.text.strip() for loc in root.findall("sm:url/sm:loc", NS)]


def audit_page(session, url, host):
    row = {"url": url}
    try:
        r = session.get(url, timeout=30, allow_redirects=True)
    except requests.RequestException as e:
        row["status"] = f"ERR {e.__class__.__name__}"
        return row
    row["status"] = r.status_code
    row["final_url"] = r.url if r.url != url else ""
    row["redirects"] = len(r.history)
    row["ttfb_ms"] = int(r.elapsed.total_seconds() * 1000)
    if "text/html" not in r.headers.get("Content-Type", ""):
        return row
    soup = BeautifulSoup(r.text, "html.parser")
    title = soup.title.get_text(strip=True) if soup.title else ""
    desc_tag = soup.find("meta", attrs={"name": "description"})
    desc = desc_tag.get("content", "").strip() if desc_tag else ""
    robots = soup.find("meta", attrs={"name": "robots"})
    canon = soup.find("link", rel="canonical")
    h1s = [h.get_text(" ", strip=True) for h in soup.find_all("h1")]
    imgs = soup.find_all("img")
    body = soup.find("main") or soup.find("article") or soup.body or soup
    words = len(re.findall(r"\w+", body.get_text(" ", strip=True)))
    links = [urljoin(url, a["href"]) for a in soup.find_all("a", href=True)]
    internal = [l for l in links if urlparse(l).netloc == host]
    schema_types = []
    for s in soup.find_all("script", type="application/ld+json"):
        try:
            data = json.loads(s.string or "")
        except (ValueError, TypeError):
            schema_types.append("INVALID_JSON")
            continue
        items = data.get("@graph", [data]) if isinstance(data, dict) else data
        for it in items if isinstance(items, list) else [items]:
            if isinstance(it, dict) and "@type" in it:
                t = it["@type"]
                schema_types += t if isinstance(t, list) else [t]
    row.update(
        title=title,
        title_len=len(title),
        meta_desc=desc,
        desc_len=len(desc),
        h1_count=len(h1s),
        h1=" | ".join(h1s)[:200],
        canonical=canon.get("href", "") if canon else "",
        robots=robots.get("content", "") if robots else "",
        word_count=words,
        img_count=len(imgs),
        img_missing_alt=sum(1 for i in imgs if not (i.get("alt") or "").strip()),
        internal_links=len(set(internal)),
        schema=",".join(sorted(set(schema_types))),
        og_image=bool(soup.find("meta", property="og:image")),
    )
    return row


def flags(row, dup_titles, dup_descs):
    f = []
    st = row.get("status")
    if st != 200:
        f.append(f"status_{st}")
    if row.get("redirects"):
        f.append("redirected")
    if "title" not in row or st != 200:
        return f
    if not row["title"]:
        f.append("no_title")
    elif row["title_len"] > 60:
        f.append("title_long")
    elif row["title_len"] < 30:
        f.append("title_short")
    if row["title"] and dup_titles[row["title"]] > 1:
        f.append("dup_title")
    if not row["meta_desc"]:
        f.append("no_desc")
    elif not 120 <= row["desc_len"] <= 160:
        f.append("desc_len")
    if row["meta_desc"] and dup_descs[row["meta_desc"]] > 1:
        f.append("dup_desc")
    if row["h1_count"] != 1:
        f.append(f"h1x{row['h1_count']}")
    if row["canonical"] and row["canonical"].rstrip("/") != row["url"].rstrip("/"):
        f.append("canonical_other")
    if not row["canonical"]:
        f.append("no_canonical")
    if "noindex" in row["robots"].lower():
        f.append("noindex")
    if row["word_count"] < 300:
        f.append("thin")
    if row["img_missing_alt"]:
        f.append("alt_missing")
    if not row["schema"]:
        f.append("no_schema")
    if row["internal_links"] < 3:
        f.append("few_internal_links")
    if row["ttfb_ms"] > 800:
        f.append("slow")
    return f


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", default="https://wanderandstyles.com")
    ap.add_argument("--sitemap", default=None)
    ap.add_argument("--limit", type=int, default=0)
    a = ap.parse_args()
    s = requests.Session()
    s.headers.update(UA)
    site = a.site.rstrip("/")
    host = urlparse(site).netloc
    sm = a.sitemap or f"{site}/sitemap_index.xml"
    urls = sitemap_urls(s, sm) or sitemap_urls(s, f"{site}/wp-sitemap.xml")
    urls = list(dict.fromkeys(urls))
    if a.limit:
        urls = urls[: a.limit]
    print(f"{len(urls)} URLs from sitemap")
    rows = []
    for i, u in enumerate(urls, 1):
        rows.append(audit_page(s, u, host))
        print(f"[{i}/{len(urls)}] {rows[-1].get('status')} {u}")
    dup_t = Counter(r.get("title") for r in rows if r.get("title"))
    dup_d = Counter(r.get("meta_desc") for r in rows if r.get("meta_desc"))
    issue_count = Counter()
    for r in rows:
        r["issues"] = " ".join(flags(r, dup_t, dup_d))
        issue_count.update(r["issues"].split())
    out = ROOT / "reports" / f"crawl_audit_{datetime.date.today()}.csv"
    out.parent.mkdir(exist_ok=True)
    cols = sorted({k for r in rows for k in r}, key=lambda k: (k != "url", k != "issues", k))
    with out.open("w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)
    print(f"\nWrote {out}\nIssue summary:")
    for k, v in issue_count.most_common():
        print(f"  {k:22} {v}")


if __name__ == "__main__":
    main()
