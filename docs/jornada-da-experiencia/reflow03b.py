"""Check the selected hand, dialog focus and reflow in both layouts on the live route."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
    p = browser.new_page(reduced_motion="reduce")
    p.goto(os.getenv("JOURNEY_URL", "http://127.0.0.1:4173/jornada-da-experiencia"),wait_until="domcontentloaded")
    def btn(name):
        return p.get_by_role("button", name=name, exact=True)
    for name in ["Iniciar jornada","Configurar missão","Ver briefing","Entrar na arena","Lançar dado","Definir estratégia"]:
        btn(name).click()
    p.locator(".je-play select").first.select_option("INT-03")
    for code in ["ACE-06", "VAL-10"]:
        p.locator(".je-card > button:first-child").filter(has_text=code).click()
    def check():
        assert p.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth &&
            [...document.querySelectorAll('.je-game,.je-hand,.je-plan,dialog[open],.je-card button')].every(e=>e.scrollWidth<=e.clientWidth+1)""")
    for width,height in [(1440,900),(1024,768),(768,1024),(390,844),(320,720)]:
        p.set_viewport_size(dict(width=width,height=height))
        for immersive in [True, False]:
            btn("Focar na arena").click()
            assert btn("Focar na arena").get_attribute("aria-pressed")==str(immersive).lower()
            assert p.locator(".je-card [aria-pressed=true]").count()==2
            assert p.locator(".je-play select").first.input_value()=="INT-03"
            check()
            p.locator(".je-plan button").first.click()
            p.locator("dialog").wait_for()
            check()
            p.keyboard.press("Escape")
            p.locator("dialog").wait_for(state="hidden")
            assert p.locator(".je-plan button").first.evaluate("e=>e===document.activeElement")
            assert p.locator("nav.navbar").is_visible()!=immersive
            print(width,immersive,"OK")
    btn("Focar na arena").click()
    btn("Portal").click()
    assert p.locator("nav.navbar").is_visible()
    btn("Continuar partida").click()
    assert p.locator(".je-card [aria-pressed=true]").count()==2
    browser.close()
