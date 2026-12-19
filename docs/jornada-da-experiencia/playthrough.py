"""From repository root, run python docs/jornada-da-experiencia/playthrough.py."""
from pathlib import Path
import json, os, re
from playwright.sync_api import sync_playwright

out=Path(__file__).parent/'screenshots/task-02'
out.mkdir(exist_ok=True,parents=True)
url=os.getenv('JOURNEY_URL','http://localhost:3000/jornada-da-experiencia')
steps=['03 ACE-06 VAL-10','01 ACE-01','03 ACE-06 EMO-03','02 USA-04 USA-06','08 USA-07','10 FUN-14 EMO-14']
names=['portal','missoes','configuracao','briefing','arena','investigacao','estrategia','carta','reviravolta','consequencia','conquista','relatorio','tablet','smartphone','foco']

def play(browser,n,person,mode,seed):
    p=browser.new_page(viewport={'width':1440,'height':900},ignore_https_errors=True)
    p.on('pageerror',lambda error:print('ERROR',str(error)[-1200:]))
    p.on("console",lambda msg:print("CONSOLE",msg.text[:350]) if msg.type=="error" and "resource" not in msg.text else None)
    p.set_default_timeout(10000)
    p.goto(url,wait_until='domcontentloaded',timeout=60000)
    def btn(name):
        return p.get_by_role('button',name=name,exact=True)
    def click(name):
        btn(name).click()
    def shot(i,selector='',full=False):
        if n: return
        if selector:
            p.locator(selector).evaluate('(el)=>window.scrollTo({top:el.getBoundingClientRect().top+scrollY-105,behavior:"instant"})')
        p.wait_for_timeout(550)
        p.screenshot(path=out/f'{i:02}-{names[i-1]}.png',full_page=full)
    def width(w,h):
        p.set_viewport_size({'width':w,'height':h})
        p.wait_for_timeout(300)
        overflow=p.locator('.je-game').evaluate('el=>[el.clientWidth,el.scrollWidth]')
        print(w,overflow)
        assert overflow[0]==overflow[1]
    def card(code):
        p.locator('.je-card>button:first-child').filter(has_text=code).click()
    btn('Iniciar jornada').click(trial=True,timeout=45000)
    shot(1)
    if n==0:
        btn('Manual').focus()
        p.keyboard.press('Tab')
        assert btn('Biblioteca de cartas').evaluate('e=>e.matches(":focus-visible")')
        shot(15)
        p.keyboard.press('Enter')
        assert p.locator('dialog .je-card').count()==15
        p.get_by_placeholder('Título ou código').fill('usa-04')
        assert p.locator('dialog .je-card').count()==1
        p.keyboard.press('Escape')
        p.locator('dialog').wait_for(state='hidden')
    click('Configurações')
    p.get_by_role('spinbutton').fill(str(seed))
    click('Fechar Configurações')
    click('Iniciar jornada')
    shot(2)
    click('Configurar missão')
    for name in [person,'Estrategista',mode]:
        p.get_by_role('button',name=re.compile('^'+name)).click()
    shot(3,full=True)
    click('Ver briefing')
    shot(4)
    click('Entrar na arena')
    p.get_by_text('Salvo neste navegador',exact=True).wait_for()
    shot(5)
    if n==0:
        for w,h,i in [(768,1024,13),(390,844,14),(320,720,0),(720,450,0)]:
            width(w,h)
            if i: shot(i,full=True)
        width(1440,900)
        p.locator('.je-center summary').click()
        assert p.locator('.je-center li').count()==6
        p.locator('.je-center summary').click()
    if n in (0,2):
        p.reload(wait_until='domcontentloaded',timeout=60000)
        btn('Continuar partida').click(timeout=45000)
        assert mode in p.locator('.je-hud').inner_text().title()
    if n==2:width(768,1024)
    if n==3:width(390,844)
    for i,step in enumerate(steps+(['01 ACE-01'] if n==2 else [])):
        click('Lançar dado')
        if i in (1,4) or (n==0 and i==0):
            p.get_by_role('button',name=re.compile('Evidência 2')).click()
        if i==0:shot(6,'.je-arena')
        click('Definir estratégia')
        if n==1:
            click('Passar sem intervir')
        else:
            intent,*cards=step.split()
            if n==2 and i==1:cards=['EMO-03']
            if i==4 and n==0:cards=['FUN-02']
            p.locator('.je-play select').first.select_option('INT-'+intent)
            for c in cards:card(c)
            if i==0:
                shot(7,'.je-play')
                click('Detalhes ACE-06')
                shot(8)
                click('Fechar Carta da experiência')
            click('Revelar reviravolta')
            if i==4 and n==0:
                shot(9,'.je-play')
                card('FUN-02')
                card('USA-07')
            if (i==1 and n!=2) or i==6:
                p.locator('.je-play select').last.select_option('ACE-01')
            click('Confirmar intervenções')
        if i==0:shot(10,'.je-play')
        click('Ver conquista')
        if i==0:shot(11,'.je-play')
        if i<5:click('Avançar território')
        elif n==2 and i==5:click('Acesso')
        else:click('Encerrar missão')
    shot(12)
    with p.expect_download() as dl:
        click('Exportar JSON')
    report=json.loads(dl.value.path().read_text())
    assert report['success']==(n!=1) and report['mode']==mode and report['persona']['name']==person
    assert report['seed']==seed
    if n==2:assert report['visits'][-1]['resolved']==['B-02']
    if not n:
        assert report['visits'][4]['adapted']
        p.pdf(path='../print02.pdf',format='A4')
    print(person,mode,seed,report['success'],report['px'],report['iqe'],report['spent'],report['remaining'],report['pending'],[h['die'] for h in report['visits']])
    if n==3:
        p.evaluate("localStorage.setItem('leful.jornada.v2','invalid')")
        p.reload(wait_until='domcontentloaded',timeout=60000)
        p.locator('.je-game [role=alert]').wait_for(timeout=45000)
        assert not btn('Continuar partida').count()
        p.on('dialog',lambda dialog:dialog.accept())
        click('Configurações')
        click('Excluir partida')
        assert p.evaluate("localStorage.getItem('leful.jornada.v2')")==None
    p.close()

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    for idx,args in enumerate([('Marina','Desafio',14),('Rafael','Desafio',7),('Marina','Aprendizagem',14),('Rafael','Aprendizagem',11)]):
        play(browser,idx,*args)
    browser.close()
