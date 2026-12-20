"""Check only the local preview. Requires playwright, Chromium and a local axe-core JS file."""
import argparse
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--port", type=int, default=4219)
parser.add_argument("--axe", required=True)
args = parser.parse_args()
base = f"http://127.0.0.1:{args.port}"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path="/usr/bin/chromium")
    page = browser.new_page(reduced_motion="reduce")
    page.route("**/*", lambda route: route.continue_() if (
        route.request.url.startswith(base + "/") and route.request.method == "GET"
    ) else route.abort())
    for path, status in [("/contato", 200), ("/rota-ausente-07", 404)]:
        response = page.goto(base + path, wait_until="networkidle")
        assert response and response.status == status
        if path == "/contato":
            page.locator("form button[type=submit]").first.click()
            page.locator("#erro-nome").wait_for()
            assert page.locator('[id^="erro-"]:visible').count() >= 4
        else:
            page.get_by_text("LeFul · 404").wait_for()
        page.add_script_tag(path=args.axe)
        for width in [1440, 768, 390, 320]:
            page.set_viewport_size({"width": width, "height": 900})
            issues = page.evaluate("""async () => {
                await document.fonts.ready
                const result = await axe.run({runOnly: ['color-contrast']})
                return result.violations.flatMap(rule => rule.nodes.map(node => node.target))
            }""")
            assert not issues, (path, width, issues)
            print(path, width, "OK")
    browser.close()
