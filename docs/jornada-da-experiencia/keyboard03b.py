"""Run a keyboard-only smoke test with Playwright and a fresh Chromium profile."""
from playwright.sync_api import sync_playwright
import os

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    p=browser.new_page(reduced_motion='reduce', viewport={'width':1280,'height':800})
    p.goto(os.getenv('JOURNEY_URL','http://127.0.0.1:4173/jornada-da-experiencia'),wait_until='domcontentloaded')
    def tab(target):
        target.wait_for()
        for _ in range(60):
            if target.evaluate('el=>el===document.activeElement'):
                assert target.evaluate("el=>el.matches(':focus-visible')")
                return
            p.keyboard.press('Tab')
        raise AssertionError(target)
    def press(name):
        target=p.get_by_role('button',name=name,exact=True)
        tab(target)
        p.keyboard.press('Enter')
        print(name)
    p.wait_for_function('()=>document.querySelector(".je-hero button:enabled") !== null')
    press('Tutorial')
    for _ in range(4):press('Próximo')
    press('Concluir')
    assert p.get_by_role('button',name='Tutorial',exact=True).evaluate('el=>el===document.activeElement')
    press('Manual')
    p.locator('dialog').wait_for()
    p.keyboard.press('Escape')
    p.locator('dialog').wait_for(state='hidden')
    assert p.get_by_role('button',name='Manual',exact=True).evaluate('el=>el===document.activeElement')
    for name in ['Iniciar jornada','Configurar missão','Ver briefing','Entrar na arena']:
        press(name)
    press('Focar na arena')
    assert not p.locator('nav.navbar').is_visible()
    press('Manual')
    p.keyboard.press('Escape')
    p.locator('dialog').wait_for(state='hidden')
    assert p.get_by_role('button',name='Manual',exact=True).evaluate('el=>el===document.activeElement')
    assert not p.locator('nav.navbar').is_visible()
    p.keyboard.press('Escape')
    p.locator('nav.navbar').wait_for()
    assert p.get_by_role('button',name='Focar na arena').evaluate('e=>e===document.activeElement')
    press('Focar na arena')
    assert p.locator('.je-hud .je-pop').evaluate("e=>getComputedStyle(e).animationName")=='none'
    for i in range(6):
        press('Lançar dado')
        press('Definir estratégia')
        if i==0:
            tab(p.locator('.je-play select'))
            p.keyboard.press('ArrowDown')
            p.keyboard.press('Enter')
            tab(p.locator('.je-card button').first)
            p.keyboard.press('Space')
            assert p.locator('.je-card button').first.get_attribute('aria-pressed')=='true'
            press('Revelar reviravolta')
            press('Confirmar intervenções')
        else:
            press('Passar sem intervir')
        press('Ver conquista')
        press('Avançar território' if i<5 else 'Encerrar missão')
    p.locator('.je-report').wait_for()
    print('Final',p.locator('.je-report h1').inner_text())
    browser.close()
