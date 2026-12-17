import { BrandImage } from '@/legacy/components/BrandImage';
import React from 'react';
import { 
  FaAward, 
  FaBalanceScale, 
  FaFlask, 
  FaCode, 
  FaBook, 
  FaCheckCircle, 
  FaUniversity, 
  FaLinkedin, 
  FaExternalLinkAlt 
} from '@/legacy/components/FlatIcons';
import { Link } from '@/lib/legacy-router';
import '../Styles/Sobre.css';
import architectureAsset from '@/assets/leful-architecture.jpg.asset.json';

export default function Sobre({ pageText = {} }) {
  // Tríade Estratégica do Fundador e Liderança Técnica
  const lideranca = {
    nome: (pageText.lideranca_nome ?? "Dr. Renan de Paula Binda"),
    cargo: (pageText.lideranca_cargo ?? "Fundador · Design, Tecnologia e Educação"),
    titulacao: (pageText.lideranca_titulacao ?? "Doutor e Pós-Doutor em Engenharia e Gestão do Conhecimento (PPGEGC / UFSC)"),
    bio: (pageText.lideranca_bio ?? "Pesquisador do Laboratório de Mídia e Inclusão Digital (LaMiD/UFSC) e membro da Comissão de Estudo Especial de Acessibilidade da ABNT (CB-040), onde colaborou na elaboração da norma ABNT NBR 17225:2025. Com mais de 20 anos de experiência em projetos de tecnologia, lidera a LeFul unindo rigor científico, conformidade técnica e engenharia prescritiva em código para transformar a acessibilidade digital em vantagem competitiva."),
    foto: (pageText.lideranca_foto || "https://uycxgjzhawzvblaqlpdc.supabase.co/storage/v1/object/public/img/Perfil_Foto2.png"),
    chaves: (Array.isArray(pageText.lideranca_chaves) ? pageText.lideranca_chaves : [
      "Comissão ABNT NBR 17225 (CB-040)",
      "Pesquisador LaMiD / PPGEGC / UFSC",
      "Criador do Framework CADUX (INPI)",
      "Autor do livro 'Janelas para o Futuro'",
      "Web Agêntica e Sistemas Inteligentes de Mediação"
    ]),
    linkedin: (pageText.lideranca_linkedin || "https://www.linkedin.com/in/renan-p-binda")
  };

  // Trajetória Histórica baseada em P&D e Propriedade Intelectual
  const historia = [
    {
      ano: (pageText.historia_1_ano ?? "2018"),
      evento: (pageText.historia_1_evento ?? "Origem Científica e Registro do Software CoIn"),
      descricao: (pageText.historia_1_descricao ?? "Desenvolvimento do primeiro artefato interativo para diretrizes de acessibilidade na educação, financiado pela CAPES e registrado no INPI sob n° BR512018051857-5 em parceria com a UFSC.")
    },
    {
      ano: (pageText.historia_2_ano ?? "2019"),
      evento: (pageText.historia_2_evento ?? "Incubação e Conexão com o Ecossistema de SC"),
      descricao: (pageText.historia_2_descricao ?? "Ingresso no Cocreation Lab (Centro Sapiens) em Florianópolis, refinando os primeiros modelos de negócios orientados à economia criativa e mediação do conhecimento.")
    },
    {
      ano: (pageText.historia_3_ano ?? "2023"),
      evento: (pageText.historia_3_evento ?? "Tese de Doutorado e Criação do Método CADUX"),
      descricao: (pageText.historia_3_descricao ?? "Defesa da tese de doutorado no PPGEGC/UFSC estabelecendo o modelo multidimensional de inclusão (5 dimensões) e registro da marca e do método CADUX no INPI (Reg. 934006750).")
    },
    {
      ano: (pageText.historia_4_ano ?? "2024"),
      evento: (pageText.historia_4_evento ?? "Atuação na ABNT e Simulador 'Jornada da Acessibilidade'"),
      descricao: (pageText.historia_4_descricao ?? "Participação na comissão CB-040 da ABNT para elaboração da NBR 17225:2025 e contemplado no Edital Fábrica de Jogos da SINOVA/UFSC com o jogo analógico 'Jornada da Acessibilidade'.")
    },
    {
      ano: (pageText.historia_5_ano ?? "2025 - 2026"),
      evento: (pageText.historia_5_evento ?? "Publicações e Web Agêntica"),
      descricao: (pageText.historia_5_descricao ?? "Publicação do livro 'Janelas para o Futuro' com prefácio de Reinaldo Ferraz (NIC.br), artigos em revista Qualis A e consolidação da plataforma CADUX para auditoria de acessibilidade voltada a agentes de IA.")
    }
  ];

  // Três frentes da casa de projetos, com acessibilidade como princípio transversal
  const pilares = [
    {
      icone: <FaAward size={36} style={{ color: '#EB5F2C' }} />,
      titulo: (pageText.pilares_1_titulo ?? "Design"),
      descricao: (pageText.pilares_1_descricao ?? "Experiência do usuário, identidade, interfaces e produtos digitais pensados desde o início para pessoas reais e diversas.")
    },
    {
      icone: <FaCode size={36} className="text-primary" />,
      titulo: (pageText.pilares_2_titulo ?? "Tecnologia"),
      descricao: (pageText.pilares_2_descricao ?? "Desenvolvimento front-end, arquitetura de interfaces, inteligência artificial e web agêntica, com código semântico e acessível.")
    },
    {
      icone: <FaBook size={36} style={{ color: '#70D0FB' }} />,
      titulo: (pageText.pilares_3_titulo ?? "Educação"),
      descricao: (pageText.pilares_3_descricao ?? "Pesquisa aplicada, frameworks, cursos, livros e capacitação de equipes para que o conhecimento permaneça depois do projeto.")
    },
    {
      icone: <FaBalanceScale size={36} className="text-primary" />,
      titulo: (pageText.pilares_4_titulo ?? "Acessibilidade como princípio"),
      descricao: (pageText.pilares_4_descricao ?? "Não é um serviço isolado: atravessa cada frente, orientada pela ABNT NBR 17225:2025, pela LBI e pelas WCAG.")
    }
  ];

  // Como trabalhamos: do conceito à experiência
  const etapas = [
    { numero: (pageText.etapas_1_numero ?? "01"), titulo: (pageText.etapas_1_titulo ?? "Escutar e investigar"), descricao: (pageText.etapas_1_descricao ?? "Entendemos o contexto, as pessoas envolvidas e as barreiras existentes com métodos de pesquisa.") },
    { numero: (pageText.etapas_2_numero ?? "02"), titulo: (pageText.etapas_2_titulo ?? "Conceber e prototipar"), descricao: (pageText.etapas_2_descricao ?? "Design e tecnologia trabalham juntos para transformar hipóteses em soluções testáveis.") },
    { numero: (pageText.etapas_3_numero ?? "03"), titulo: (pageText.etapas_3_titulo ?? "Construir e validar"), descricao: (pageText.etapas_3_descricao ?? "Desenvolvemos, avaliamos com usuários e ajustamos com base em evidências.") },
    { numero: (pageText.etapas_4_numero ?? "04"), titulo: (pageText.etapas_4_titulo ?? "Compartilhar conhecimento"), descricao: (pageText.etapas_4_descricao ?? "Documentamos e capacitamos as equipes, tornando cada projeto também um processo educativo.") }
  ];

  // Componente HeroSection
  const HeroSection = () => {
  return (
    <section 
      className="sobre-hero-section position-relative text-white" 
      style={{ 
        background: 'linear-gradient(135deg, #1E2229 0%, #2B2E34 60%, #1A2634 100%)',
        padding: '5rem 0 4.5rem 0',
        borderBottom: '4px solid #009FE3'
      }}
      aria-label="Sobre a LeFul Design House"
    >
      <div className="container px-4 text-center">
        {/* Tag de Posicionamento Estratégico */}
        <div className="d-inline-flex align-items-center gap-2 px-3 py-1 mt-2 mb-4 rounded-pill border"
             style={{ 
               backgroundColor: 'rgba(0, 159, 227, 0.12)', 
               borderColor: 'rgba(0, 159, 227, 0.35)' 
             }}>
          <span style={{ 
            width: '8px', 
            height: '8px', 
            borderRadius: '50%', 
            backgroundColor: '#0B6FA4',
            display: 'inline-block' 
          }}></span>
          <span style={{ 
            fontSize: '0.8rem', 
            letterSpacing: '1.5px', 
            fontWeight: '700', 
            color: '#70D0FB', 
            textTransform: 'uppercase' 
          }}>{pageText.text_001 ?? "LeFul Design House · Design, Tecnologia e Educação"}</span>
        </div>

        {/* Título Principal de Alto Impacto */}
        <h1 className="fw-bold tracking-tight mb-3 mx-auto" 
            style={{ 
              fontSize: 'clamp(2rem, 3.8vw, 3.1rem)', 
              maxWidth: '920px', 
              lineHeight: '1.2' 
            }}>{pageText.text_002 ?? "Uma casa de projetos que conecta"}{' '}
          <span style={{ color: '#009FE3' }}>{pageText.text_003 ?? "Design, Tecnologia"}</span>{" "}{pageText.text_004 ?? "e"}{' '}
          <span style={{ color: '#EB5F2C' }}>{pageText.text_005 ?? "Educação"}</span>
        </h1>

        {/* Linha Fina Separadora */}
        <div 
          role="separator" 
          aria-hidden="true" 
          style={{ 
            width: '72px', 
            height: '3px', 
            backgroundColor: '#0B6FA4', 
            margin: '1.2rem auto' 
          }}
        ></div>

        {/* Proposta de Valor e Diferencial */}
        <p className="lead mx-auto mb-4 text-light" 
           style={{ 
             maxWidth: '820px', 
             fontSize: 'clamp(1.05rem, 1.3vw, 1.2rem)', 
             fontWeight: '300', 
             lineHeight: '1.65',
             color: '#E2E8F0'
           }}>{pageText.text_006 ?? "A"}{" "}<strong>{pageText.text_007 ?? "LeFul Design House"}</strong>{" "}{pageText.text_008 ?? "articula Design, Tecnologia e Educação em projetos de pesquisa aplicada, acessibilidade digital, experiência inclusiva e aprendizagem. Conectamos ideias, métodos e pessoas para transformar conceitos em experiências."}</p>

        {/* Botões de Ação */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-4 mt-5">
          <Link 
            to={pageText.text_009 || "/contato"} 
            className="btn shadow-sm px-4 py-3 fw-bold"
            style={{ 
              backgroundColor: '#0B6FA4', 
              borderColor: '#0B6FA4', 
              color: '#FFF',
              borderRadius: '4px',
              fontSize: '0.95rem'
            }}
          >{pageText.text_010 ?? "Iniciar um Projeto"}</Link>
          
          <a 
            href="#como-trabalhamos" 
            className="btn px-4 py-3 fw-semibold"
            style={{ 
              backgroundColor: 'transparent', 
              borderColor: '#64748B', 
              color: '#F8FAFC',
              borderRadius: '4px',
              fontSize: '0.95rem'
            }}
          >{pageText.text_011 ?? "Como trabalhamos"}</a>
        </div>
      </div>
    </section>
  );
};

  // Componente Liderança Técnica
  const LiderancaTecnica = () => (
    <section id="lideranca" className="lideranca-section section bg-white py-5" aria-labelledby="lideranca-heading">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <h2 id="lideranca-heading" className="fw-bold">{pageText.text_012 ?? "Autoridade Técnica e"}{" "}<span className="text-primary">{pageText.text_013 ?? "Liderança Científica"}</span>
          </h2>
          <p className="text-muted fs-5">{pageText.text_014 ?? "A vantagem competitiva da tríade: acadêmico, especialista e empreendedor"}</p>
        </div>

        <div className="row align-items-center justify-content-center g-5">
          <div className="col-12 col-md-5 col-lg-4 text-center">
            <div className="lideranca-foto-wrapper shadow-lg rounded p-3 bg-light border">
              <BrandImage 
                src={lideranca.foto} 
                alt={lideranca.nome} 
                className="img-fluid rounded mb-3"
                style={{ maxHeight: '360px', objectFit: 'cover' }}
                loading="lazy" 
              />
              <h3 className="h4 fw-bold mb-1">{lideranca.nome}</h3>
              <p className="text-primary fw-semibold small mb-2">{lideranca.cargo}</p>
              <p className="text-muted small mb-3">{lideranca.titulacao}</p>
              <a 
                href={lideranca.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline-primary btn-sm px-3 fw-semibold"
              >
                <FaLinkedin className="me-2" />{" "}{pageText.text_015 ?? "Perfil no LinkedIn"}</a>
            </div>
          </div>

          <div className="col-12 col-md-7 col-lg-7">
            <h4 className="fw-bold mb-3">{pageText.text_016 ?? "Compromisso com a Excelência e a Inclusão Real"}</h4>
            <p className="lead text-dark fs-6" style={{ lineHeight: '1.7' }}>
              {lideranca.bio}
            </p>
            <p className="text-muted small mb-4" style={{ lineHeight: '1.6' }}>{pageText.text_017 ?? "Com histórico de docência no ensino superior e coorientações no programa de pós-graduação da UFSC, o Dr. Renan estrutura a atuação da LeFul sob o preceito de que"}{" "}<em>{pageText.text_018 ?? "a acessibilidade não é um favor, mas a própria medida de inteligência e usabilidade de uma interface digital"}</em>.
            </p>

            <div className="credenciais-lista">
              <h5 className="fw-bold small text-uppercase text-primary mb-3">{pageText.text_019 ?? "Chancelas e Ativos Estratégicos:"}</h5>
              <div className="row g-2">
                {lideranca.chaves.map((item, idx) => (
                  <div key={idx} className="col-12 col-sm-6">
                    <div className="d-flex align-items-center p-2 bg-light rounded border-start border-primary border-3">
                      <FaCheckCircle className="text-primary me-2 flex-shrink-0" />
                      <span className="small fw-semibold text-dark">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Componente Como Trabalhamos
  const ComoTrabalhamos = () => (
    <section id="como-trabalhamos" className="section bg-white py-5" aria-labelledby="como-heading">
      <div className="container mt-5 mb-5">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-5">
            <figure className="mb-0">
              <BrandImage
                src={architectureAsset.url}
                alt="Símbolo da LeFul Design House aplicado em parede de concreto com grafismos de circuito"
                className="img-fluid rounded shadow"
                style={{ aspectRatio: '4 / 5', objectFit: 'cover', width: '100%' }}
                loading="lazy"
              />
              <figcaption className="small text-muted mt-2">{pageText.text_020 ?? "Ilustração conceitual da marca LeFul."}</figcaption>
            </figure>
          </div>
          <div className="col-12 col-lg-7">
            <p className="text-uppercase fw-bold small mb-2" style={{ color: '#EB5F2C', letterSpacing: '1.5px' }}>{pageText.text_021 ?? "Como trabalhamos"}</p>
            <h2 id="como-heading" className="fw-bold mb-3">{pageText.text_022 ?? "Do conceito à experiência"}</h2>
            <p className="text-muted mb-4" style={{ maxWidth: '60ch', lineHeight: '1.7' }}>{pageText.text_023 ?? "Cada projeto passa pelas três frentes da casa. A pesquisa orienta o design, a tecnologia dá forma à solução e a educação garante que o aprendizado continue com quem vai usar e manter o resultado."}</p>
            <ol className="list-unstyled row g-3 mb-0">
              {etapas.map((etapa) => (
                <li key={etapa.numero} className="col-12 col-sm-6">
                  <div className="h-100 p-3 bg-light rounded border-start border-3" style={{ borderColor: '#0B6FA4' }}>
                    <span className="fw-bold d-block mb-1" style={{ color: '#0B6FA4', fontSize: '1.4rem' }}>{etapa.numero}</span>
                    <h3 className="h6 fw-bold mb-1">{etapa.titulo}</h3>
                    <p className="small text-muted mb-0">{etapa.descricao}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );

  // Componente NossaHistória (Timeline de P&D)
  const NossaHistoria = () => (
    <section className="historia-section section bg-light py-5" aria-labelledby="historia-heading">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <h2 id="historia-heading" className="fw-bold">{pageText.text_024 ?? "Trajetória Pautada em"}{" "}<span className="text-primary">{pageText.text_025 ?? "Ciência e Propriedade Intelectual"}</span>
          </h2>
          <p className="text-muted fs-5">{pageText.text_026 ?? "A consolidação de um ecossistema metodológico registrado e validado"}</p>
        </div>
        
        <div className="historia-timeline" style={{ maxWidth: '850px', margin: '0 auto' }}>
          {historia.map((item, index) => (
            <div key={index} className="historia-item mb-4 p-4 bg-white rounded shadow-sm border-start border-primary border-4">
              <div className="d-flex align-items-center mb-2">
                <span className="badge bg-primary text-white fs-6 px-3 py-1 me-3 fw-bold">{item.ano}</span>
                <h3 className="h5 fw-bold mb-0 text-dark">{item.evento}</h3>
              </div>
              <p className="text-muted mb-0 ps-md-4">{item.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Componente Pilares e Valores
  const NossosValores = () => (
    <section className="valores-section section bg-dark text-white py-5" aria-labelledby="valores-heading">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <h2 id="valores-heading" className="fw-bold text-white">{pageText.text_027 ?? "Três frentes,"}{" "}<span className="text-primary">{pageText.text_028 ?? "um princípio"}</span>
          </h2>
          <p className="text-light opacity-75 fs-5">{pageText.text_029 ?? "Design, Tecnologia e Educação conectados pela acessibilidade"}</p>
        </div>
        
        <div className="row g-4">
          {pilares.map((pilar, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-3">
              <div className="pilar-card p-4 rounded h-100 bg-secondary bg-opacity-10 border border-secondary border-opacity-25">
                <div className="mb-3">{pilar.icone}</div>
                <h3 className="h5 fw-bold text-white mb-2">{pilar.titulo}</h3>
                <p className="text-light opacity-75 mb-0 small" style={{ lineHeight: '1.6' }}>{pilar.descricao}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Componente Diferenciais (A Tríade Competitiva)
  const Diferenciais = () => (
    <section className="diferenciais-section section py-5 bg-white" aria-labelledby="diferenciais-heading">
      <div className="container mt-5 mb-5">
        <div className="section-header text-center mb-5">
          <h2 id="diferenciais-heading" className="fw-bold">{pageText.text_030 ?? "Por que Escolher a"}{" "}<span className="text-primary">{pageText.text_031 ?? "LeFul Design House"}</span>?
          </h2>
          <p className="text-muted fs-5">{pageText.text_032 ?? "Pesquisa, normas técnicas e desenvolvimento na mesma casa de projetos"}</p>
        </div>
        
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <div className="p-4 border rounded shadow-sm text-center h-100">
              <FaAward size={40} className="text-primary mb-3" />
              <h3 className="h5 fw-bold">{pageText.text_033 ?? "Dentro da Comissão ABNT"}</h3>
              <p className="text-muted small">{pageText.text_034 ?? "Você é orientado por quem participou da redação técnica da"}{" "}<strong>{pageText.text_035 ?? "NBR 17225:2025"}</strong>{pageText.text_036 ?? ", garantindo interpretação autêntica dos 156 critérios e segurança contra autuações."}</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="p-4 border rounded shadow-sm text-center h-100">
              <FaUniversity size={40} className="text-primary mb-3" />
              <h3 className="h5 fw-bold">{pageText.text_037 ?? "Metodologias Registradas"}</h3>
              <p className="text-muted small">{pageText.text_038 ?? "Ferramentas proprietárias como o"}{" "}<strong>{pageText.text_039 ?? "CADUX"}</strong>{" "}{pageText.text_040 ?? "e o jogo"}{" "}<strong>{pageText.text_041 ?? "Jornada da Acessibilidade"}</strong>{pageText.text_042 ?? ", validadas cientificamente e registradas junto ao INPI."}</p>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="p-4 border rounded shadow-sm text-center h-100">
              <FaCode size={40} className="text-primary mb-3" />
              <h3 className="h5 fw-bold">{pageText.text_043 ?? "Entrega em Código Real"}</h3>
              <p className="text-muted small">{pageText.text_044 ?? "Nossos laudos técnicos incluem trechos de código semântico e WAI-ARIA prontos para os desenvolvedores aplicarem no Jira ou GitHub sem ambiguidades."}</p>
            </div>
          </div>
        </div>

        {/* Parcerias e Ecossistema */}
        <div className="mt-5 text-center p-4 bg-light rounded border">
          <h4 className="small text-uppercase text-muted fw-bold mb-3 letter-spacing-1">{pageText.text_045 ?? "Ecossistema de Inovação e Articulação Institucional"}</h4>
          <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
            <span className="badge bg-white text-dark p-2 border shadow-sm">{pageText.text_046 ?? "PPGEGC / UFSC"}</span>
            <span className="badge bg-white text-dark p-2 border shadow-sm">{pageText.text_047 ?? "LaMiD"}</span>
            <span className="badge bg-white text-dark p-2 border shadow-sm">{pageText.text_048 ?? "ABNT Comitê CB-040"}</span>
            <span className="badge bg-white text-dark p-2 border shadow-sm">{pageText.text_049 ?? "SINOVA Inovação UFSC"}</span>
            <span className="badge bg-white text-dark p-2 border shadow-sm">{pageText.text_050 ?? "Framework CADUX"}</span>
          </div>
        </div>
      </div>
    </section>
  );

  // Componente CTASection
  const CTASection = () => (
    <section className="sobre-cta-section section bg-light py-5" aria-labelledby="sobre-cta-heading">
      <div className="container text-center mt-5 mb-5" style={{ maxWidth: '800px' }}>
        <h2 id="sobre-cta-heading" className="fw-bold mb-4">{pageText.text_051 ?? "Vamos criar o seu próximo projeto?"}</h2>
        <p className="lead text-muted mb-5 mt-3">{pageText.text_052 ?? "Converse com a LeFul sobre produtos digitais, tecnologia ou formação de equipes. Construímos juntos o escopo certo para o seu desafio."}</p>
        
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to={pageText.text_053 || "/contato"} className="btn btn-primary btn-lg px-4 py-3 fw-bold">{pageText.text_054 ?? "Iniciar um Projeto"}</Link>
          <Link to={pageText.text_055 || "/servicos"} className="btn btn-outline-primary btn-lg px-4 py-3 fw-semibold">{pageText.text_056 ?? "Conheça Nossos Serviços"}</Link>
        </div>
      </div>
    </section>
  );

  return (
    <main className="sobre-page" aria-label="Página Sobre">
      <HeroSection />
      <NossosValores />
      <ComoTrabalhamos />
      <LiderancaTecnica />
      <NossaHistoria />
      <Diferenciais />
      <CTASection />
    </main>
  );
}