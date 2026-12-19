"""From repository root, run python docs/jornada-da-experiencia/playthrough03b.py."""
from pathlib import Path
import json, os, re
from playwright.sync_api import sync_playwright

before=os.getenv('BEFORE')=='1'
out=Path('docs/jornada-da-experiencia/screenshots/task-03b')/('antes' if before else 'depois')
out.mkdir(exist_ok=True,parents=True)
url=os.getenv('JOURNEY_URL','http://127.0.0.1:4173/jornada-da-experiencia')
steps=['03 ACE-06 VAL-10','01 ACE-01','03 ACE-06 EMO-03','02 USA-04 USA-06','08 USA-07','10 FUN-14 EMO-14']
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
    def shot(i,selector=''):
        if n or i not in [5,8,11,16,19,20,21]:return
        p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
        if selector and i in [8,11,16]:
            p.locator(selector).evaluate("(e,m)=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-m,behavior:'instant'})",105 if before else 70)
        p.wait_for_timeout(400)
        name={5:'institucional',8:'cartas',11:'consequencia',16:'relatorio',19:'celular',20:'teclado',21:'imersiva'}[i]
        p.screenshot(path=out/(name+'.png'))
    def measure(mode):
        for w,h in [(1440,900),(1024,768),(768,1024),(390,844),(320,720)]:
            p.set_viewport_size(dict(width=w,height=h))
            p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
            p.wait_for_timeout(220)
            data=p.evaluate("""()=>{const rect=s=>document.querySelector(s).getBoundingClientRect(), top=rect('.je-hud').top;
            return [innerHeight-Math.round(top), Math.round(rect('.je-orbit').width),Math.max(0,Math.ceil(rect('.je-play button.je-primary').bottom-innerHeight)),document.documentElement.scrollHeight-innerHeight,document.documentElement.scrollWidth]}""")
            print(mode,w,data)
            assert data[-1]==w
            for chrome in ['nav.navbar','footer']:
                assert p.locator(chrome).first.is_visible()==(mode!='immersive')
            assert p.locator('.je-center li').count()==6
            assert p.locator('.je-orbit [data-axis]').count()==5
            if w==390 and (before or mode=="immersive"):shot(19)
        p.set_viewport_size(dict(width=1440,height=900))
    def card(code):
        p.locator('.je-card>button:first-child').filter(has_text=code).click()
    btn('Iniciar jornada').click(trial=True,timeout=45000)
    click('Configurações')
    p.get_by_role('spinbutton').fill(str(seed))
    click('Fechar Configurações')
    click('Iniciar jornada')
    click('Configurar missão')
    for name in [person,'Estrategista',mode]:
        p.get_by_role('button',name=re.compile('^'+name)).click()
    click('Ver briefing')
    click('Entrar na arena')
    p.get_by_text('Salvo neste navegador',exact=True).wait_for()
    if n==0:
        shot(5)
        measure('original' if before else 'institutional')
        if not before:
            click('Focar na arena')
            shot(21)
            measure('immersive')
        p.wait_for_timeout(400)
        p.locator('.je-orbit').screenshot(path=out/'pentagono.png')
        btn('Manual').focus()
        p.keyboard.press('Tab')
        assert btn('Biblioteca de cartas').evaluate('e=>e.matches(":focus-visible")')
        shot(20)
    if n in (0,2):
        p.reload(wait_until='domcontentloaded',timeout=60000)
        btn('Continuar partida').click(timeout=45000)
        if not before:click('Focar na arena')
    if n==2:p.set_viewport_size(dict(width=768,height=1024))
    if n==3:p.set_viewport_size(dict(width=390,height=844))
    for i,step in enumerate(steps+(['01 ACE-01'] if n==2 else [])):
        click('Lançar dado')
        if i in (1,4) or (n==0 and i==0):
            p.get_by_role('button',name=re.compile('Evidência 2')).click()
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
                shot(8,'.je-play')
                click('Detalhes ACE-06')
                click('Fechar Carta da experiência')
            click('Revelar reviravolta')
            if i==4 and n==0:
                card('FUN-02')
                card('USA-07')
            if (i==1 and n!=2) or i==6:
                p.locator('.je-play select').last.select_option('ACE-01')
            click('Confirmar intervenções')
        if i==0:shot(11,'.je-play')
        click('Ver conquista')
        if i<5:click('Avançar território')
        elif n==2 and i==5:click('Acesso')
        else:click('Encerrar missão')
    shot(16,'.je-report .je-panel:first-of-type')
    with p.expect_download() as dl:
        click('Exportar JSON')
    report=json.loads(dl.value.path().read_text())
    assert report['success']==(n!=1) and report['mode']==mode and report['persona']['name']==person
    assert report['seed']==seed
    assert (report['px'],report['iqe'],report['spent'],report['remaining'])==[(410,78.8,18,6),(20,48,2,22),(380,78.8,19,9),(395,78.8,17,11)][n]
    if n==2:assert report['visits'][-1]['resolved']==['B-02']
    if not n:
        assert report['visits'][4]['adapted']
        assert len(report['visits'])==6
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
        if before:break
    browser.close()
