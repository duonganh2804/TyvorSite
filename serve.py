#!/usr/bin/env python3
"""Local static server for the TYVOR by Saolatek website."""
import http.server
import os
import socketserver
import sys
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent


class CloneHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path: str) -> str:
        parsed = urllib.parse.urlparse(path)
        clean_path = urllib.parse.unquote(parsed.path)
        # Map legacy .php utility pages to clean /<name>/index.html
        if clean_path.endswith(".php"):
            stem = clean_path.lstrip("/")[:-4]
            candidate = ROOT / stem / "index.html"
            if candidate.is_file():
                return str(candidate)
        # Map /shop/?page=2 -> /shop/page-2.html
        qs = urllib.parse.parse_qs(parsed.query)
        if "page" in qs and qs["page"][0].isdigit():
            rel = clean_path.strip("/")
            candidate = ROOT / rel / f"page-{qs['page'][0]}.html"
            if candidate.is_file():
                return str(candidate)
        # Default SimpleHTTPRequestHandler resolution (ignores query string)
        return super().translate_path(clean_path)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/storefront/carts"):
            body = b"[]"
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path in ("/rv-ack", "/subscribe.php"):
            self.send_response(204)
            self.end_headers()
            return
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(b"{}")

    def end_headers(self):
        if self.path.endswith((".glb", ".jpg", ".jpeg", ".png", ".webp", ".woff2")):
            self.send_header("Cache-Control", "public, max-age=86400")
        else:
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    with http.server.ThreadingHTTPServer(("127.0.0.1", port), CloneHandler) as httpd:
        print(f"Serving TYVOR by Saolatek site at http://127.0.0.1:{port}/", flush=True)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()