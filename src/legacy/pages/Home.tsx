import { Link } from '@/lib/legacy-router';
import type { MouseEvent } from 'react';
import '../Styles/global.css';

function HeroCard() {
  return (
    <svg viewBox="0 0 880 470" className="w-100 h-auto" role="img" aria-labelledby="hero-card-title">
      <title id="hero-card-title">Nós criamos soluções em design, tecnologia e educação</title>
      <defs>
        <radialGradient id="hero-card-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <line x1="0" y1="2" x2="880" y2="2" stroke="#E0592A" strokeWidth="2" />
      <ellipse cx="440" cy="440" rx="420" ry="16" fill="url(#hero-card-shadow)" />
      <rect x="0" y="12" width="880" height="420" fill="#DE5522" />
      <g fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.9">
        <polygon points="680,42 680,402 368,222" />
        <circle cx="704" cy="340" r="66" />
      </g>
      <g fill="#fff" fontFamily="Oswald, 'Arial Narrow', sans-serif" fontSize="28" letterSpacing="2">
        <text x="440" y="196"><tspan fontWeight="300">NÓS </tspan><tspan fontWeight="700">CRIAMOS</tspan></text>
        <text x="440" y="232" fontWeight="300">SOLUÇÕES EM</text>
        <text x="440" y="268" fontWeight="700">DESIGN, TECNOLOGIA</text>
        <text x="440" y="304"><tspan fontWeight="300">E </tspan><tspan fontWeight="700">EDUCAÇÃO</tspan></text>
      </g>
    </svg>
  );
}

function ShapesArt() {
  return (
    <svg viewBox="0 0 456 300" className="w-100 h-auto" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="shapes-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="185" cy="266" rx="170" ry="6" fill="url(#shapes-shadow)" />
      <ellipse cx="372" cy="158" rx="70" ry="5" fill="url(#shapes-shadow)" />
      <polygon points="186,0 346,262 26,262" fill="#D8D8D8" />
      <polygon points="309,160 434,160 371,262" fill="#29A6EC" />
      <circle cx="371" cy="112" r="16" fill="#29A6EC" />
    </svg>
  );
}

function Home() {
  return (
    <main>
      <div>
        {/* Seção Início: Hero Section de Alta Autoridade */}
        <section 
          id="inicio" 
          className="text-white" 
          style={{ background: 'rgba(51, 51, 51, 1)', padding: '3rem 0' }}
          aria-labelledby="inicio-heading"
        >
          <div className="container container-fluid">
            <div className="row">
              {/* Card da marca recriado em SVG (escala vetorial) */}
              <div className="col-12 col-md-7 col-lg-8 mt-md-5 d-flex align-items-center">
                <HeroCard />
              </div>

              {/* Texto (direita) */}
              <div className="col-12 col-md-5 col-lg-4 mt-md-5 ps-lg-5">
                <br /><br />
                <h1 id="inicio-heading" className="text-start mt-4" style={{ fontSize: '1.75rem' }}>
                  A <span style={{ color: '#EB5F2C' }}>LeFul Design House</span>
                  <br />
                  é uma casa de projetos em <span style={{ color: '#EB5F2C' }}>design, tecnologia e educação.</span>
                </h1>
                
                <div 
                  role="separator" 
                  aria-hidden="true"
                  style={{ 
                    margin: '1rem 0', 
                    color: 'rgba(235, 95, 44, 1)', 
                    width: '150px', 
                    border: '0', 
                    borderTop: '2px solid' 
                  }}
                ></div>
                
                <p className="text-start text-grey mt-3" style={{ fontSize: '1.05rem', lineHeight: '1.5' }}>
                  Criamos <strong className="fw-bold">produtos digitais, identidades e experiências</strong>, 
                  desenvolvemos <strong className="fw-bold">tecnologia com propósito</strong> e 
                  transformamos <strong className="fw-bold">pesquisa em educação</strong> — com a acessibilidade 
                  e a inclusão presentes em cada projeto.
                </p>
                
                <br />
                
                <div className="mt-3 text-center text-md-start">
                  <div className="d-inline-flex flex-column align-items-center">
                    <Link 
                      to="/manifesto" 
                      className="shadow" 
                      style={{ 
                        backgroundColor: '#C4471B', 
                        padding: '14px 28px', 
                        border: 'none', 
                        borderRadius: '4px', 
                        textDecoration: 'none', 
                        color: 'white',
                        display: 'inline-block',
                        fontWeight: '600'
                      }}
                      aria-label="Leia o manifesto da LeFul: design, tecnologia e educação"
                    >
                      Manifesto Metodológico
                    </Link>
                    <img
                      className="mt-4"
                      src='https://uycxgjzhawzvblaqlpdc.supabase.co/storage/v1/object/public/img/vector_home.png'
                      alt=""
                      width="34"
                      height="49"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Fundamental: Mitigação de Riscos e Auditoria */}
        <section 
          id="fundamental" 
          className="fundamental fundamental-md pb-md-5" 
          style={{ background: 'rgba(51, 51, 51, 1)', padding: '5rem 0' }}
          aria-labelledby="fundamental-heading"
        >
          <div className="container container-fluid">
            <div className="text-white">
              <div className="row">
                <div className="col-12 col-md-4 mb-5 me-md-4">
                  <ShapesArt />
                </div>
                
                <div className="col-12 col-md-7 col-lg-6">
                  <h2 id="fundamental-heading" className="text-start" style={{ fontSize: '1.75rem' }}>
                    DESIGN & TECNOLOGIA SOB MEDIDA
                  </h2>
                  
                  <div 
                    role="separator" 
                    aria-hidden="true"
                    style={{ 
                      margin: '1rem 0', 
                      color: 'rgba(235, 95, 44, 1)', 
                      width: '120px', 
                      border: '0', 
                      borderTop: '2px solid' 
                    }}
                  ></div>
                  
                  <p className="text-start text-grey mt-3" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                    Do conceito ao código, projetamos <strong className="fw-bold">interfaces, sites, plataformas e design systems</strong>{' '}
                    que unem estética, usabilidade e engenharia front-end de qualidade.
                  </p>
                  <p className="text-start text-grey" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                    Cada entrega nasce acessível e em conformidade com a <strong className="fw-bold">ABNT NBR 17225</strong> e as{' '}
                    <strong className="fw-bold">WCAG 2.2</strong> — porque um bom projeto funciona para todas as pessoas.
                  </p>
                  
                  <div className="col mt-4 text-center text-md-start">
                    <Link 
                      to="/projetos" 
                      className="shadow" 
                      style={{ 
                        backgroundColor: '#0B6FA4', 
                        padding: '14px 28px', 
                        border: 'none', 
                        borderRadius: '4px', 
                        textDecoration: 'none', 
                        color: 'white',
                        display: 'inline-block',
                        fontWeight: '600'
                      }}
                      aria-label="Conheça os projetos da LeFul"
                    >
                      Conheça Nossos Projetos
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Clareza: Rigor Científico e Ferramentas Próprias */}
        <section 
          id="secao3" 
          style={{ padding: '8rem 0' }}
          aria-labelledby="clareza-heading"
        >
          <div className="container container-fluid">
            <div className="row align-items-center justify-content-center">
              <div className="col-12 col-md-4 mx-md-4 d-md-none">
                <ShapesArt />
              </div>
              
              <div className="col-12 col-md-6 col-lg-5">
                <h2 id="clareza-heading" className="text-start text-md-start" style={{ fontSize: '1.75rem' }}>
                  EDUCAÇÃO, PESQUISA & INOVAÇÃO
                </h2>
                
                <div 
                  role="separator" 
                  aria-hidden="true"
                  style={{ 
                    margin: '1rem 0', 
                    color: 'rgba(235, 95, 44, 1)', 
                    width: '120px', 
                    border: '0', 
                    borderTop: '2px solid' 
                  }}
                ></div>
                
                <p className="text-start text-md-start text-grey mt-3" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                  Transformamos pesquisa em conhecimento aplicado: frameworks próprios validados por <strong className="fw-bold">Design Science Research (PPGEGC/UFSC)</strong> e 
                  registrados no INPI, como o método <strong className="fw-bold">CADUX</strong> e o simulador interativo <strong className="fw-bold">Jornada da Acessibilidade</strong>.
                </p>
                <p className="text-start text-md-start text-grey" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                  Pela <strong className="fw-bold">LeFul Academy</strong>, oferecemos cursos, workshops e materiais educacionais, e pesquisamos{' '}
                  <strong className="fw-bold">Web Agêntica e Inteligência Artificial</strong> para ambientes de aprendizagem e plataformas digitais.
                </p>
                
                <div className="col mt-4 text-center text-md-start">
                  <Link 
                    to="/academy" 
                    className="shadow" 
                    style={{ 
                      backgroundColor: '#333333', 
                      padding: '14px 28px', 
                      border: 'none', 
                      borderRadius: '4px', 
                      textDecoration: 'none', 
                      color: 'white',
                      display: 'inline-block',
                      fontWeight: '600'
                    }}
                    aria-label="Conheça a LeFul Academy, metodologias e pesquisas"
                  >
                    LeFul Academy & Pesquisas
                  </Link>
                </div>
              </div>
              
              <div className="col-12 col-md-5 col-lg-5 mx-md-4 d-none d-md-block">
                <img
                  src='https://uycxgjzhawzvblaqlpdc.supabase.co/storage/v1/object/public/img/secao3.png'
                  className="img-fluid"
                  alt="Precisão metodológica e design centrado no usuário"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Seção 4: Posicionamento Normativo */}
        <section 
          id="inclusao"
          className="text-center text-white" 
          style={{ padding: '6rem 0', background: 'rgba(51, 51, 51, 1)' }}
          aria-labelledby="inclusao-heading"
        >
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-10 col-lg-9">
                <div 
                  role="separator" 
                  aria-hidden="true"
                  style={{ 
                    width: '100%',
                    height: '1px',
                    backgroundColor: 'rgba(255,255,255,0.3)',
                    margin: '0 auto 2.5rem'
                  }}
                ></div>
                
                <h3 id="inclusao-heading" className="fs-2 mb-3 fw-bold">
                  Design, tecnologia e educação: três frentes, um mesmo compromisso com a inclusão.
                </h3>
                
                <p className="fs-5 text-grey">
                  Uma casa de projetos liderada por quem integrou o <strong>Comitê ABNT/CB-040</strong> e une 
                  prática de mercado à pesquisa acadêmica (<strong>PPGEGC/UFSC</strong>).
                </p>
                <div 
                  role="separator" 
                  aria-hidden="true"
                  style={{ 
                    width: '100%',
                    height: '1px',
                    backgroundColor: 'rgba(255,255,255,0.3)',
                    margin: '2.5rem auto 1rem'
                  }}
                ></div>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 5: Sobre e Eixos de Serviço */}
        <section 
          id="sobre"
          style={{ 
            padding: '5rem 0',
            backgroundColor: 'rgba(233, 232, 232, 0.56)'
          }}
          aria-labelledby="sobre-heading"
        >
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 5%',
            gap: '3rem'
          }}>
            {/* Parte esquerda - Imagem */}
            <div style={{
              flex: '1 1 300px',
              minWidth: '250px'
            }}>
              <img
                src='https://uycxgjzhawzvblaqlpdc.supabase.co/storage/v1/object/public/img/android-chrome-512x512.png'
                alt="Identidade Visual da LeFul Design House"
                style={{
                  width: '100%',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '8px'
                }}
                loading="lazy"
                aria-describedby="image-description"
              />
              <span id="image-description" className="sr-only">Logotipo oficial da LeFul Design House</span>
            </div>

            {/* Parte direita - Conteúdo */}
            <div style={{
              flex: '1 1 500px'
            }}>
              <h2 id="sobre-heading" style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                fontWeight: '700',
                lineHeight: '1.3',
                marginBottom: '1.5rem',
                color: '#1a1a1a'
              }}>
                Uma casa de projetos: <span style={{ color: '#B93A10' }}>do conceito à experiência</span>.
              </h2>
              
              <div 
                role="separator" 
                aria-hidden="true"
                style={{
                  width: '80px',
                  height: '2px',
                  background: '#B93A10',
                  margin: '1.5rem 0'
                }}
              ></div>
              
              <p style={{
                fontSize: '1.05rem',
                lineHeight: '1.6',
                marginBottom: '1.5rem',
                color: '#333'
              }}>
                Somos uma <strong style={{ fontWeight: 'bold' }}>casa de projetos que integra Design, Tecnologia e Educação</strong>. 
                Atuamos em quatro frentes principais:
              </p>
              
              <ul style={{
                margin: '1.5rem 0',
                paddingLeft: '0.5rem',
                listStyleType: 'none'
              }} aria-label="Nossos serviços especializados">
                <li style={{ marginBottom: '0.8rem', fontSize: '1.05rem', color: '#1a1a1a' }}>
                  • <strong>Design de Produtos & Identidade:</strong> UX, interfaces, identidade visual e design systems inclusivos.
                </li>
                <li style={{ marginBottom: '0.8rem', fontSize: '1.05rem', color: '#1a1a1a' }}>
                  • <strong>Tecnologia & Desenvolvimento:</strong> Sites, plataformas e soluções com IA, construídos com código acessível.
                </li>
                <li style={{ marginBottom: '0.8rem', fontSize: '1.05rem', color: '#1a1a1a' }}>
                  • <strong>Educação & Capacitação:</strong> Cursos, workshops CADUX e recursos educacionais digitais.
                </li>
                <li style={{ marginBottom: '0.8rem', fontSize: '1.05rem', color: '#1a1a1a' }}>
                  • <strong>Acessibilidade & Conformidade:</strong> Auditorias e laudos ABNT NBR 17225 e LBI para produtos existentes.
                </li>
              </ul>
              
              <div style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                marginTop: '2rem'
              }}>
                <Link 
                  to="/servicos"
                  style={{
                    background: '#B93A10',
                    color: 'white',
                    padding: '0.9rem 1.8rem',
                    borderRadius: '6px',
                    textDecoration: 'none',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  aria-label="Conheça nossas consultorias e serviços"
                >
                  Conheça Nossos Serviços
                </Link>
                <Link 
                  to="/politica" 
                  style={{
                    border: '1px solid #1a1a1a',
                    padding: '0.9rem 1.8rem',
                    borderRadius: '6px',
                    textDecoration: 'none',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    color: '#1a1a1a'
                  }}
                  aria-label="Leia nossa política e compromisso com a acessibilidade"
                >
                  Nossa Política de Acessibilidade
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 6: CTA Executivo */}
        <section 
          id="cta"
          style={{ padding: '6rem 0' }}
          className="py-10 py-lg-12"
          aria-labelledby="cta-heading"
        >
          <div className="container px-4">
            <div className="mx-auto text-center" style={{ maxWidth: '850px' }}>
              <div className="mb-6" data-aos="fade-up">
                <h3 id="cta-heading" className="fs-1 fw-bold mb-4">
                  Vamos tirar o seu <span className="text-primary">próximo projeto</span> do papel?
                </h3>
                
                <p className="fs-5 text-muted mb-5">
                  Conte sua ideia: projetamos, desenvolvemos e capacitamos equipes para criar 
                  experiências digitais inclusivas e de alto impacto.
                </p>
              </div>

              {/* Grupo de botões */}
              <div 
                className="d-flex flex-column flex-md-row justify-content-center gap-3"
                data-aos="fade-up" 
                data-aos-delay="100"
                style={{ padding: '1.5rem 0' }}
              >
                <Link 
                  to="/contato" 
                  className="btn btn-primary fs-6 px-4 py-3 shadow-lg-hover fw-bold"
                  aria-label="Fale com a LeFul sobre o seu projeto"
                  style={{
                    transition: 'all 0.3s ease',
                    transform: 'translateY(0)'
                  }}
                  onMouseOver={(e: MouseEvent<HTMLAnchorElement>) => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseOut={(e: MouseEvent<HTMLAnchorElement>) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <i className="bi bi-chat-left-text me-2"></i> Iniciar um Projeto
                </Link>
                
                <a 
                  href="#inicio" 
                  className="btn btn-outline-primary fs-6 px-4 py-3 fw-semibold"
                  aria-label="Voltar ao topo da página"
                >
                  <i className="bi bi-arrow-up-circle me-2"></i> Voltar ao topo
                </a>
              </div>

              {/* Selos / Ecossistema Institucional */}
              <div className="mt-8 text-center" style={{ padding: '2rem 0' }}>
                <p className="small text-muted mb-3 letter-spacing-1">ECOSSISTEMA DE PESQUISA, DESENVOLVIMENTO E PARCERIAS</p>
                <div className="d-flex justify-content-center align-items-center gap-4 opacity-75 flex-wrap">
                  <span className="badge bg-light text-dark px-3 py-2 border">PPGEGC / UFSC</span>
                  <span className="badge bg-light text-dark px-3 py-2 border">LaMiD</span>
                  <span className="badge bg-light text-dark px-3 py-2 border">ABNT CB-040</span>
                  <span className="badge bg-light text-dark px-3 py-2 border">SINOVA</span>
                  <span className="badge bg-light text-dark px-3 py-2 border">Projeto CADUX</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;