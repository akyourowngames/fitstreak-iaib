"""Record the README demo GIFs from the running dev server.

Usage:
    npm run dev            # in another terminal, port 5173
    python scripts/gifs.py

Requires: playwright (Python) + Pillow. Uses CDP screencast for smooth frames.
"""

import asyncio
import base64
import io
import json
import os
import sys

from PIL import Image
from playwright.async_api import async_playwright

BASE = "http://localhost:5173"
OUT = "docs/gifs"
ONLY = set(sys.argv[1:])
os.makedirs(OUT, exist_ok=True)


async def seed_state(browser):
    """Load the fictional demo week once and reuse its localStorage payload."""
    page = await browser.new_page(viewport={"width": 1440, "height": 960})
    await page.goto(BASE, wait_until="networkidle")
    await page.get_by_role("button", name="Load demo week").click()
    await page.wait_for_timeout(700)
    state = await page.evaluate("() => localStorage.getItem('fitstreak.state.v1')")
    await page.close()
    return state


async def open_app(browser, state, width, height, mobile=False):
    ctx = await browser.new_context(
        viewport={"width": width, "height": height},
        is_mobile=mobile,
        has_touch=mobile,
        device_scale_factor=2 if mobile else 1,
    )
    await ctx.add_init_script(
        "localStorage.setItem('fitstreak.state.v1', " + json.dumps(state) + ");"
    )
    page = await ctx.new_page()
    await page.goto(BASE, wait_until="networkidle")
    # Freeze infinite marquee + caret blinking so the GIF only contains real interaction.
    await page.add_style_tag(
        content=".ticker-track{animation:none!important} *{caret-color:transparent!important}"
    )
    await page.evaluate("document.fonts.ready")
    await page.wait_for_timeout(600)
    return ctx, page


async def record(
    page,
    name,
    action,
    *,
    max_width=None,
    gif_width=880,
    colors=128,
    fps_cap=16,
    max_frames=110,
    tail=1.3,
):
    cdp = await page.context.new_cdp_session(page)
    frames = []
    tasks = set()

    async def on_frame(params):
        frames.append((params["metadata"]["timestamp"], params["data"]))
        try:
            await cdp.send("Page.screencastFrameAck", {"sessionId": params["sessionId"]})
        except Exception:
            pass

    def handler(params):
        task = asyncio.create_task(on_frame(params))
        tasks.add(task)
        task.add_done_callback(tasks.discard)

    cdp.on("Page.screencastFrame", handler)
    vw = page.viewport_size
    mw = min(vw["width"], max_width) if max_width else vw["width"]
    scale = mw / vw["width"]
    await cdp.send(
        "Page.startScreencast",
        {
            "format": "jpeg",
            "quality": 84,
            "maxWidth": mw,
            "maxHeight": int(vw["height"] * scale),
            "everyNthFrame": 1,
        },
    )
    await asyncio.sleep(0.35)
    await action()
    await asyncio.sleep(0.25)
    await cdp.send("Page.stopScreencast")
    if tasks:
        await asyncio.gather(*list(tasks), return_exceptions=True)
    await cdp.detach()

    if not frames:
        raise RuntimeError(f"no frames captured for {name}")

    # Keep at most fps_cap frames per second, then cap total frame count.
    selected = []
    last_t = None
    for i, (ts, _data) in enumerate(frames):
        if last_t is None or ts - last_t >= 1.0 / fps_cap:
            selected.append(i)
            last_t = ts
    if len(selected) > max_frames:
        step = len(selected) / max_frames
        picked = [selected[int(i * step)] for i in range(max_frames)]
        if picked[-1] != len(frames) - 1:
            picked[-1] = len(frames) - 1
        selected = sorted(set(picked))

    imgs, durations = [], []
    for k, idx in enumerate(selected):
        ts, data = frames[idx]
        im = Image.open(io.BytesIO(base64.b64decode(data))).convert("RGB")
        w, h = im.size
        if w != gif_width:
            im = im.resize((gif_width, round(h * gif_width / w)), Image.LANCZOS)
        imgs.append(
            im.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        )
        if k < len(selected) - 1:
            dt = frames[selected[k + 1]][0] - ts
        else:
            dt = tail
        durations.append(int(max(0.05, min(dt, 1.0)) * 1000))

    path = os.path.join(OUT, name)
    imgs[0].save(
        path,
        save_all=True,
        append_images=imgs[1:],
        duration=durations,
        loop=0,
        optimize=True,
    )
    size_mb = os.path.getsize(path) / (1024 * 1024)
    print(f"{name}: {len(imgs)} frames, {sum(durations) / 1000:.1f}s, {size_mb:.2f} MB, {imgs[0].size}")

    # Save the last frame as a quick visual check.
    last_frame_path = os.path.join(OUT, name.replace(".gif", "-last.png"))
    Image.open(io.BytesIO(base64.b64decode(frames[-1][1]))).save(last_frame_path)


async def act_add(page):
    log = page.locator("#log")
    await log.locator(".activity-chip", has_text="Cycle").click()
    await page.wait_for_timeout(320)
    await log.locator(".quick-chip", has_text="45").click()
    await page.wait_for_timeout(280)
    await log.locator(".energy-btn").nth(4).click()
    await page.wait_for_timeout(260)
    note = log.locator('input[type="text"]')
    await note.click()
    await note.press_sequentially("Evening ride with friends", delay=26)
    await page.wait_for_timeout(260)
    await log.get_by_role("button", name="Stamp it in").click()
    await page.wait_for_timeout(1900)


async def act_goal(page):
    log = page.locator("#log")
    await log.locator(".activity-chip", has_text="Yoga").click()
    await page.wait_for_timeout(300)
    await log.locator(".stepper input").fill("150")
    await page.wait_for_timeout(300)
    await log.locator(".energy-btn").nth(4).click()
    await page.wait_for_timeout(300)
    await log.get_by_role("button", name="Stamp it in").click()
    await page.wait_for_timeout(3400)


async def act_logbook(page):
    await page.locator("#history-activity-filter").select_option("walk")
    await page.wait_for_timeout(480)
    await page.get_by_role("button", name="Clear", exact=True).click()
    await page.wait_for_timeout(480)
    search = page.get_by_label("Search your logbook")
    await search.click()
    await search.press_sequentially("park", delay=70)
    await page.wait_for_timeout(520)
    await page.get_by_role("button", name="Clear", exact=True).click()
    await page.wait_for_timeout(480)
    await page.locator(".log-item").first.locator('button[aria-label^="Edit"]').click()
    await page.wait_for_timeout(520)
    modal = page.get_by_role("dialog")
    await modal.locator(".stepper input").fill("35")
    await page.wait_for_timeout(260)
    await modal.get_by_role("button", name="Save changes").click()
    await page.wait_for_timeout(900)
    await page.locator(".log-item").first.locator('button[aria-label^="Delete"]').click()
    await page.wait_for_timeout(520)
    await page.get_by_role("dialog").get_by_role("button", name="Tear it out").click()
    await page.wait_for_timeout(800)
    await page.get_by_role("button", name="Undo").click()
    await page.wait_for_timeout(900)


async def act_mobile(page):
    await page.wait_for_timeout(600)
    for _ in range(8):
        await page.evaluate("window.scrollBy({ top: 520, behavior: 'smooth' })")
        await page.wait_for_timeout(850)


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        state = await seed_state(browser)

        # 1. Log a move
        if not ONLY or "add-entry" in ONLY:
            ctx, page = await open_app(browser, state, 1440, 1000)
            await record(page, "add-entry.gif", lambda: act_add(page), gif_width=880)
            await ctx.close()

        # 2. Cross the weekly goal -> confetti + complete state
        if not ONLY or "goal-celebration" in ONLY:
            ctx, page = await open_app(browser, state, 1440, 1000)
            await record(
                page,
                "goal-celebration.gif",
                lambda: act_goal(page),
                gif_width=840,
                colors=96,
                max_frames=95,
                tail=1.6,
            )
            await ctx.close()

        # 3. Logbook filters, edit, delete + undo
        if not ONLY or "logbook" in ONLY:
            ctx, page = await open_app(browser, state, 1440, 900)
            await page.evaluate(
                """() => {
                    const el = document.getElementById('logbook');
                    const y = el.getBoundingClientRect().top + window.scrollY - 88;
                    window.scrollTo({ top: y, behavior: 'instant' });
                }"""
            )
            await page.wait_for_timeout(500)
            await record(page, "logbook.gif", lambda: act_logbook(page), gif_width=880, max_frames=120)
            await ctx.close()

        # 4. Mobile tour
        if not ONLY or "mobile-tour" in ONLY:
            ctx, page = await open_app(browser, state, 390, 844, mobile=True)
            await record(
                page,
                "mobile-tour.gif",
                lambda: act_mobile(page),
                max_width=780,
                gif_width=400,
                colors=64,
                fps_cap=10,
                max_frames=58,
                tail=1.2,
            )
            await ctx.close()

        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
