import asyncio
import json
from playwright.async_api import async_playwright

BASE = "http://localhost:5173"


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        # Seed a demo state once, reuse across pages
        seed = await browser.new_page(viewport={"width": 1440, "height": 960})
        await seed.goto(BASE, wait_until="networkidle")
        await seed.get_by_role("button", name="Load demo week").click()
        await seed.wait_for_timeout(800)
        state = await seed.evaluate("() => localStorage.getItem('fitstreak.state.v1')")
        await seed.close()

        async def shot(width, height, path, full=False, scroll=None, mobile=False):
            ctx = await browser.new_context(
                viewport={"width": width, "height": height},
                is_mobile=mobile,
                has_touch=mobile,
                device_scale_factor=2 if mobile else 1,
            )
            await ctx.add_init_script(
                f"localStorage.setItem('fitstreak.state.v1', {json.dumps(state)});"
            )
            page = await ctx.new_page()
            await page.goto(BASE, wait_until="networkidle")
            await page.wait_for_timeout(1300)
            if scroll:
                await page.locator(scroll).scroll_into_view_if_needed()
                await page.evaluate("window.scrollBy(0, -86)")
                await page.wait_for_timeout(500)
            await page.screenshot(path=path, full_page=full)
            await ctx.close()
            print("saved", path)

        await shot(1440, 960, "docs/screenshots/hero.png")
        await shot(1440, 960, "docs/screenshots/full-page.png", full=True)
        await shot(1440, 960, "docs/screenshots/logbook.png", scroll="#logbook")
        await shot(1440, 960, "docs/screenshots/extras.png", scroll="#extras")
        await shot(390, 844, "docs/screenshots/mobile-hero.png", mobile=True)
        await shot(390, 844, "docs/screenshots/mobile-full.png", full=True, mobile=True)

        await browser.close()


asyncio.run(main())
