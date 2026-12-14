import { BookOpen, Video, Users, ArrowRight } from 'lucide-react';
import { BrandImage } from '@/legacy/components/BrandImage';
import { useState } from 'react';
import { Link } from '@/lib/legacy-router';

const cores = [
  { nome: 'Grafite', token: '--ds-grafite', hex: '#333333', texto: '#FFFFFF', uso: 'Navbar, rodapé e seções de destaque' },
  { nome: 'Azul LeFul', token: '--brand-blue', hex: '#0B6FA4', texto: '#FFFFFF', uso: 'Ações principais e links (5.5:1 sobre branco)' },
  { nome: 'Azul escuro', token: '--brand-blue-dark', hex: '#0A5A85', texto: '#FFFFFF', uso: 'Hover e foco de ações principais' },
  { nome: 'Laranja LeFul', token: '--brand-orange', hex: '#EB5F2C', texto: '#1A1A1A', uso: 'Detalhes de marca; texto escuro por cima' },
  { nome: 'Laranja texto', token: '--ds-laranja-texto', hex: '#D84315', texto: '#FFFFFF', uso: 'Laranja seguro para títulos sobre branco' },
  { nome: 'Amarelo foco', token: '--ds-foco', hex: '#FFB020', texto: '#1A1A1A', uso: 'Contorno de foco do teclado' },
  { nome: 'Cinza texto', token: '--ds-cinza', hex: '#595F66', texto: '#FFFFFF', uso: 'Texto secundário (6.4:1 sobre branco)' },
  { nome: 'Fundo claro', token: '--ds-fundo', hex: '#F8F8F8', texto: '#1A1A1A', uso: 'Fundo de seções alternadas' },
];

const secoes = [
  ['cores', 'Cores'],
  ['tipografia', 'Tipografia'],
  ['icones', 'Ícones flat'],
  ['composicao', 'Composição por página'],
  ['botoes', 'Botões'],
  ['cards', 'Cards'],
  ['formularios', 'Formulários'],
  ['alertas', 'Alertas'],
  ['grafismos', 'Grafismos & Texturas'],
  ['acessibilidade', 'Princípios de acessibilidade'],
];

function Exemplo({ titulo, codigo, children }) {
  return (
    <div className="mb-4">
      {titulo && <h3 className="h6 text-uppercase text-muted mb-2">{titulo}</h3>}
      <div className="p-4 border rounded-top bg-white">{children}</div>
      <pre className="m-0 p-3 rounded-bottom small" style={{ background: '#1a1a1a', color: '#f1f1f1', overflowX: 'auto' }}>
        <code>{codigo}</code>
      </pre>
    </div>
  );
}

function DesignSystem() {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);
  const emailInvalido = enviado && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <main>
      <section className="text-white" style={{ background: 'rgba(51, 51, 51, 1)', padding: '8rem 0 4rem' }} aria-labelledby="ds-titulo">
        <div className="container">
          <p className="text-uppercase small mb-2" style={{ letterSpacing: '0.15em', color: '#FFB020' }}>LeFul Design House</p>
          <h1 id="ds-titulo" className="display-5 fw-bold">Design System LeFul</h1>
          <p className="lead col-lg-8 mt-3">
            Cores, tipografia e componentes acessíveis (WCAG 2.2 AA) usados no site da LeFul.
            Copie os trechos de código para manter a mesma identidade em outros projetos.
          </p>
        </div>
      </section>

      <div className="container py-5">
        <div className="row">
          <nav className="col-lg-3 mb-4" aria-label="Seções do Design System">
            <ul className="list-unstyled position-sticky" style={{ top: '7rem' }}>
              {secoes.map(([id, nome]) => (
                <li key={id} className="mb-2"><a href={`#${id}`} className="text-decoration-none" style={{ color: '#0B6FA4' }}>{nome}</a></li>
              ))}
            </ul>
          </nav>

          <div className="col-lg-9">
            <section id="icones" className="mb-5" aria-labelledby="icones-heading"><h2 id="icones-heading">Ícones flat</h2><p>Uma família vetorial monocromática, com traço uniforme de 1,7 px. Sem emojis, volumes, gradientes ou fundos decorativos. Use ícones com rótulos textuais; os elementos decorativos não devem ser anunciados por leitores de tela.</p><div className="d-flex gap-4 align-items-center"><BookOpen size={28} aria-hidden="true" /><Video size={28} aria-hidden="true" /><Users size={28} aria-hidden="true" /><ArrowRight size={28} aria-hidden="true" /></div></section>
            <section id="cores" className="mb-5" aria-labelledby="cores-t">
              <h2 id="cores-t" className="fw-bold mb-3">Cores</h2>
              <p>Cada cor indica a cor de texto que garante contraste mínimo de 4.5:1.</p>
              <div className="row g-3">
                {cores.map((c) => (
                  <div key={c.token} className="col-sm-6 col-xl-3">
                    <div className="border rounded h-100 overflow-hidden">
                      <div className="p-3 d-flex align-items-end" style={{ background: c.hex, color: c.texto, height: '96px' }}>
                        <strong>Aa</strong>
                      </div>
                      <div className="p-3 small">
                        <strong className="d-block">{c.nome}</strong>
                        <code>{c.hex}</code> · <code>{c.token}</code>
                        <p className="text-muted mb-0 mt-1">{c.uso}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="tipografia" className="mb-5" aria-labelledby="tipo-t">
              <h2 id="tipo-t" className="fw-bold mb-3">Tipografia</h2>
              <Exemplo codigo={`/* Títulos: Montserrat 700 · Texto: Open Sans 400 */\n<h1 className="display-5 fw-bold">Título principal</h1>\n<p className="lead">Texto de abertura</p>`}>
                <p className="display-5 fw-bold mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>Título principal</p>
                <p className="h3 fw-bold mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>Título de seção</p>
                <p className="lead mb-1" style={{ fontFamily: '"Open Sans", sans-serif' }}>Texto de abertura com tamanho maior para leitura confortável.</p>
                <p className="mb-0" style={{ fontFamily: '"Open Sans", sans-serif' }}>Texto corrido: mínimo de 16px, entrelinha 1.5 e linhas de até 80 caracteres.</p>
              </Exemplo>
              <p>Não hifenize palavras. Prefira alinhamento à esquerda, palavras inteiras e larguras de linha confortáveis; no celular, reorganize os blocos em vez de comprimir o texto.</p>
            </section>

            <section id="composicao" className="mb-5" aria-labelledby="composicao-t">
              <h2 id="composicao-t" className="fw-bold mb-3">Composição por página</h2>
              <p>Uma casa de projetos, três frentes conectadas: Design, Tecnologia e Educação. A acessibilidade faz parte de todas elas.</p>
              <div className="row g-3">
                {[
                  ['Sobre', 'Apresentação institucional, espaços de respiro e narrativa sobre a casa de projetos.'],
                  ['Serviços', 'Fichas abertas numeradas, entregáveis legíveis e ações sublinhadas. Sem caixas, sombras ou molduras coloridas.'],
                  ['Projetos', 'Galeria em duas colunas, imagens amplas e legendas abertas. Metadados e entregáveis separados por linhas finas.'],
                  ['Academy', 'Índice editorial de publicações, fólios de pesquisa sobre grafite e faixas de formação. Cada formato tem sua própria hierarquia.'],
                  ['Contato', 'Uma composição única: canais à esquerda e formulário à direita. Aviso acadêmico integrado, sem caixas sobrepostas.'],
                ].map(([title, description]) => <div className="col-md-6" key={title}><article className="card h-100 lf-admin-card"><div className="card-body p-4"><h3 className="h5 fw-bold">{title}</h3><p className="mb-0">{description}</p></div></article></div>)}
              </div>
              <p className="small text-muted mt-3">Use um grafismo principal por composição. O conteúdo determina o layout; não aplique a mesma estrutura a todas as páginas.</p>
              <Exemplo titulo="Composição aberta — ficha de serviço" codigo={`/* BrandPages.css · dentro da página Serviços */\n<article className="lf-service-sheet">\n  <div className="lf-sheet-heading">\n    <span className="lf-index" aria-hidden="true">01</span>\n  </div>\n  <h3>Título da oferta</h3>\n  <p>Descrição e entregáveis editáveis no painel.</p>\n</article>`}>
                <div className="lf-page" data-page="/servicos">
                  <article className="especialidade-card lf-service-sheet">
                    <div className="lf-sheet-heading"><span className="lf-index" aria-hidden="true">01</span></div>
                    <h3>Design, do contexto à experiência</h3>
                    <p className="mb-0">Exemplo de composição: hierarquia tipográfica, espaço de leitura e separação sutil, sem moldura decorativa.</p>
                  </article>
                </div>
              </Exemplo>
              <Exemplo titulo="Aviso institucional integrado" codigo={`<aside className="lf-panel-notice">\n  <strong>Título do aviso</strong>\n  <p>Orientação complementar e canal de contato.</p>\n</aside>`}>
                <aside className="lf-panel-notice">
                  <strong>Informação complementar</strong>
                  <p className="mb-0 mt-2">O triângulo é decorativo; a orientação permanece no texto. Use uma linha fina, sem caixa ou sombra.</p>
                </aside>
              </Exemplo>
            </section>

            <section id="botoes" className="mb-5" aria-labelledby="bot-t">
              <h2 id="bot-t" className="fw-bold mb-3">Botões</h2>
              <Exemplo codigo={`<button className="btn btn-primary btn-lg">Agendar conversa</button>\n<button className="btn btn-outline-primary btn-lg">Ver projetos</button>\n<button className="btn btn-dark btn-lg">Saiba mais</button>`}>
                <div className="d-flex flex-wrap gap-3">
                  <button type="button" className="btn btn-primary btn-lg">Agendar conversa</button>
                  <button type="button" className="btn btn-outline-primary btn-lg">Ver projetos</button>
                  <button type="button" className="btn btn-dark btn-lg">Saiba mais</button>
                  <button type="button" className="btn btn-primary btn-lg" disabled>Indisponível</button>
                </div>
                <p className="small text-muted mt-3 mb-0">Área de toque mínima de 44×44px. Use Tab para ver o contorno de foco amarelo.</p>
              </Exemplo>
            </section>

            <section id="cards" className="mb-5" aria-labelledby="cards-t">
              <h2 id="cards-t" className="fw-bold mb-3">Cards</h2>
              <Exemplo codigo={`<article className="card h-100 shadow-sm">\n  <div className="card-body">\n    <h3 className="h5 card-title">Título</h3>\n    <p className="card-text">Descrição</p>\n    <Link to="/servicos" className="btn btn-outline-primary">Conhecer</Link>\n  </div>\n</article>`}>
                <div className="row g-3">
                  {[['Acessibilidade Digital', 'Auditorias e adequação às diretrizes WCAG.'], ['Design Centrado no Humano', 'Pesquisa e experiências feitas com as pessoas.'], ['Gestão do Conhecimento', 'Organização e compartilhamento do saber.']].map(([t, d]) => (
                    <div key={t} className="col-md-4">
                      <article className="card h-100 shadow-sm" style={{ borderTop: '4px solid #EB5F2C' }}>
                        <div className="card-body d-flex flex-column">
                          <h3 className="h5 card-title fw-bold">{t}</h3>
                          <p className="card-text">{d}</p>
                          <Link to="/servicos" className="btn btn-outline-primary mt-auto align-self-start">Conhecer <span className="visually-hidden">{t}</span></Link>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </Exemplo>
            </section>

            <section id="formularios" className="mb-5" aria-labelledby="form-t">
              <h2 id="form-t" className="fw-bold mb-3">Formulários</h2>
              <Exemplo codigo={`<label htmlFor="email" className="form-label">E-mail <span aria-hidden="true">*</span></label>\n<input id="email" type="email" className="form-control is-invalid"\n  aria-required="true" aria-invalid="true" aria-describedby="email-erro" />\n<div id="email-erro" className="invalid-feedback">Informe um e-mail válido.</div>`}>
                <form noValidate onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} className="col-md-8">
                  <label htmlFor="ds-email" className="form-label fw-semibold">E-mail <span aria-hidden="true" style={{ color: '#D84315' }}>*</span></label>
                  <input
                    id="ds-email" type="email" autoComplete="email"
                    className={`form-control form-control-lg ${emailInvalido ? 'is-invalid' : ''}`}
                    value={email} onChange={(e) => setEmail(e.target.value)}
                    aria-required="true" aria-invalid={emailInvalido} aria-describedby="ds-email-ajuda ds-email-erro"
                  />
                  <div id="ds-email-ajuda" className="form-text">Usaremos apenas para responder sua mensagem.</div>
                  <div id="ds-email-erro" className="invalid-feedback" role="alert">{emailInvalido ? 'Informe um e-mail válido, como nome@exemplo.com.' : ''}</div>
                  <button type="submit" className="btn btn-primary mt-3">Validar</button>
                </form>
              </Exemplo>
            </section>

            <section id="alertas" className="mb-5" aria-labelledby="alert-t">
              <h2 id="alert-t" className="fw-bold mb-3">Alertas</h2>
              <Exemplo codigo={`<div className="alert alert-success" role="status">\n  <strong>Sucesso:</strong> mensagem enviada.\n</div>`}>
                <div className="alert alert-success" role="status"><strong>Sucesso:</strong> mensagem enviada. Retornaremos em breve.</div>
                <div className="alert alert-warning" role="status"><strong>Atenção:</strong> revise os campos destacados.</div>
                <div className="alert alert-danger mb-0" role="alert"><strong>Erro:</strong> não foi possível enviar. Tente novamente.</div>
                <p className="small text-muted mt-3 mb-0">Nunca use só a cor: comece a mensagem com uma palavra como “Erro” ou “Sucesso”.</p>
              </Exemplo>
            </section>

            <section id="grafismos" className="mb-5" aria-labelledby="graf-t">
              <h2 id="graf-t" className="fw-bold mb-3">Grafismos &amp; Texturas</h2>
              <p>Extensões visuais da marca. São decorativas: nunca carregam informação sozinhas e o texto sobre elas mantém contraste de 4.5:1.</p>
              <Exemplo titulo="Texturas de fundo" codigo={`<section className="lf-grid">…</section>      /* grid técnico */\n<section className="lf-grid-dark">…</section> /* grid sobre grafite */\n<section className="lf-dots">…</section>      /* matriz de pontos */\n<section className="lf-grain">…</section>     /* granulação sutil */`}>
                <div className="row g-3">
                  {[['lf-grid', 'Grid técnico'], ['lf-grid-dark', 'Grid grafite'], ['lf-dots', 'Matriz de pontos'], ['lf-grain', 'Granulação']].map(([c, n]) => (
                    <div key={c} className="col-6 col-md-3">
                      <div className={`${c} rounded border p-3 d-flex align-items-end`} style={{ height: '120px' }}><strong>{n}</strong></div>
                    </div>
                  ))}
                </div>
              </Exemplo>
              <Exemplo titulo="Divisores" codigo={`<div className="lf-divider" aria-hidden="true"></div>\n<div className="lf-divider-dots" aria-hidden="true"></div>`}>
                <div className="lf-divider" aria-hidden="true"></div>
                <div className="lf-divider-dots" aria-hidden="true"></div>
              </Exemplo>
              <Exemplo titulo="Formas de marca e destaque" codigo={`<div className="lf-corner card p-4">…</div>\n<span className="lf-highlight">palavra-chave</span>`}>
                <div className="lf-corner lf-grain rounded p-4 p-md-5">
                  <p className="h3 fw-bold mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Design que <span className="lf-highlight">inclui</span> todas as pessoas</p>
                  <p className="mb-0" style={{ maxWidth: '36rem' }}>Círculo laranja e matriz azul nos cantos: assinatura geométrica da LeFul.</p>
                </div>
              </Exemplo>
              <Exemplo titulo="Selos e moldura de mídia" codigo={`<span className="lf-badge">WCAG 2.2 AA</span>\n<span className="lf-badge lf-badge-blue">Novo</span>\n<div className="lf-frame"><BrandImage src="…" alt="Descrição" /></div>`}>
                <div className="d-flex flex-wrap align-items-center gap-4">
                  <span className="lf-badge">WCAG 2.2 AA</span>
                  <span className="lf-badge lf-badge-blue">Novo</span>
                  <div className="lf-frame ms-md-4">
                    <div className="lf-dots border" style={{ width: '200px', height: '130px' }} role="img" aria-label="Exemplo de imagem com moldura deslocada laranja"></div>
                  </div>
                </div>
                <p className="small text-muted mt-4 mb-0">Animações decorativas (classe <code>lf-float</code>) param automaticamente quando a pessoa ativa "reduzir movimento".</p>
              </Exemplo>
            </section>

            <section id="acessibilidade" aria-labelledby="a11y-t">
              <h2 id="a11y-t" className="fw-bold mb-3">Princípios de acessibilidade</h2>
              <ul className="list-group">
                <li className="list-group-item">Contraste mínimo de 4.5:1 para texto e 3:1 para ícones e bordas.</li>
                <li className="list-group-item">Todo campo tem um rótulo visível ligado a ele.</li>
                <li className="list-group-item">Foco do teclado sempre visível (contorno amarelo de 3px).</li>
                <li className="list-group-item">Imagens informativas têm texto alternativo; decorativas usam alt vazio.</li>
                <li className="list-group-item">Links e botões dizem para onde levam ou o que fazem.</li>
                <li className="list-group-item">Um único título principal por página e hierarquia de títulos em ordem.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default DesignSystem;
