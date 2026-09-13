"""Try GitHub wiki bootstrap via requests with gh token."""
import json
import subprocess
import sys

try:
    import requests
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests", "-q"])
    import requests

TOKEN = subprocess.check_output(["gh", "auth", "token"], text=True).strip()
HEADERS = {
    "Authorization": f"Bearer {TOKEN}",
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
}

repos = [
    ("generalexchange", "RobberBaron"),
    ("generalexchange", "FloppyDisk"),
]

results = {}
for owner, repo in repos:
    key = f"{owner}/{repo}"
    results[key] = {}
    endpoints = [
        ("POST", f"https://api.github.com/repos/{owner}/{repo}/wiki/pages", {"title": "Home", "body": "# Home\n\nBootstrap."}),
        ("PUT", f"https://api.github.com/repos/{owner}/{repo}/wiki/pages/Home", {"title": "Home", "body": "# Home\n\nBootstrap.", "format": "markdown"}),
        ("POST", f"https://github.com/{owner}/{repo}/wiki/_pages", None),
    ]
    for method, url, payload in endpoints:
        try:
            if method == "POST" and "github.com" in url and "api." not in url:
                r = requests.post(url, headers={**HEADERS, "Content-Type": "application/x-www-form-urlencoded"}, data={"page[name]": "Home", "page[body]": "# Home\n\nBootstrap."}, timeout=30)
            elif method == "POST":
                r = requests.post(url, headers=HEADERS, json=payload, timeout=30)
            else:
                r = requests.put(url, headers=HEADERS, json=payload, timeout=30)
            results[key][url] = {"status": r.status_code, "body": r.text[:300]}
        except Exception as e:
            results[key][url] = {"error": str(e)}

print(json.dumps(results, indent=2))
