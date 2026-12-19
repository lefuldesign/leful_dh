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
    from pathlib import Path
    import json
    root=Path(os.environ.get("LAB_OUTPUT","exemplos-sinteticos-03c"))
    root.mkdir(exist_ok=True)
    press("Laboratório")
    tab(p.locator('dialog input'))
    p.keyboard.press('Space')
    press("Ativar observação")
    for name in ["Iniciar jornada","Configurar missão","Ver briefing","Entrar na arena","Lançar dado","Observando","Interromper observação"]:
        press(name)
    tab(p.locator(".je-lab summary").first)
    p.keyboard.press("Enter")
    tab(p.locator(".je-lab select").first)
    p.keyboard.press("Escape")
    press("Avaliação")
    for name,file in zip(["Sessão JSON","Eventos CSV","Indicadores CSV","Respostas CSV"],["sessao.json","eventos.csv","indicadores.csv","respostas.csv"]):
        with p.expect_download() as download:
            press(name)
        data=download.value.path().read_text()
        if file.endswith('json'):
            session=json.loads(data)
            assert not any(session['respostas'].values())
            assert any(e['tipo']=='dado' for e in session['eventos'])
            code=session['meta']['id']
        assert code in data
        (root/file).write_text(data.replace(code,'SINTETICO-03C'))
    p.on("dialog",lambda dialog:dialog.accept())
    press("Excluir avaliação")
    tab(p.get_by_role("button",name="Laboratório",exact=True))
    assert p.get_by_role("button",name="Definir estratégia").is_visible()
    browser.close()
