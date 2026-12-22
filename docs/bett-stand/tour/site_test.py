"""Run against the built site. No real enquiries or external requests."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

base = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8796").rstrip("/")
out = Path(__file__).resolve().parents[1] / "preview"
out.mkdir(exist_ok=True)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(args=["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    page = browser.new_page(viewport={"width": 1440, "height": 980}, reduced_motion="reduce")
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url))
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/")
               and route.request.method == "GET" else route.abort())
    for prefix in ("", "/de", "/es", "/fr", "/jp"):
        for name, marker in (("bett", "sm72-intro"), ("bett-2026", "bett-hero-section")):
            path = f"{prefix}/{name}/"
            response = page.request.get(base + path)
            assert response.ok and marker in response.text(), path
            assert 'href="https://whimsylabs.ai' + path + '"' in response.text(), path

    page.goto(base + "/bett-2026/")
    page.wait_for_selector(".bett-hero-section")
    page.goto(base + "/bett/")
    page.wait_for_selector(".sm72-preview")
    page.screenshot(path=out / "guide-desktop.png")
    # The global page button styles must not flatten the two meeting choices.
    choices = page.locator(".sm72-choices button")
    assert choices.count() == 2
    assert choices.first.evaluate("el => parseFloat(getComputedStyle(el).paddingLeft)") >= 16
    choices.first.click()
    if page.locator('#meet [type="date"]').count():
        assert page.locator('#meet [type="date"]').get_attribute("max") == "2027-01-22"
        assert page.locator('#meet [type="time"]').get_attribute("step") == "900"
        choices.last.click()
        assert page.locator('#meet [type="time"]').get_attribute("step") == "1800"
        day = page.locator('#meet [type="date"]').bounding_box()
        time = page.locator('#meet [type="time"]').bounding_box()
        assert day["x"] + day["width"] < time["x"]
        page.locator("#meet").screenshot(path=out / "meeting.png")
    assert not any("/bett-stand/visit.html" in url for url in requests)
    frame = page.frame_locator(".sm72-modal iframe")
    for opener, target in [(".sm72-map", "#map"), ("#schools a", "#apply"), ("#safe a", "#apply")]:
        page.click(opener)
        frame.locator(target + "[open]").wait_for()
        if target == "#map":
            frame.locator("#zoom").click()
            frame.locator("figure.whole img").evaluate("img => img.decode()")
        else:
            assert frame.locator("#course").is_visible() == (opener == "#safe a")
        frame.locator(target + " .close").click()
        page.locator(".sm72-modal").wait_for(state="detached")
    assert not any(url.endswith("tour.js") for url in requests)
    page.click(".sm72-preview")
    frame.locator("body.ready #scene canvas").wait_for()
    page.screenshot(path=out / "tour-desktop.png")
    frame.locator('nav a[href="#safe"]').click()
    frame.locator('nav a[href="#safe"][aria-current]').wait_for()
    frame.locator("#guide").click()
    page.locator(".sm72-modal").wait_for(state="detached")
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(base + "/fr/bett/")
    page.wait_for_selector(".sm72-preview")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.screenshot(path=out / "guide-mobile.png")
    page.locator(".sm72-choices button").last.click()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.click(".sm72-intro .sm72-link")
    frame.locator("body.ready #scene canvas").wait_for()
    page.screenshot(path=out / "tour-mobile.png")
    page.keyboard.press("Escape")
    page.locator(".sm72-modal").wait_for(state="detached")
    assert not errors, errors
    browser.close()
    print("Bett routes, preview, map, form selection, 3D gate and mobile controls passed.")
