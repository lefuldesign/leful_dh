import { Link } from "@tanstack/react-router";

import identityAsset from "@/assets/leful-official-identity.png.asset.json";

const logoUrl = identityAsset.url;

const sections = [
  ["essencia", "Essência da marca"],
  ["logotipo", "Logotipo"],
  ["cores-marca", "Cores"],
  ["tipografia-marca", "Tipografia"],
  ["grafismos-marca", "Grafismos"],
  ["aplicacoes", "Aplicações"],
  ["usos-incorretos", "Usos incorretos"],
  ["acessibilidade-marca", "Acessibilidade"],
];

const colors = [
  { name: "Grafite", hex: "#333333", text: "#FFFFFF", use: "Base institucional, navegação e rodapés" },
  { name: "Azul LeFul", hex: "#0B6FA4", text: "#FFFFFF", use: "Ações, links e elementos de orientação" },
  { name: "Laranja LeFul", hex: "#EB5F2C", text: "#1A1A1A", use: "Energia, destaque e assinatura visual" },
  { name: "Amarelo foco", hex: "#FFB020", text: "#1A1A1A", use: "Foco de teclado e pequenos pontos de atenção" },
];

export default function IdentityManual({ publicView = false }: { publicView?: boolean }) {
  return (
    <main className={publicView ? "lf-identity-public" : "lf-identity-manual"}>
      <section className="lf-admin-hero lf-grid-dark" aria-labelledby="identity-title">
        <div className="container-fluid px-lg-5">
          <span className="lf-badge mb-3">Design · Tecnologia · Educação</span>
          <h1 id="identity-title" className="display-6 fw-bold mt-3">Identidade Visual LeFul</h1>
          <p className="lead col-lg-9 col-xl-8">Diretrizes para aplicar a marca com consistência, personalidade e acessibilidade em materiais digitais e impressos.</p>
          <a href={logoUrl} target="_blank" rel="noreferrer" className="btn btn-outline-light mt-2">Ver arquivo oficial (PNG)</a>
        </div>
      </section>

      <div className="container-fluid px-lg-5 py-5">
        <div className="row">
          <nav className="col-xl-3 mb-4 lf-manual-nav" aria-label="Seções do manual de identidade visual">
            <ul className="list-unstyled position-sticky" style={{ top: "7rem" }}>
              {sections.map(([id, label]) => <li key={id} className="mb-2"><a href={`#${id}`}>{label}</a></li>)}
            </ul>
          </nav>

          <div className="col-xl-9">
            <section id="essencia" className="mb-5" aria-labelledby="essencia-title">
              <p className="text-primary text-uppercase small fw-bold">01 · Fundamentos</p>
              <h2 id="essencia-title" className="fw-bold">Essência da marca</h2>
              <p className="lead">A LeFul é uma casa de projetos que integra Design, Tecnologia e Educação. Nossa identidade conecta criação, pesquisa e aprendizagem, com acessibilidade como princípio de cada experiência.</p>
              <div className="row g-3 mt-2">
                {[
                  ["Humana", "Escutamos pessoas e comunicamos com empatia, sem fórmulas frias ou distantes."],
                  ["Clara", "Organizamos a complexidade com linguagem direta, estrutura e propósito."],
                  ["Inclusiva", "Acessibilidade não é acabamento: é critério de qualidade desde o início."],
                  ["Transformadora", "Unimos criatividade e conhecimento para gerar mudanças possíveis e mensuráveis."],
                ].map(([title, description]) => (
                  <div className="col-md-6" key={title}>
                    <article className="card h-100 shadow-sm"><div className="card-body"><h3 className="h5 fw-bold">{title}</h3><p className="mb-0">{description}</p></div></article>
                  </div>
                ))}
              </div>
              <div className="alert alert-primary mt-4 mb-0"><strong>Tom de voz:</strong> acolhedor sem ser informal demais; especialista sem jargões; inspirador sem promessas exageradas.</div>
            </section>

            <div className="lf-divider" aria-hidden="true"></div>

            <section id="logotipo" className="mb-5" aria-labelledby="logo-title">
              <p className="text-primary text-uppercase small fw-bold">02 · Assinatura</p>
              <h2 id="logo-title" className="fw-bold">Logotipo</h2>
              <p>Use somente os arquivos oficiais, preservando proporção, nitidez e contraste. O símbolo deve aparecer sem elementos adicionais ou alterações.</p>
              <div className="row g-4 align-items-stretch">
                <div className="col-md-7">
                  <div className="lf-logo-showcase lf-grid h-100">
                    <div className="lf-logo-clearspace"><img src={logoUrl} alt="Marca oficial da LeFul Design House" width="240" height="240" loading="lazy" /></div>
                  </div>
                  <p className="small text-muted mt-2">A área tracejada representa a proteção mínima: nenhum texto, borda ou imagem deve invadi-la.</p>
                </div>
                <div className="col-md-5">
                  <div className="card h-100"><div className="card-body">
                    <h3 className="h5 fw-bold">Regras de aplicação</h3>
                    <p className="small text-muted">As medidas abaixo são recomendações de aplicação e aguardam validação no manual oficial.</p>
                    <ul className="mb-0">
                      <li className="mb-2">Deixe livre ao menos <strong>50% da altura do símbolo</strong> em todos os lados.</li>
                      <li className="mb-2">No digital, use o símbolo com pelo menos <strong>32 px de altura</strong>.</li>
                      <li className="mb-2">Em materiais impressos, use pelo menos <strong>10 mm de altura</strong>.</li>
                      <li>Prefira fundos brancos, claros ou grafite que preservem todos os detalhes.</li>
                    </ul>
                  </div></div>
                </div>
              </div>
            </section>

            <div className="lf-divider" aria-hidden="true"></div>

            <section id="cores-marca" className="mb-5" aria-labelledby="colors-title">
              <p className="text-primary text-uppercase small fw-bold">03 · Paleta</p>
              <h2 id="colors-title" className="fw-bold">Cores institucionais</h2>
              <p>O grafite estrutura, o azul orienta e o laranja destaca. O amarelo é reservado principalmente para acessibilidade e foco.</p>
              <div className="row g-3">
                {colors.map((color) => (
                  <div className="col-sm-6 col-xl-3" key={color.hex}>
                    <div className="border rounded h-100 overflow-hidden bg-white">
                      <div className="p-4 d-flex align-items-end" style={{ background: color.hex, color: color.text, minHeight: "100px" }}><strong>Aa</strong></div>
                      <div className="p-3 small"><strong className="d-block">{color.name}</strong><code>{color.hex}</code><p className="text-muted mt-2 mb-0">{color.use}</p></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="row g-3 mt-1">
                <div className="col-md-6"><div className="alert alert-success h-100 mb-0"><strong>Correto:</strong> texto branco sobre Azul LeFul ou Grafite; texto escuro sobre Laranja e Amarelo.</div></div>
                <div className="col-md-6"><div className="alert alert-danger h-100 mb-0"><strong>Evite:</strong> texto branco sobre Laranja ou Amarelo e texto laranja pequeno sobre branco.</div></div>
              </div>
              <p className="small text-muted mt-3 mb-0">Códigos para impressão devem ser validados por prova física; conversões automáticas de RGB para CMYK podem variar conforme o papel e a gráfica.</p>
            </section>

            <div className="lf-divider" aria-hidden="true"></div>

            <section id="tipografia-marca" className="mb-5" aria-labelledby="type-title">
              <p className="text-primary text-uppercase small fw-bold">04 · Voz visual</p>
              <h2 id="type-title" className="fw-bold">Tipografia</h2>
              <div className="card shadow-sm"><div className="card-body p-4">
                <p className="small text-uppercase text-muted mb-1">Títulos · Montserrat Bold</p>
                <p className="display-6 fw-bold" style={{ fontFamily: "Montserrat, sans-serif" }}>Design que aproxima pessoas</p>
                <div className="lf-divider-dots" aria-hidden="true"></div>
                <p className="small text-uppercase text-muted mb-1">Textos · Open Sans Regular</p>
                <p className="lead" style={{ fontFamily: '"Open Sans", sans-serif' }}>Criamos experiências claras, úteis e acessíveis.</p>
                <p style={{ fontFamily: '"Open Sans", sans-serif', maxWidth: "70ch" }}>Use no mínimo 16 px em textos corridos digitais, entrelinha de 1,5 e medida de 45 a 80 caracteres. Quando as fontes oficiais não estiverem disponíveis, utilize sans-serif do sistema.</p>
              </div></div>
            </section>

            <div className="lf-divider" aria-hidden="true"></div>

            <section id="grafismos-marca" className="mb-5" aria-labelledby="graphics-title">
              <p className="text-primary text-uppercase small fw-bold">05 · Extensões</p>
              <h2 id="graphics-title" className="fw-bold">Grafismos e texturas</h2>
              <p>Os grafismos criam reconhecimento sem competir com o conteúdo. Use um recurso principal por composição e mantenha amplas áreas de respiro.</p>
              <div className="row g-3">
                <div className="col-md-4"><div className="lf-grid border rounded p-3 h-100"><strong>Grid técnico</strong><p className="small mt-5 mb-0">Conhecimento, estrutura e precisão.</p></div></div>
                <div className="col-md-4"><div className="lf-dots border rounded p-3 h-100"><strong>Matriz de pontos</strong><p className="small mt-5 mb-0">Conexão, diversidade e repertório.</p></div></div>
                <div className="col-md-4"><div className="lf-grid-dark border rounded p-3 h-100"><strong>Grid grafite</strong><p className="small mt-5 mb-0">Profundidade e presença institucional.</p></div></div>
              </div>
              <div className="lf-corner lf-grain rounded p-4 p-md-5 mt-4">
                <p className="h3 fw-bold" style={{ fontFamily: "Montserrat, sans-serif" }}>O círculo e a matriz formam nossa <span className="lf-highlight">assinatura visual</span>.</p>
                <p className="mb-0">Círculos sugerem acolhimento e continuidade; pontos representam pessoas, ideias e conexões.</p>
              </div>
              {!publicView && <p className="mt-3 mb-0">Consulte os códigos desses recursos no <Link to="/admin/design-system" className="fw-semibold">Design System</Link>.</p>}
            </section>

            <div className="lf-divider" aria-hidden="true"></div>

            <section id="aplicacoes" className="mb-5" aria-labelledby="applications-title">
              <p className="text-primary text-uppercase small fw-bold">06 · Na prática</p>
              <h2 id="applications-title" className="fw-bold">Aplicações</h2>
              <div className="lf-application-sample rounded p-4 p-md-5">
                <div style={{ position: "relative", zIndex: 1 }}>
                  <img src={logoUrl} alt="" width="96" height="96" loading="lazy" className="mb-4 lf-identity-stamp" />
                  <p className="small text-uppercase mb-2" style={{ color: "#FFB020", letterSpacing: "0.14em" }}>LeFul Design House</p>
                  <h3 className="h2 fw-bold">Ideias que incluem.<br />Design que transforma.</h3>
                  <span className="lf-badge mt-2">Design centrado no humano</span>
                </div>
              </div>
              <div className="row g-3 mt-3">
                <div className="col-md-4"><h3 className="h6 fw-bold">Apresentações</h3><p className="small">Use títulos Montserrat, fundos claros e uma faixa ou forma grafite para organizar a abertura.</p></div>
                <div className="col-md-4"><h3 className="h6 fw-bold">Materiais digitais</h3><p className="small">Priorize o azul em ações e links; reserve o laranja para destacar, não para longos textos.</p></div>
                <div className="col-md-4"><h3 className="h6 fw-bold">Impressos</h3><p className="small">Mantenha margens generosas, teste o tamanho do símbolo e faça prova de cor antes da tiragem.</p></div>
              </div>
            </section>

            <div className="lf-divider" aria-hidden="true"></div>

            <section id="usos-incorretos" className="mb-5" aria-labelledby="misuse-title">
              <p className="text-primary text-uppercase small fw-bold">07 · Conservação</p>
              <h2 id="misuse-title" className="fw-bold">Usos incorretos</h2>
              <p>Não altere os arquivos oficiais. Se uma aplicação parecer exigir mudança no símbolo, revise o fundo ou a composição.</p>
              <div className="row g-3">
                {[
                  ["Não distorcer", "Nunca estique, comprima ou altere as proporções."],
                  ["Não recolorir", "Não aplique cores fora das versões oficiais."],
                  ["Não rotacionar", "Mantenha sempre a orientação original."],
                  ["Não adicionar efeitos", "Evite sombras, contornos, brilhos e degradês."],
                  ["Não invadir a proteção", "Não aproxime textos, fotos ou bordas do símbolo."],
                  ["Não reduzir demais", "Respeite os tamanhos mínimos para conservar a leitura."],
                ].map(([title, description]) => (
                  <div className="col-md-6" key={title}><div className="lf-misuse-card"><span className="lf-misuse-label">Evite</span><h3 className="h6 fw-bold mt-2">{title}</h3><p className="small mb-0">{description}</p></div></div>
                ))}
              </div>
            </section>

            <section id="acessibilidade-marca" aria-labelledby="a11y-brand-title">
              <p className="text-primary text-uppercase small fw-bold">08 · Compromisso</p>
              <h2 id="a11y-brand-title" className="fw-bold">Acessibilidade em todas as aplicações</h2>
              <ul className="list-group">
                <li className="list-group-item">Garanta contraste mínimo de <strong>4,5:1</strong> para textos e <strong>3:1</strong> para ícones e elementos essenciais.</li>
                <li className="list-group-item">Nunca dependa apenas das cores para comunicar estados, categorias ou instruções.</li>
                <li className="list-group-item">Inclua texto alternativo quando o logotipo transmitir identidade; use alternativo vazio quando for apenas decorativo.</li>
                <li className="list-group-item">Em vídeos, mantenha legendas e evite animações rápidas ou flashes.</li>
                <li className="list-group-item">Em impressos, privilegie papéis sem reflexo excessivo e tamanhos de fonte confortáveis.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
