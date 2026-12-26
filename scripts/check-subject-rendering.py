"""After npm run build-static, run python scripts/check-subject-rendering.py.

Requires Python Playwright and its Chromium browser. Only the local build is served.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

BUILD = Path(__file__).resolve().parents[1] / "build"
SITE = "https://whimsylabs.ai"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def metadata(page):
    return page.evaluate("""() => ({
        language: document.documentElement.lang,
        titles: [...document.querySelectorAll('head title')].map(el => el.textContent),
        descriptions: [...document.querySelectorAll('meta[name=description]')].map(el => el.content),
        canonicals: [...document.querySelectorAll('link[rel=canonical]')].map(el => el.href),
        headings: [...document.querySelectorAll('h1')].map(el => el.textContent),
        alternates: [...document.querySelectorAll('link[hreflang]')].map(el => [el.hreflang,el.href])
    })""")


def check(browser, base):
    # Use an English browser even on localized pages to detect fallback to English.
    static, live = [
        browser.new_page(java_script_enabled=enabled, locale="en-US", reduced_motion="reduce")
        for enabled in (False, True)
    ]
    for page in (static, live):
        page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base + "/") else r.abort())
    errors = []
    live.on("pageerror", lambda error: errors.append(str(error)))
    for lang in ("en", "es", "jp", "fr", "de"):
        prefix = "" if lang == "en" else "/" + lang
        for subject in ("chemistry", "biology", "physics"):
            route = f"{prefix}/{subject}/"
            assert static.goto(base + route).status == 200, route
            initial = metadata(static)
            assert initial["language"] == ("ja" if lang == "jp" else lang), route
            assert initial["canonicals"] == [SITE + route], route
            for field in ("titles", "headings", "descriptions"):
                assert len(initial[field]) == 1 and initial[field][0].strip(), (route, field)
            if subject in ("chemistry", "physics"):
                lab = "titration" if subject == "chemistry" else "circuits"
                exercise = f"{prefix}/students/{lab}/#mini-lab"
                expect(static.locator(f".lab-hero a[href*='{lab}']")).to_have_attribute("href", exercise)

            assert live.goto(base + route).status == 200, route
            # Prove the subject's JS ran before testing the rendered head.
            tab = live.locator('[role=tab][id^=lab-tab-]').nth(1)
            expect(tab).to_have_attribute("tabindex", "-1")
            tab.press("Enter")
            expect(tab).to_have_attribute("aria-selected", "true")
            rendered = metadata(live)
            assert rendered == initial, (route, initial, rendered)
            assert not errors, (route, errors)
            print(route, "OK")


def main():
    handler = partial(QuietHandler, directory=str(BUILD))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as engine:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = engine.chromium.launch()
        try:
            check(browser, f"http://127.0.0.1:{server.server_port}")
        finally:
            browser.close()
            server.shutdown()


if __name__ == "__main__":
    main()
