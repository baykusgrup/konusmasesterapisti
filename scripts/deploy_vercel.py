#!/usr/bin/env python3
"""Deploy the current git-tracked files to Vercel via the file-upload API.

Mirrors what `vercel --prod` does: uploads source files and lets Vercel build
the Next.js project server-side.

Usage:
  VERCEL_TOKEN=... python3 scripts/deploy_vercel.py

Optional:
  VERCEL_PROJECT  project name (default: konusmasesterapisti)
  VERCEL_SCOPE    teamId / scope slug
"""
import base64
import json
import os
import subprocess
import sys
import time
import urllib.request
import urllib.error

TOKEN = os.environ.get("VERCEL_TOKEN")
if not TOKEN:
    print("Set VERCEL_TOKEN env var")
    sys.exit(1)

PROJECT = os.environ.get("VERCEL_PROJECT", "konusmasesterapisti")
SCOPE = os.environ.get("VERCEL_SCOPE")  # optional teamId/scope
API = "https://api.vercel.com"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# List of tracked files (matches the pushed repository, no node_modules/.next)
files = subprocess.check_output(["git", "ls-files"], cwd=ROOT, text=True).split()
payload_files = []
for rel in files:
    full = os.path.join(ROOT, rel)
    if not os.path.isfile(full):
        continue
    with open(full, "rb") as f:
        raw = f.read()
    payload_files.append(
        {"file": "/" + rel, "encoding": "base64", "data": base64.b64encode(raw).decode()}
    )

print(f"Uploading {len(payload_files)} files to project '{PROJECT}'...")

body = {
    "name": PROJECT,
    "project": PROJECT,
    "target": "production",
    "projectSettings": {
        "framework": "nextjs",
        "buildCommand": "next build",
        "installCommand": "npm install",
        "outputDirectory": None,
    },
    "files": payload_files,
}

query = ""
if SCOPE:
    query = "?teamId=" + SCOPE
    url = f"{API}/v13/deployments{query}"
else:
    url = f"{API}/v13/deployments"

req = urllib.request.Request(
    url,
    data=json.dumps(body).encode(),
    method="POST",
    headers={
        "Authorization": f"Bearer {TOKEN}",
        "Content-Type": "application/json",
    },
)

try:
    with urllib.request.urlopen(req, timeout=300) as r:
        resp = json.load(r)
except urllib.error.HTTPError as e:
    print("HTTP", e.code)
    print(e.read().decode()[:2000])
    sys.exit(1)

dep_id = resp.get("id") or resp.get("deployment", {}).get("id")
url_name = resp.get("url")
print("Deployment created:", dep_id)
print("URL:", url_name)

# poll until READY
state = None
for _ in range(120):
    time.sleep(5)
    u = f"{API}/v13/deployments/{dep_id}" + (f"?teamId={SCOPE}" if SCOPE else "")
    rq = urllib.request.Request(
        u, headers={"Authorization": f"Bearer {TOKEN}"}
    )
    with urllib.request.urlopen(rq, timeout=60) as r:
        d = json.load(r)
    state = d.get("readyState") or d.get("state")
    alias = d.get("alias") or []
    print(f"  state={state} alias={alias}")
    if state in ("READY", "ERROR", "CANCELED"):
        break

print("FINAL STATE:", state)
if state == "READY":
    prod = d.get("aliasDomain") or (d.get("alias") or [None])[0]
    print("Production alias:", prod)
    print("Deployment url:", d.get("url"))
