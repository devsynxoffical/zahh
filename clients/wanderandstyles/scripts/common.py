"""Shared helpers: .env loading and WordPress REST session."""
import os
import pathlib

import requests

ROOT = pathlib.Path(__file__).resolve().parent.parent


def load_env():
    env_file = ROOT / ".env"
    if env_file.exists():
        for line in env_file.read_text().splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip())


def wp_session():
    load_env()
    s = requests.Session()
    s.headers["User-Agent"] = "seo-pipeline/1.0"
    user, pw = os.environ.get("WP_USER"), os.environ.get("WP_APP_PASSWORD")
    if user and pw:
        s.auth = (user, pw)
    return s, os.environ.get("WP_URL", "https://wanderandstyles.com").rstrip("/")


def wp_get_all(session, base, endpoint, params=None):
    """Page through a WP REST collection (posts, pages, categories...)."""
    params = dict(params or {}, per_page=100)
    page, out = 1, []
    while True:
        params["page"] = page
        r = session.get(f"{base}/wp-json/wp/v2/{endpoint}", params=params, timeout=30)
        if r.status_code == 400 and page > 1:
            break
        r.raise_for_status()
        batch = r.json()
        out.extend(batch)
        if page >= int(r.headers.get("X-WP-TotalPages", 1)):
            break
        page += 1
    return out
