"""Export the four phone mockups with Python Playwright and local Chromium."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from struct import unpack
from threading import Thread

from playwright.sync_api import sync_playwright

STUDY = Path(__file__).resolve().parent
ROOT = STUDY.parents[2]
WIDTH, HEIGHT = 390, 844
SCREENS = {"city": "index", "jacket": "jacket", "evidence": "evidence", "comparison": "comparison"}


def capture(browser, base_url, scale):
    context = browser.new_context(viewport={"width": WIDTH, "height": HEIGHT},
                                  device_scale_factor=scale, has_touch=True, is_mobile=True)
    for name, page_name in SCREENS.items():
        page = context.new_page()
        page.goto(f"{base_url}/{page_name}.html")
        page.evaluate("document.fonts.ready")
        page.evaluate("Promise.all([...document.images].map(image => image.decode()))")
        size = page.evaluate("() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]")
        if size != [WIDTH, HEIGHT]:
            raise ValueError(f"{page_name} overflows the phone viewport ({size})")
        target = STUDY / "exports" / f"{name}@{scale}x.png"
        png = page.screenshot(path=target, animations="disabled", scale="device")
        if unpack(">II", png[16:24]) != (WIDTH * scale, HEIGHT * scale):
            raise ValueError(f"Unexpected pixel dimensions for {target.name}")
        print(target.name)
        page.close()
    context.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chromium", default=which("chromium"), help="Chromium executable path")
    args = parser.parse_args()
    (STUDY / "exports").mkdir(exist_ok=True)
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as playwright:
        Thread(target=server.serve_forever, daemon=True).start()
        base_url = f"http://127.0.0.1:{server.server_port}/{STUDY.relative_to(ROOT).as_posix()}"
        browser = playwright.chromium.launch(executable_path=args.chromium)
        for scale in (1, 3):
            capture(browser, base_url, scale)
        browser.close()
        server.shutdown()


if __name__ == "__main__":
    main()
