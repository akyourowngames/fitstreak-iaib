import re
from playwright.sync_api import sync_playwright, expect

BASE = "http://localhost:5173"
results = []


def ok(name):
    results.append(name)
    print(f"PASS  {name}")


with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context(viewport={"width": 1440, "height": 960})
    page = context.new_page()
    console_errors = []
    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
    page.on("pageerror", lambda exc: console_errors.append(str(exc)))

    page.goto(BASE, wait_until="networkidle")
    today = page.evaluate(
        """() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }"""
    )

    # F5: empty dashboard + goal
    expect(page.locator(".week-number")).to_have_text("0")
    expect(page.locator('[role="progressbar"]')).to_be_visible()
    ok("empty dashboard renders with progress bar")

    # F1: validation - blank fields
    form = page.locator("#log .entry-form")
    form.get_by_role("button", name="Stamp it in").click()
    expect(page.get_by_text("Choose the activity you did.")).to_be_visible()
    expect(page.get_by_text("Add how many minutes you moved.")).to_be_visible()
    ok("F1 blank activity + minutes rejected")

    form.locator(".stepper input").fill("-5")
    form.locator(".activity-chip", has_text="Walk").click()
    form.get_by_role("button", name="Stamp it in").click()
    expect(page.get_by_text("Minutes must be more than zero.")).to_be_visible()
    ok("F1 negative minutes rejected")

    form.locator('input[type="date"]').fill("2027-01-01")
    form.locator(".stepper input").fill("30")
    form.get_by_role("button", name="Stamp it in").click()
    expect(page.get_by_text("That date hasn’t happened yet — pick today or earlier.")).to_be_visible()
    ok("F1 future date rejected")

    form.locator('input[type="date"]').fill(today)
    form.locator(".stepper input").fill("2000")
    form.get_by_role("button", name="Stamp it in").click()
    expect(page.get_by_text("Sweat math: a day only has 1,440 minutes.")).to_be_visible()
    ok("F1 impossible minutes rejected")

    # F1/F2: add valid entries
    form.locator(".stepper input").fill("30")
    form.locator(".energy-btn").nth(3).click()
    form.locator('input[type="text"]').fill("Test walk in the park")
    form.get_by_role("button", name="Stamp it in").click()
    expect(page.get_by_text("Stamped: 30 min of Walk")).to_be_visible()
    expect(page.locator(".week-number")).to_have_text("30")
    expect(page.locator(".log-item", has_text="Test walk in the park")).to_be_visible()
    ok("F2 entry saved, dashboard updates, history shows it")

    yesterday = page.evaluate(
        """() => { const d = new Date(); d.setDate(d.getDate()-1); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` }"""
    )
    form.locator('input[type="date"]').fill(yesterday)
    form.locator(".activity-chip", has_text="Run").click()
    form.locator(".stepper input").fill("15")
    form.locator(".energy-btn").nth(1).click()
    form.get_by_role("button", name="Stamp it in").click()
    expect(page.locator(".week-number")).to_have_text("45")
    ok("F1/F2 second entry added (different day + activity)")

    expect(page.locator(".field-error")).to_have_count(0)
    ok("errors clear after valid submit")

    # F3: edit
    walk_item = page.locator(".log-item", has_text="Test walk in the park")
    walk_item.locator('button[aria-label^="Edit"]').click()
    dialog = page.get_by_role("dialog")
    expect(dialog).to_be_visible()
    dialog.locator(".stepper input").fill("40")
    dialog.get_by_role("button", name="Save changes").click()
    expect(page.locator(".week-number")).to_have_text("55")
    expect(
        page.locator(".log-item", has_text="Test walk in the park").locator(".log-minutes")
    ).to_have_text("40 min")
    ok("F3 edit updates totals and history immediately")

    # F3: delete + undo
    run_item = page.locator(".log-item", has_text="Run").first
    run_item.locator('button[aria-label^="Delete"]').click()
    confirm = page.get_by_role("dialog")
    expect(confirm.get_by_text("Tear this page out?")).to_be_visible()
    confirm.get_by_role("button", name="Tear it out").click()
    expect(page.locator(".week-number")).to_have_text("40")
    expect(page.get_by_text("Entry torn out of the logbook.")).to_be_visible()
    page.get_by_role("button", name="Undo").click()
    expect(page.locator(".week-number")).to_have_text("55")
    ok("F3 delete + undo work, dashboard recalculates")

    # F4: search + filters
    search = page.get_by_label("Search your logbook")
    search.fill("park")
    expect(page.locator(".log-item")).to_have_count(1)
    search.fill("")
    page.locator("#history-activity-filter").select_option("run")
    expect(page.locator(".log-item")).to_have_count(1)
    expect(page.locator(".log-item").first).to_contain_text("Run")
    page.locator("#history-activity-filter").select_option("all")
    page.get_by_label("From date").fill("2030-01-01")
    expect(page.locator(".log-item")).to_have_count(0)
    expect(page.get_by_text("Nothing matches those filters")).to_be_visible()
    page.get_by_label("From date").fill(today)
    expect(page.locator(".log-item")).to_have_count(1)
    page.get_by_role("button", name="Clear").click()
    expect(page.locator(".log-item")).to_have_count(2)
    ok("F4 search, activity filter, date range + clear work")

    # F5: goal editing
    page.locator(".goal-chip").click()
    dialog = page.get_by_role("dialog")
    dialog.locator(".goal-preset").nth(0).click()
    dialog.get_by_role("button", name="Save goal").click()
    expect(page.locator(".week-goal")).to_contain_text("150")
    expect(page.get_by_text("You're 95 minutes short of this week's goal.")).to_be_visible()
    ok("F5 goal edit updates target and shortfall alert")

    # F6: goal crossing celebration
    form.locator(".activity-chip", has_text="Walk").click()
    form.locator(".stepper input").fill("100")
    form.locator(".energy-btn").nth(4).click()
    form.get_by_role("button", name="Stamp it in").click()
    expect(page.locator(".week-number")).to_have_text("155")
    expect(page.get_by_text("Weekly goal smashed")).to_be_visible()
    expect(page.locator(".confetti")).to_be_visible()
    expect(page.get_by_role("heading", name="Weekly goal complete", exact=True)).to_be_visible()
    ok("F6 goal-hit alert + confetti + progress complete")

    # F6: date-based inactivity alert switches with data
    today_group = page.locator(".log-group").filter(has_text="Today")
    while today_group.locator(".log-item").count() > 0:
        today_group.locator(".log-item").first.locator('button[aria-label^="Delete"]').click()
        page.get_by_role("dialog").get_by_role("button", name="Tear it out").click()
        page.wait_for_timeout(180)
    expect(page.get_by_text("Rest day, huh?")).to_be_visible()
    ok("F6 date-based inactivity-style alert switches with data")

    # F2: persistence
    page.reload(wait_until="networkidle")
    expect(page.locator(".week-number")).to_have_text("15")
    expect(page.locator(".log-item", has_text="Run")).to_have_count(1)
    ok("F2 data persists across refresh")

    # bonus: timer prefill
    timer = page.locator(".timer-card")
    timer.get_by_role("button", name="Start").click()
    page.wait_for_timeout(1600)
    timer.get_by_role("button", name="Pause").click()
    expect(timer.locator(".timer-display")).not_to_have_text("00:00")
    timer.get_by_role("button", name="Finish & log").click()
    expect(page.get_by_text("Timer stopped at ~1 min of Walk")).to_be_visible()
    expect(form.locator(".stepper input")).to_have_value("1")
    form.get_by_role("button", name="Stamp timer result").click()
    expect(page.locator(".week-number")).to_have_text("16")
    ok("bonus timer pre-fills and logs the form")

    # bonus: demo data
    page.get_by_role("button", name="Add demo week").click()
    page.get_by_role("dialog").get_by_role("button", name="Add demo week").click()
    expect(page.get_by_text("Demo week loaded")).to_be_visible()
    ok("demo data loader works with confirmation")

    # mobile
    mobile = browser.new_context(
        viewport={"width": 390, "height": 844},
        is_mobile=True,
        has_touch=True,
        device_scale_factor=2,
    )
    mpage = mobile.new_page()
    merrors = []
    mpage.on("pageerror", lambda exc: merrors.append(str(exc)))
    mpage.goto(BASE, wait_until="networkidle")
    overflow = mpage.evaluate("() => document.documentElement.scrollWidth - window.innerWidth")
    assert overflow <= 1, f"horizontal overflow: {overflow}"
    expect(mpage.locator(".topbar")).to_be_visible()
    mpage.locator(".topbar-cta").click()
    mpage.wait_for_timeout(1300)
    expect(mpage.locator("#log")).to_be_in_viewport()
    mpage.locator(".progress-head .btn").click()
    expect(mpage.get_by_role("dialog")).to_be_visible()
    mpage.get_by_role("button", name="Close dialog").click()
    mpage.screenshot(path="docs/screenshots/05-mobile-full.png", full_page=True)
    ok("mobile: no horizontal overflow, log CTA + goal modal work")

    # escape closes modal
    page.locator(".goal-chip").click()
    page.keyboard.press("Escape")
    expect(page.get_by_role("dialog")).to_have_count(0)
    ok("modal closes with Escape")

    if console_errors or merrors:
        print("CONSOLE ERRORS:", console_errors, merrors)
        raise SystemExit(1)

    print(f"\nALL {len(results)} CHECKS PASSED")
    browser.close()
