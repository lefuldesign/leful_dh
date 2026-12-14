import { catalogSlug } from '@/lib/catalog-navigation';
import { BrandImage } from '@/legacy/components/BrandImage';
import React, { useState, useMemo } from 'react';
import { 
  FaShieldAlt, 
  FaExternalLinkAlt, 
  FaCheckCircle 
} from '@/legacy/components/FlatIcons';
import { Link } from '@/lib/legacy-router';
import '../Styles/Projetos.css';

export default function Projetos({ content = {} }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const pageText = content.pageCopy?.[0] ?? {};

  // Metadados com foco em autoridade normativa, rigor científico (DSR/UFSC) e propriedade intelectual (INPI)
  const projects = content.projects ?? [];

  const categories = [
    { key: 'all', label: 'Todos' },
    { key: 'metodologias', label: 'Metodologias' },
    { key: 'plataformas', label: 'Plataformas & Software' },
    { key: 'pesquisa', label: 'P&D e Normas' },
    { key: 'sistemas', label: 'Design de Sistemas' },
    ...[...new Set(projects.map(p => p.category))].filter(key => key && !['metodologias','plataformas','pesquisa','sistemas'].includes(key)).map(key => ({ key, label: key }))
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter(p => p.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <div className="projetos-page" aria-labelledby="projetos-heading">
      {/* Topo Hero com fundo em gradiente institucional */}
      <header className="projetos-hero position-relative text-white text-center">
        <div className="container py-4" style={{ maxWidth: '860px' }}>
          <div className="hero-badge-pill">
            <span className="hero-badge-dot"></span>
            <span className="hero-badge-text">{pageText.text_001 ?? "Projetos de Design, Tecnologia e Educação"} </span>
          </div>

          <h1 id="projetos-heading" className="display-5 fw-bold mb-2">{pageText.text_002 ?? "Projetos que conectam"} <span style={{ color: '#009FE3' }}>{pageText.text_003 ?? "ideias e experiências"}</span>
          </h1>

          <div className="hero-divider-bar"></div>

          <p className="lead text-light opacity-90 mx-auto mb-3" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>{pageText.text_004 ?? "Conheça projetos e iniciativas da"} <strong>{pageText.text_005 ?? "LeFul Design House"}</strong>{' '}{pageText.text_006 ?? "em design, tecnologia, acessibilidade e educação. Explore os contextos, os métodos e os materiais disponíveis em cada projeto."} </p>

          {/* Botões de Filtro Reduzidos e Padronizados */}
          <nav className="d-flex justify-content-center flex-wrap gap-2 mt-3" aria-label="Filtro de categorias de projetos">
            {categories.map(cat => (
              <button
                key={cat.key}
                type="button"
                className={`filter-btn-compact ${activeFilter === cat.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.key)}
                aria-pressed={activeFilter === cat.key}
              >
                {cat.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Grid Padronizado de Projetos (Cards com mesma proporção e altura) */}
      <section className="py-5" style={{ backgroundColor: '#F8FAFC' }}>
        <div className="container">
          <div className="row g-5 lf-project-gallery">
            {filteredProjects.length === 0 && <p className="text-center text-muted" role="status">{pageText.text_007 ?? "Nenhum projeto publicado nesta categoria."}</p>}
            {filteredProjects.map((p) => (
              <div key={p.id} className="col-12 col-md-6 d-flex">
                <article className="project-card-box lf-project-sheet w-100">
                  {/* Topo do Card com Altura de Imagem Fixa e Padronizada */}
                  <div className="project-img-wrapper">
                    <div className="lf-project-art" aria-hidden="true"><span /><i /></div>
                    <BrandImage 
                      src={p.image} 
                      alt={p.title} 
                      className="project-img-fixed"
                      loading="lazy"
                      onError={(event) => { event.currentTarget.style.display = 'none'; }}
                    />
                    <div 
                      className="project-tag-floating"
                      style={{ backgroundColor: p.tagColor }}
                    >
                      {p.badge}
                    </div>
                  </div>

                  {/* Corpo do Card com Estrutura e Flexbox Idênticos */}
                  <div className="project-body-content">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-muted small fw-semibold text-truncate me-2" style={{ maxWidth: '70%' }}>
                        {p.client}
                      </span>
                      <span className="badge bg-light text-dark border small">{p.year}</span>
                    </div>

                    <h2 className="project-title-text">{p.title}</h2>
                    <h3 className="project-headline-text">{p.headline}</h3>

                    <p className="project-description-text">
                      {p.description}
                    </p>

                    {/* Destaque de Propriedade Intelectual / Entregáveis */}
                    <div className="project-meta-box" style={{ borderLeftColor: p.tagColor }}>
                      <strong className="project-inpi-label">
                        {p.registroINPI}
                      </strong>
                      <ul className="list-unstyled mb-0 ps-0">
                        {p.deliverables.map((del, idx) => (
                          <li key={idx} className="project-deliverable-item">
                            <FaCheckCircle className="text-primary me-2 flex-shrink-0" size={10} />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Botão de Ação Alinhado na Base */}
                    <div className="project-footer-action">
                      {p.externalUrl && (
                        <a 
                          href={p.externalUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline-primary fw-bold w-100"
                        >{pageText.text_008 ?? "Acessar Aplicação"} <FaExternalLinkAlt className="ms-1" size={10} />
                        </a>
                      )}
                        <Link 
                          to={`/projetos/${catalogSlug(p)}`}
                          className="btn btn-sm btn-outline-dark fw-bold w-100"
                        >{pageText.text_009 ?? "Ver Detalhes do Projeto"} </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {/* Box de Chancelas Formais na Base */}
          <div className="lf-project-credentials mt-5 py-4 text-center">
            <div className="d-flex justify-content-center align-items-center gap-2 mt-3 mb-3">
              <FaShieldAlt className="text-primary" size={22} />
              <h3 className="h6 fw-bold mb-0 text-dark">{pageText.text_010 ?? "Garantia de Autenticidade e Rigor Metodológico"}</h3>
            </div>
            <p className="text-muted small mx-auto mb-3" style={{ maxWidth: '720px' }}>{pageText.text_011 ?? "Metodologias e sistemas proprietários com registros concedidos junto ao Instituto Nacional da Propriedade Industrial (INPI) e validação em periódicos Qualis A1 e bancas do PPGEGC/UFSC[cite: 20, 21]."} </p>
            <div className="d-flex justify-content-center align-items-center gap-2 flex-wrap mb-2">
              <span className="badge bg-light text-dark p-2 border">{pageText.text_012 ?? "CADUX ® (Reg. 934006750)"}</span>
              <span className="badge bg-light text-dark p-2 border">{pageText.text_013 ?? "CoIn ® (Reg. BR512018051857-5)"}</span>
              <span className="badge bg-light text-dark p-2 border">{pageText.text_014 ?? "Jornada da Acessibilidade (SINOVA)"}</span>
              <span className="badge bg-light text-dark p-2 border">{pageText.text_015 ?? "Comissão ABNT/CB-040"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-5 text-center text-white" style={{ backgroundColor: '#2B2E34' }}>
        <div className="container mt-5 mb-5" style={{ maxWidth: '780px' }}>
          <h2 className="display-6 fw-bold mb-2">{pageText.text_016 ?? "Precisa Aplicar Nossos"} <span style={{ color: '#009FE3' }}>{pageText.text_017 ?? "Frameworks"}</span>{' '}{pageText.text_018 ?? "na sua Organização?"} </h2>
          <p className="lead text-light opacity-75 mb-4" style={{ fontSize: '1.05rem' }}>{pageText.text_019 ?? "Formatamos auditorias periciais, consultorias para bibliotecas de UI e workshops corporativos in-company sob medida para sua equipe."} </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to={pageText.text_020 ?? "/contato"} className="btn btn-primary px-4 py-2 fw-bold" style={{ backgroundColor: '#0B6FA4', borderColor: '#0B6FA4' }}>{pageText.text_021 ?? "Solicitar Diagnóstico"} </Link>
            <Link to={pageText.text_022 ?? "/servicos"} className="btn btn-outline-light px-4 py-2 fw-semibold">{pageText.text_023 ?? "Conhecer Serviços"} </Link>
          </div>
        </div>
      </section>
    </div>
  );
}