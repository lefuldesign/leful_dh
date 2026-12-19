"""Ensaio sintético. Executar na raiz, contra preview de build limpo."""
import csv
import io
import json
import os
import subprocess
from playwright.sync_api import sync_playwright

url = os.getenv("JOURNEY_URL", "http://127.0.0.1:4219/jornada-da-experiencia")
commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()


def check_exports(files):
    data = json.loads(files[0])
    meta = data["meta"]
    assert meta["commit"] == commit and meta["versao"] == "03E" and not meta["ativa"]
    keys = ["id", "jogo", "versao", "esquema", "commit"]
    prefix = [meta[k] for k in keys]
    assert len(data["respostas"]) == 15
    assert data["respostas"]["Acessibilidade1"] == "Não se aplica"
    assert data["eventos"][-2]["tipo"] == "fim_partida"
    assert data["indicadores"]["resultado"] == "derrota"
    expected = [
        (["ms", "tipo", "alvo"], [[e[k] for k in ("ms", "tipo", "alvo")] for e in data["eventos"]]),
        (["indicador", "valor"], data["indicadores"].items()),
        (["item", "resposta"], data["respostas"].items()),
    ]
    for raw, (header, rows) in zip(files[1:], expected, strict=True):
        table = list(csv.reader(io.StringIO(raw)))
        assert table[0] == keys + header
        assert table[1:] == [prefix + ["NA" if x is None else str(x) for x in row] for row in rows]
        print(header, len(table)-1)
    return meta["id"]


with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
    page = browser.new_page(reduced_motion="reduce")
    page.goto(url, wait_until="domcontentloaded")
    def click(name):
        page.get_by_role("button", name=name, exact=True).click()
    downloads = []
    def download(name):
        with page.expect_download() as event:
            click(name)
        downloads.append(event.value.path())
        return downloads[-1].read_text()
    def saved():
        return page.evaluate("localStorage.getItem('leful.jornada.v2')")

    page.get_by_role("button",name="Iniciar jornada",exact=True).wait_for()
    traffic = []
    page.on("request", lambda req: traffic.append((req.resource_type, req.url, req.post_data_buffer or b"")))
    click("Laboratório")
    assert page.get_by_text("Ativar observação", exact=True).is_disabled()
    page.locator("dialog input").check()
    click("Ativar observação")
    click("Configurações")
    page.get_by_role("spinbutton").fill("7")
    click("Fechar Configurações")
    for name in ["Iniciar jornada", "Configurar missão", "Ver briefing", "Entrar na arena"]:
        click(name)
    for i in range(6):
        for name in ["Lançar dado", "Definir estratégia", "Passar sem intervir", "Ver conquista"]:
            click(name)
        click("Avançar território" if i < 5 else "Encerrar missão")
    page.get_by_text("Salvo neste navegador", exact=True).wait_for()
    player = download("Exportar JSON")
    original = saved()
    click("Avaliação")
    page.locator(".je-lab summary").first.click()
    page.locator(".je-lab select").first.select_option("Não se aplica")
    code = check_exports([download(n) for n in ("Sessão JSON", "Eventos CSV", "Indicadores CSV", "Respostas CSV")])
    assert original and code not in original + player and "Não se aplica" not in original
    page.on("dialog", lambda d: d.accept())
    click("Excluir avaliação")
    click("Laboratório")
    assert not page.locator("dialog input").is_checked()
    click("Continuar sem participar")
    assert saved() == original
    assert json.loads(download("Exportar JSON")) == json.loads(player)
    assert all(path.is_file() and path.stat().st_size for path in downloads)
    assert not any(code in uri or code.encode() in body for _, uri, body in traffic)
    print("Tipos de requisição após abertura", sorted(set(kind for kind, _, _ in traffic)))
    print("OK", commit)
    browser.close()
