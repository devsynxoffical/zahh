"""Download a folder from the host over FTP(S) before any change. Read-only.

Usage: python scripts/ftp_backup.py [remote_path]   (default: lists the root)
       python scripts/ftp_backup.py /public_html/wp-content/themes
Saves to backups/YYYY-MM-DD/<path>. Tries explicit TLS first, plain FTP as fallback.
"""
import datetime
import ftplib
import os
import pathlib
import sys

from common import ROOT, load_env


def connect():
    load_env()
    host, port = os.environ["FTP_HOST"], int(os.environ.get("FTP_PORT", 21))
    user, pw = os.environ["FTP_USER"], os.environ["FTP_PASS"]
    try:
        f = ftplib.FTP_TLS()
        f.connect(host, port, timeout=30)
        f.login(user, pw)
        f.prot_p()
        print("connected (FTPS)")
    except ftplib.all_errors as e:
        print(f"FTPS failed ({e}); falling back to plain FTP")
        f = ftplib.FTP()
        f.connect(host, port, timeout=30)
        f.login(user, pw)
    return f


def mirror(f, remote, local):
    local.mkdir(parents=True, exist_ok=True)
    for name, facts in f.mlsd(remote):
        if name in (".", ".."):
            continue
        rpath = f"{remote.rstrip('/')}/{name}"
        if facts.get("type") == "dir":
            mirror(f, rpath, local / name)
        elif facts.get("type") == "file":
            with open(local / name, "wb") as fh:
                f.retrbinary(f"RETR {rpath}", fh.write)
            print(rpath)


def main():
    f = connect()
    if len(sys.argv) < 2:
        for name, facts in f.mlsd("/"):
            print(facts.get("type"), name)
        return
    remote = sys.argv[1]
    dest = ROOT / "backups" / str(datetime.date.today()) / remote.strip("/")
    mirror(f, remote, pathlib.Path(dest))
    f.quit()
    print(f"saved to {dest}")


if __name__ == "__main__":
    main()
