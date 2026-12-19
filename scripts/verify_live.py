from playwright.sync_api import sync_playwright, expect

URL = "https://akyourowngames.github.io/fitstreak-iaib/"

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1440, "height": 960})
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)

    page.goto(URL, wait_until="networkidle")
    page.wait_for_timeout(1200)
    expect(page.locator(".week-number")).to_have_text("0")
    page.get_by_role("button", name="Load demo week").click()
    page.wait_for_timeout(600)
    expect(page.locator(".week-number")).to_have_text("150")
    page.locator("#log .entry-form .activity-chip", has_text="Walk").click()
    page.locator("#log .entry-form .stepper input").fill("20")
    page.locator("#log .entry-form").get_by_role("button", name="Stamp it in").click()
    expect(page.locator(".week-number")).to_have_text("170")
    page.reload(wait_until="networkidle")
    expect(page.locator(".week-number")).to_have_text("170")
    expect(page.get_by_text("Notes to self")).to_be_visible()
    page.screenshot(path="docs/screenshots/live-verification.png", full_page=False)
    print("LIVE CHECK PASSED", "errors:", errors)
    browser.close()
