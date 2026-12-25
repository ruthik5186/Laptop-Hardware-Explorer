"""Run from any directory with Python Playwright and Chromium installed."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[2]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def tab_to(page, target, limit=170):
    for _ in range(limit):
        if target.evaluate("element => element === document.activeElement"):
            return
        page.keyboard.press("Tab")
    raise AssertionError(f"Unreachable by Tab: {target}")


def activate(page, target, key="Enter"):
    tab_to(page, target)
    page.keyboard.press(key)


def exercise(page, url, width):
    page.set_viewport_size({"width": width, "height": 800})
    page.goto(url)
    expect(page.get_by_role("heading", name="Working memory", exact=True)).to_be_visible()
    activate(page, page.get_by_role("link", name="Skip to content"))
    expect(page.locator("main")).to_be_focused()

    search = page.get_by_role("searchbox", name="Search components")
    tab_to(page, search)
    page.keyboard.type("no-match")
    expect(page.get_by_role("status")).to_have_text("No matching components.")
    activate(page, page.get_by_role("button", name="Clear search"), "Space")
    expect(search).to_be_focused()
    page.keyboard.type("hard drive")
    activate(page, page.locator("#matches").get_by_role("link", name="Hard drive", exact=True))
    expect(page.get_by_role("heading", level=1)).to_have_text("Hard drive")
    expect(page.get_by_role("heading", level=1)).to_be_focused()

    activate(page, page.get_by_role("button", name="3D study"), "Space")
    expect(page.get_by_role("status")).to_contain_text("3D study unavailable")
    expect(page.get_by_role("button", name="3D study")).to_be_focused()
    activate(page, page.get_by_role("button", name="List", exact=True))
    expect(page.get_by_role("button", name="List", exact=True)).to_have_attribute("aria-pressed", "true")
    activate(page, page.get_by_role("link", name="Explore", exact=True))
    activate(page, page.get_by_role("link", name="Open memory-read lesson"))
    activate(page, page.get_by_role("button", name="Fetch from RAM"))
    expect(page.locator("#step")).to_have_text("Step 2 · select")
    activate(page, page.get_by_role("button", name="Engineering"), "Space")
    expect(page.get_by_role("button", name="Engineering")).to_be_focused()
    expect(page.locator("#step")).to_have_text("Step 2 · select")
    activate(page, page.get_by_role("link", name="D10", exact=True))
    expect(page.get_by_role("heading", level=1)).to_contain_text("D10")
    activate(page, page.get_by_role("button", name="Beginner"))
    activate(page, page.get_by_role("link", name="Return to previous view"))
    expect(page.get_by_role("link", name="D10", exact=True)).to_be_focused()
    expect(page.get_by_role("button", name="Beginner")).to_have_attribute("aria-pressed", "true")
    activate(page, page.get_by_role("button", name="Engineering"))
    expect(page.get_by_role("button", name="Engineering")).to_have_attribute("aria-pressed", "true")
    activate(page, page.get_by_role("button", name="Precharged bank"))
    expect(page.locator("#step")).to_have_text("Step 3 · activate")
    activate(page, page.get_by_role("button", name="Play", exact=True))
    expect(page.get_by_role("button", name="Pause")).to_be_focused()
    page.keyboard.press("Space")
    expect(page.locator("#step")).to_have_text("Step 3 · activate")
    activate(page, page.get_by_role("button", name="Back one step"))
    expect(page.locator("#step")).to_have_text("Step 2 · select")
    activate(page, page.get_by_role("button", name="Row hit"))
    activate(page, page.get_by_role("button", name="Next step"))
    activate(page, page.get_by_role("button", name="Reveal answer"))
    expect(page.locator("#answer")).to_be_visible()
    activate(page, page.get_by_role("button", name="Beginner"))
    expect(page.locator("#answer")).to_have_text("The processor can find a nearby copy in its cache.")
    activate(page, page.get_by_role("button", name="Reset lesson"))
    expect(page.locator("#step")).to_have_text("Step 1 · load")
    expect(page.locator("#answer")).to_have_count(0)

    activate(page, page.get_by_role("link", name="Lessons", exact=True))
    activate(page, page.get_by_role("link", name="From power button to Windows"))
    activate(page, page.get_by_role("button", name="Play", exact=True))
    expect(page.locator("#step")).to_have_text("Step 2 · choose")
    expect(page.get_by_role("button", name="Play", exact=True)).to_have_count(0)
    activate(page, page.get_by_role("button", name="Find no usable option"))
    expect(page.locator("#step")).to_have_text("Step 3 · halt")
    activate(page, page.get_by_role("link", name="Lessons", exact=True))
    activate(page, page.get_by_role("link", name="Why can a spinning fan leave a laptop hot?"))
    activate(page, page.get_by_role("button", name="Use normal contact"))
    activate(page, page.get_by_role("button", name="Simulate blocked airflow"))
    expect(page.locator("#step")).to_have_text("Step 3 · restrict")
    activate(page, page.get_by_role("button", name="Continue"))
    expect(page.locator("#step")).to_have_text("Step 4 · compare")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    print(f"{width}px: keyboard selection, fallback, modes, source return, three lessons, reset and layout passed")


if __name__ == "__main__":
    handler = partial(QuietHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f"http://127.0.0.1:{server.server_port}/design/prototype/"
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=which("chromium"))
            for width in (1366, 360):
                page = browser.new_page(reduced_motion="reduce")
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                exercise(page, url, width)
                assert not errors, errors
                page.close()
        server.shutdown()
