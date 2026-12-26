"""Run python scripts/check-rendered-metadata.py after npm run build-static.

Requires Python Playwright and Chromium. Checks every HTML document, including
noindex previews and redirect stubs, without sending requests to external sites.
"""
import asyncio
import json
from collections import Counter
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.async_api import async_playwright

BUILD = Path(__file__).resolve().parents[1] / "build"
SITE = "https://whimsylabs.ai"
LOCALES = {"en": "en_GB", "es": "es_ES", "fr": "fr_FR", "de": "de_DE", "jp": "ja_JP"}


class LocalHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "public, max-age=3600")
        self.send_header("Content-Security-Policy",
                         "default-src 'self' 'unsafe-inline'; img-src data:; font-src data:; "
                         "media-src 'none'; frame-src 'none'; connect-src 'self'")
        super().end_headers()


# Parse the original HTML and the live DOM with the same browser. Keep arrays
# so that even a second identical tag fails the comparison.
READ_HEAD = """source => {
    const doc = source ? new DOMParser().parseFromString(source, 'text/html') : document;
    const tags = {lang: [doc.documentElement.lang]};
    for (const el of doc.head.querySelectorAll(
        'title, meta[name], meta[property], link[rel=canonical], link[hreflang], script[type="application/ld+json"]'
    )) {
        let key = el.localName, value = el.textContent;
        if (key === 'meta') {
            key = (el.name || el.getAttribute('property')).toLowerCase();
            value = el.content;
            if (el.getAttributeNames().some(attr => !['name','property','content','data-rh'].includes(attr))) {
                throw Error('Unexpected metadata attribute on ' + key);
            }
        } else if (key === 'link') {
            key = el.hreflang ? 'alternate:' + el.hreflang : 'canonical';
            value = el.getAttribute('href');
        }
        (tags[key] ??= []).push(value);
    }
    return tags;
}"""


def one(tags, key):
    values = tags.get(key, [])
    if len(values) != 1 or not values[0].strip():
        raise ValueError(f"Expected one non-empty {key}, found {values}")
    return values[0]


def require(condition, message):
    if not condition:
        raise ValueError(message)


def validate(route, head, app):
    for key in head:
        if key != "script":
            require(len(head[key]) == 1, f"Duplicate {key}")
    for script in head.get("script", []):
        json.loads(script)
    one(head, "title")
    noindex = "noindex" in one(head, "robots").lower()
    if not app:
        require(noindex, "Unexpected indexable page without a generated route")
        if route == "/404.html":
            return "404"
        canonical = one(head, "canonical")
        target = urlsplit(canonical).path
        require(canonical == SITE + target and (BUILD / target.strip("/") / "index.html").is_file(),
                f"Invalid canonical target {canonical}")
        return "preview" if route == "/bett-stand/visit.html" else "redirect"

    code = route.split("/")[1]
    locale = LOCALES.get(code, "en_GB")
    lang = locale.split("_")[0]
    require(one(head, "lang") == lang and one(head, "og:locale") == locale, "Wrong locale")
    require(noindex == (route == "/industrial-v2/"), "Unexpected robots setting")
    for key in ("description", "og:title", "og:description", "twitter:title", "twitter:description"):
        one(head, key)
    for key in ("canonical", "og:url", "alternate:" + lang):
        require(one(head, key) == SITE + route, f"Wrong {key}")
    one(head, "alternate:x-default")
    require(head.get("script"), "Missing JSON-LD")
    return code if code in LOCALES else "en"


async def check(browser, base, files):
    context = await browser.new_context(locale="en-US", reduced_motion="reduce", service_workers="block")
    pending = iter(files)
    counts = Counter()
    failures = []
    alternates = {}

    async def worker():
        page = await context.new_page()
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        for file in pending:
            route = "/" + file.relative_to(BUILD).as_posix().removesuffix("index.html")
            html = file.read_text(encoding="utf-8-sig")
            app = "window.__INITIAL_ROUTE__" in html
            errors.clear()
            try:
                initial = await page.evaluate(READ_HEAD, html.split("</head>")[0] + "</head>")
                kind = validate(route, initial, app)
                if kind == "redirect":
                    target = urlsplit(one(initial, "canonical")).path
                    require(f'url={target}"' in html, "Redirect disagrees with canonical")
                else:
                    response = await page.goto(base + route)
                    require(response.status == 200 and page.url == base + route, "Unexpected navigation")
                    if app:
                        await page.wait_for_function(
                            "performance.getEntriesByName('whimsylabs:hydrated').length > 0", timeout=10000
                        )
                        # Helmet normally schedules its client writes on the next frame.
                        await page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
                    after = await page.evaluate(READ_HEAD)
                    changed = [k for k in initial.keys() | after.keys() if initial.get(k) != after.get(k)]
                    require(not changed, f"Changed after rendering: {changed}")
                    require(not errors, f"Page errors: {errors[:2]}")
                    if app:
                        alternates[SITE + route] = {k: v for k, v in initial.items() if k.startswith("alternate:")}
                counts[kind] += 1
            except Exception as exc:
                failures.append(f"{route} {exc}")

    await asyncio.gather(*(worker() for _ in range(4)))
    await context.close()
    for url, links in alternates.items():
        for (target,) in links.values():
            if alternates.get(target) != links:
                failures.append(f"{url} inconsistent alternate {target}")
    print(f"Checked {len(files)} HTML files. Passed by language and page type: {dict(counts)}")
    if failures:
        raise SystemExit("\n".join(failures))


async def main():
    files = sorted(BUILD.rglob("*.html"))
    require((BUILD / "index.html").exists(), "Run npm run build-static first")
    handler = partial(LocalHandler, directory=str(BUILD))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            async with async_playwright() as engine:
                browser = await engine.chromium.launch()
                await check(browser, f"http://127.0.0.1:{server.server_port}", files)
                await browser.close()
        finally:
            server.shutdown()


if __name__ == "__main__":
    asyncio.run(main())
