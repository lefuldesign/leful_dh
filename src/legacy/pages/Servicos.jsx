import { serviceDestination, caseDestination, servicePages } from '@/lib/catalog-navigation';
import { BrandImage } from '@/legacy/components/BrandImage';
import React, { useState, useEffect } from 'react';
import { 
  FaUniversalAccess, 
  FaBrain, 
  FaChalkboardTeacher, 
  FaArrowRight, 
  FaChevronLeft, 
  FaChevronRight, 
  FaStar, 
  FaShieldAlt, 
  FaCode, 
  FaFileContract, 
  FaPuzzlePiece, 
  FaLaptopCode, 
  FaCheckCircle 
} from '@/legacy/components/FlatIcons';
import { Link } from '@/lib/legacy-router';
import '../Styles/Servicos.css';
const contentIcons = { FaShieldAlt, FaChalkboardTeacher, FaPuzzlePiece, FaBrain, FaFileContract, FaCode, FaUniversalAccess, FaLaptopCode };
function renderContentIcon(name, size = 28) { const Icon = contentIcons[name] ?? FaShieldAlt; return <Icon size={size} />; }

export default function Servicos({ content = {}, projectContent = {} }) {
  const pageText = content.pageCopy?.[0] ?? {};

  // Slides Hero - Foco em Soluções Corporativas de Alto Impacto
  const heroItems = content.heroItems ?? [];

  // Processo Metodológico da LeFul (Baseado em DSR e Engenharia da Mediação)
  const processos = content.processos ?? [];

  // Cases de Sucesso Reais
  const cases = content.cases ?? [];

  // Depoimentos e Avaliações de Especialistas
  const depoimentos = content.depoimentos ?? [];

  // 4 Áreas de Atuação Centrais da LeFul
  const areasAtuacaoData = content.areasAtuacaoData ?? [];

  // Soluções Sob Medida Especializadas
  const solucoes = content.solucoes ?? [];

  // Carousel Controller
  const HeroSection = ({ items }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    
    const nextSlide = () => setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));



    return (
      <section className="hero-section" style={{padding: '0', maxHeight: '600px'}} aria-label="Apresentação dos serviços especializados LeFul">
        <div id="hero-slides" className="hero-slides" role="group" aria-roledescription="carousel" aria-live="polite">
          {items.map((item, index) => (
            <div 
              key={item.id}
              id={`slide-${index}`}
              className={`hero-slide ${item.bgClass} ${index === activeIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${item.image})` }}
              role="group"
              aria-roledescription="slide"
              aria-hidden={index !== activeIndex}
              aria-label={`Slide ${index + 1} de ${items.length}: ${item.title}`}
            >
              <div className="slide-overlay" aria-hidden="true"></div>
              <div className="slide-content">
                <span className="badge bg-primary text-white px-3 py-1 mb-3 text-uppercase fw-bold small">{pageText.text_001 ?? "Consultoria Especializada"} </span>
                <h1 className="fw-bold">{item.title}</h1>
                <p className="lead">{item.description}</p>
                <Link 
                  to={serviceDestination(item, areasAtuacaoData)} 
                  className="btn btn-primary btn-lg fw-bold shadow-sm"
                  aria-label={`${item.buttonText} - ${item.title}`}
                >
                  {item.buttonText}
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <button className="carousel-control prev" onClick={prevSlide} aria-label="Slide anterior" aria-controls="hero-slides">
          <FaChevronLeft aria-hidden="true" />
        </button>
        <button className="carousel-control next" onClick={nextSlide} aria-label="Próximo slide" aria-controls="hero-slides">
          <FaChevronRight aria-hidden="true" />
        </button>
        
        <div className="carousel-indicators" role="tablist">
          {items.map((_, index) => (
            <button
              key={index}
              className={index === activeIndex ? 'active' : ''}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ir para slide ${index + 1}`}
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={`slide-${index}`}
              tabIndex={0}
            />
          ))}
        </div>
      </section>
    );
  };

  // Especialidades / Ofertas Centrais
  const EspecialidadesSection = ({ areas }) => (
    <section className="especialidades-section py-5">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <span className="text-uppercase fw-bold text-primary small letter-spacing-1">{pageText.text_002 ?? "Nossas Frentes de Atuação"}</span>
          <h2 className="display-5 fw-bold mb-3 mt-2">{pageText.text_003 ?? "Design, Tecnologia"} <span className="text-primary">{pageText.text_004 ?? "e Educação"}</span></h2>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '820px' }}>{pageText.text_005 ?? "Na LeFul Design House, conectamos criação, desenvolvimento e aprendizagem. Nossas frentes de atuação integram pesquisa aplicada, experiências digitais, acessibilidade e formação de equipes."} </p>
        </div>
        
        <div className="row g-4">
          {areas.map((area, index) => (
            <div key={area.id} className="col-12 col-md-6">
              <div className="especialidade-card lf-service-sheet h-100 d-flex flex-column">
                <div className="lf-sheet-heading"><span className="lf-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div className="card-icon text-primary">{renderContentIcon(area.icone)}</div></div>
                <h3 className="card-title h4 fw-bold mb-2">{area.titulo}</h3>
                <p className="card-desc text-muted small mb-3">{area.descricao}</p>
                
                <div className="feature-list mb-3">
                  <h4 className="feature-title small text-uppercase text-dark fw-bold mb-2">{pageText.text_006 ?? "Entregáveis Estratégicos:"}</h4>
                  <ul className="list-unstyled ps-0 small text-muted">
                    {area.entregaveis.map((item, i) => (
                      <li key={i} className="mb-1 d-flex align-items-center">
                        <FaCheckCircle className="text-primary me-2 flex-shrink-0" size={12} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="metrics mb-4 d-flex gap-2 flex-wrap">
                  {area.metricas.map((metrica, i) => (
                    <span key={i} className="badge bg-light text-primary border fw-bold">{metrica}</span>
                  ))}
                </div>
                
                <div className="mt-auto">
                  {area.cta.link && area.cta.texto && <Link to={serviceDestination({ ...area, link: area.cta.link }, areasAtuacaoData)} className="btn btn-primary w-100 fw-bold">
                    <span>{area.cta.texto}<small className="d-block fw-normal">Conheça o escopo deste serviço</small></span> <FaArrowRight className="ms-2" />
                  </Link>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Soluções Sob Medida
  const SolucoesSection = ({ solucoes }) => (
    <section className="solucoes-section py-5 bg-light">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <span className="text-uppercase fw-bold text-primary small letter-spacing-1">{pageText.text_007 ?? "Expertise Específica"}</span>
          <h2 className="display-5 fw-bold mt-2"><span className="text-primary">{pageText.text_008 ?? "Soluções"}</span>{' '}{pageText.text_009 ?? "para Desafios Complexos"}</h2>
          <p className="lead text-muted">{pageText.text_010 ?? "Pacotes sob medida para engenharia de software, jurídico e times de produto"}</p>
        </div>
        
        <div className="row g-4">
          {solucoes.map((solucao, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3">
              <div className="solucao-card lf-solution-sheet h-100">
                <div className="solucao-icon text-primary mb-3" style={{ fontSize: '2rem' }}>
                  {renderContentIcon(solucao.icone)}
                </div>
                <h4 className="solucao-title h5 fw-bold mb-3">{solucao.titulo}</h4>
                <ul className="solucao-list list-unstyled ps-0 small text-muted">
                  {solucao.itens.map((item, i) => (
                    <li key={i} className="mb-2 d-flex align-items-start">
                      <span className="text-primary me-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Processo em 4 Etapas
  const ProcessoSection = ({ processos }) => {
    const [activeStep, setActiveStep] = useState(0);
    const icons = [FaShieldAlt, FaCode, FaChalkboardTeacher, FaFileContract];
  
    return (
      <section className="processo-section section py-5 bg-white" aria-labelledby="processo-heading">
        <div className="container mt-5 mb-5">
          <div className="section-header text-center mb-5">
            <span className="text-uppercase fw-bold text-primary small letter-spacing-1">{pageText.text_011 ?? "Metodologia Prescritiva"}</span>
            <h2 id="processo-heading" className="display-5 fw-bold mt-2">{pageText.text_012 ?? "Como Conduzimos Nossas"} <span className="text-primary">{pageText.text_013 ?? "Consultorias"}</span></h2>
            <p className="lead text-muted">{pageText.text_014 ?? "Estrutura baseada em Design Science Research e na Engenharia da Mediação"}</p>
          </div>
          
          <div className="processo-container">
            <div className="row g-3 mb-4">
              {processos.map((passo, index) => {
                const Icon = icons[index] ?? FaFileContract;
                return (
                  <div key={index} className="col-12 col-md-3">
                    <div 
                      className={`p-3 rounded border text-center h-100 cursor-pointer transition ${activeStep === index ? 'bg-primary text-white shadow' : 'bg-light text-dark'}`}
                      onClick={() => setActiveStep(index)}
                      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActiveStep(index); } }}
                      style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={activeStep === index}
                    >
                      <div className="mb-2">
                        <Icon size={24} className={activeStep === index ? 'text-white' : 'text-primary'} />
                      </div>
                      <h3 className="h6 fw-bold mb-1">{passo.titulo}</h3>
                      <p className={`small mb-0 ${activeStep === index ? 'text-light opacity-90' : 'text-muted'}`} style={{ fontSize: '0.8rem' }}>
                        {passo.descricao}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="step-content p-4 bg-light rounded border shadow-sm" id={`step-content-${activeStep}`}>
              <h4 className="fw-bold h5 mb-4 text-dark">{pageText.text_015 ?? "Etapas Detalhadas:"} {processos[activeStep].titulo}
              </h4>
              <ul className="list-unstyled mb-0">
                {processos[activeStep].detalhes.map((detalhe, i) => {
                  const parts = detalhe.split(":");
                  const title = parts[0];
                  const description = parts.slice(1).join(":").trim();
                  
                  return (
                    <li key={i} className="mb-3 d-flex align-items-start">
                      <FaCheckCircle className="text-primary me-2 mt-1 flex-shrink-0" size={14} />
                      <div>
                        <strong className="text-dark">{title}:</strong>{' '}
                        <span className="text-muted">{description}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  };

  // Cases Reais
  const CasesSection = ({ cases }) => (
    <section className="cases-section section py-5 bg-light" aria-labelledby="cases-heading">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <span className="text-uppercase fw-bold text-primary small letter-spacing-1">{pageText.text_016 ?? "Validação Pragmática"}</span>
          <h2 id="cases-heading" className="display-5 fw-bold mt-2">{pageText.text_017 ?? "Artefatos e"} <span className="text-primary">{pageText.text_018 ?? "Projetos de Referência"}</span></h2>
          <p className="lead text-muted">{pageText.text_019 ?? "Soluções desenvolvidas e homologadas pela LeFul Design House"}</p>
        </div>
        
        <div className="row g-4 justify-content-center">
          {cases.map((caseItem) => (
            <div key={caseItem.id} className="col-12 col-md-6">
              <div className="case-card lf-case-sheet overflow-hidden h-100 d-flex flex-column">
                <div className="case-image position-relative" style={{ height: '220px', overflow: 'hidden' }}>
                  <BrandImage 
                    src={caseItem.imagem} 
                    alt={caseItem.titulo} 
                    className="w-100 h-100" 
                    style={{ objectFit: 'cover' }} 
                    loading="lazy" 
                  />
                  <div className="case-overlay position-absolute bottom-0 start-0 w-100 p-3" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.85))' }}>
                    <span className="badge bg-primary text-white mb-1">{caseItem.categoria}</span>
                    <h3 className="text-white h5 fw-bold mb-0">{caseItem.titulo}</h3>
                  </div>
                </div>
                <div className="case-content p-4 d-flex flex-column flex-grow-1">
                  <p className="text-muted small mb-3">{caseItem.descricao}</p>
                  <div className="case-stats lf-case-stat mb-4">
                    <div className="stat-item text-center">
                      <span className="stat-value fw-bold text-primary h4 d-block mb-0">{caseItem.metrica.valor}</span>
                      <span className="stat-label small text-muted">{caseItem.metrica.label}</span>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <Link to={caseItem.link && caseItem.link !== "/projetos" ? caseItem.link : caseDestination(caseItem.titulo, projectContent.projects ?? [])} className="btn btn-outline-primary w-100 fw-bold">{pageText.text_020 ?? "Conhecer Projeto"} <FaArrowRight className="ms-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Depoimentos Qualificados
  const DepoimentosSection = ({ depoimentos }) => (
    <section className="depoimentos-section section py-5 text-white" style={{ backgroundColor: '#2B2E34' }} aria-labelledby="depoimentos-heading">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <span className="text-uppercase fw-bold text-info small letter-spacing-1">{pageText.text_021 ?? "Reconhecimento Técnico"}</span>
          <h2 id="depoimentos-heading" className="display-5 fw-bold text-white mt-2">{pageText.text_022 ?? "Chancela de"} <span style={{ color: '#009FE3' }}>{pageText.text_023 ?? "Especialistas"}</span></h2>
          <p className="lead text-light opacity-75">{pageText.text_024 ?? "O que dizem as principais referências nacionais em acessibilidade digital"}</p>
        </div>
        
        <div className="row g-4 justify-content-center">
          {depoimentos.map((depoimento) => (
            <div key={depoimento.id} className="col-12 col-md-6">
              <div className="lf-quote-sheet h-100 d-flex flex-column" style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.15)' }}>
                <div className="depoimento-rating mb-3 text-warning">
                  {[...Array(depoimento.avaliacao)].map((_, i) => (
                    <FaStar key={i} className="star me-1" />
                  ))}
                </div>
                <blockquote className="mb-4 text-light flex-grow-1" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                  "{depoimento.texto}"
                </blockquote>
                <div className="depoimento-author d-flex align-items-center mt-auto pt-3 border-top border-secondary border-opacity-25">
                  {depoimento.autor.foto && <BrandImage src={depoimento.autor.foto} alt={depoimento.autor.nome} width={56} height={56} loading="lazy" className="rounded-circle me-3" style={{ objectFit: "cover" }} />}
                  <div>
                    <strong className="text-white d-block">{depoimento.autor.nome}</strong>
                    <span className="small" style={{ color: '#70D0FB' }}>{depoimento.autor.cargo} • {depoimento.autor.empresa}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // CTA Comercial
  const CTASection = () => (
    <section className="cta-section section py-5 bg-white" aria-labelledby="cta-heading">
      <div className="container text-center mt-5 mb-5" style={{ maxWidth: '820px' }}>
        <h2 id="cta-heading" className="display-6 fw-bold mb-3">{pageText.text_025 ?? "Pronto para Adequar seu Produto Digital à"} <span className="text-primary">{pageText.text_026 ?? "ABNT NBR 17225"}</span>?
        </h2>
        <p className="lead text-muted mb-5">{pageText.text_027 ?? "Converse diretamente com o Dr. Renan de Paula Binda e solicite uma proposta para a Auditoria Express ou Workshop Metodológico CADUX ®."} </p>
        
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <Link to={pageText.text_028 ?? "/contato"} className="btn btn-primary btn-lg px-4 py-3 fw-bold shadow-sm">{pageText.text_029 ?? "Solicitar Proposta de Auditoria"} </Link>
          <Link to={pageText.text_030 ?? "/academy"} className="btn btn-outline-primary btn-lg px-4 py-3 fw-semibold">{pageText.text_031 ?? "Conhecer Metodologia CADUX ®"} </Link>
        </div>
      </div>
    </section>
  );

  return (
    <main className="servicos-page" aria-label="Página de Serviços e Consultorias da LeFul">
      {heroItems.length > 0 && <HeroSection items={heroItems} />}
      {areasAtuacaoData.length > 0 && <EspecialidadesSection areas={areasAtuacaoData} />}
      {solucoes.length > 0 && <SolucoesSection solucoes={solucoes} />}
      {processos.length > 0 && <ProcessoSection processos={processos} />}
      {cases.length > 0 && <CasesSection cases={cases} />}
      {depoimentos.length > 0 && <DepoimentosSection depoimentos={depoimentos} />}
      <section className="lf-service-directory py-5"><div className="container"><p className="lf-kicker">Design · Tecnologia · Educação</p><h2>Explore nossas especialidades</h2><nav className="lf-directory" aria-label="Especialidades da LeFul">{servicePages.map(page => <Link key={page.to} to={page.to}><span>{page.title}</span><FaArrowRight size={18} aria-hidden="true" /></Link>)}</nav></div></section>
      <CTASection />
    </main>
  );
}