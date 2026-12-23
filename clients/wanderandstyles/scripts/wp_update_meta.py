"""Bulk-update SEO titles / meta descriptions from a CSV. Dry run by default.

CSV columns: id, type (post|page), new_seo_title, new_meta_desc
Writes to Yoast or Rank Math meta keys. Those keys must be registered for REST
(show_in_rest); if WordPress ignores them the script reports it per row.

Usage: python scripts/wp_update_meta.py data/meta_updates.csv [--apply] [--plugin yoast|rankmath]
"""
import argparse
import csv

from common import wp_session

KEYS = {
    "yoast": ("_yoast_wpseo_title", "_yoast_wpseo_metadesc"),
    "rankmath": ("rank_math_title", "rank_math_description"),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--plugin", choices=KEYS, default="yoast")
    a = ap.parse_args()
    s, base = wp_session()
    if not s.auth:
        raise SystemExit("WP_USER / WP_APP_PASSWORD missing in .env")
    tkey, dkey = KEYS[a.plugin]
    with open(a.csv, newline="") as fh:
        for row in csv.DictReader(fh):
            meta = {}
            if row.get("new_seo_title"):
                meta[tkey] = row["new_seo_title"].strip()
            if row.get("new_meta_desc"):
                meta[dkey] = row["new_meta_desc"].strip()
            if not meta:
                continue
            ep = f"{base}/wp-json/wp/v2/{row['type']}s/{row['id']}"
            if not a.apply:
                print(f"DRY {ep} {meta}")
                continue
            r = s.post(ep, json={"meta": meta}, timeout=30)
            got = (r.json().get("meta") or {}) if r.ok else {}
            ok = r.ok and all(got.get(k) == v for k, v in meta.items())
            print(f"{'OK ' if ok else 'FAIL'} {r.status_code} {ep}")


if __name__ == "__main__":
    main()
