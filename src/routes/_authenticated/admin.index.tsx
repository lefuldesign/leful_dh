import { createFileRoute, Link } from "@tanstack/react-router";

import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      { title: "Administração | LeFul" },
      { name: "description", content: "Painel de gestão dos conteúdos e recursos de marca da LeFul Design House." },
      { property: "og:title", content: "Administração | LeFul" },
      { property: "og:description", content: "Painel de gestão dos conteúdos e recursos de marca da LeFul Design House." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const { user } = useAuth();

  return (
    <main>
      <section className="lf-admin-hero lf-grid-dark" aria-labelledby="admin-title">
        <div className="container-fluid px-lg-5">
          <span className="lf-badge mb-3">Centro da marca</span>
          <h1 id="admin-title" className="display-6 fw-bold mt-3">Área administrativa</h1>
          <p className="lead col-lg-8">Consulte os padrões que mantêm a identidade LeFul consistente, acessível e reconhecível em cada projeto.</p>
          <p className="small mb-0">Acesso: {user?.email}</p>
        </div>
      </section>

      <section className="container-fluid px-lg-5 py-5" aria-labelledby="resources-title">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <p className="text-primary text-uppercase small fw-bold mb-1">Documentação interna</p>
            <h2 id="resources-title" className="h3 fw-bold mb-0">O que você quer consultar?</h2>
          </div>
          <Link to="/perfil" className="btn btn-outline-primary">Editar meu perfil</Link>
        </div>

        <div className="row g-4 mb-5">
          {[
            { title:"Institucional", to:"/admin/institucional", description:"Início, Sobre, Manifesto e Contato: textos, liderança, trajetória e chamadas em um só lugar." },
            { title:"Serviços", to:"/admin/servicos", description:"Destaques, especialidades, soluções, processos, cases e depoimentos." },
            { title:"Projetos", to:"/admin/projetos", description:"Portfólio com categorias, instituições, registros, imagens e entregáveis." },
            { title:"Academy", to:"/admin/academy", description:"Publicações, livros, frameworks e vitrine de cursos e workshops." },
          ].map(item => <div className="col-lg-4" key={item.title}><article className="card h-100 lf-admin-card"><div className="card-body p-4 d-flex flex-column"><span className="small text-primary fw-bold mb-3">Conteúdo editorial</span><h3 className="h4 fw-bold">{item.title}</h3><p>{item.description}</p><Link to={item.to} className="btn btn-outline-primary mt-auto">Gerenciar {item.title}</Link></div></article></div>)}
        </div>
        <div className="row g-4 mb-5">
          {[
            { title: "Cursos e aulas", to: "/admin/cursos", kicker: "Academy", description: "Crie cursos, unidades e aulas com vídeo, áudio, e-book, arquivos e quiz." },
            { title: "Conversor de livros", to: "/admin/epub", kicker: "Livros digitais", description: "Transforme um documento Word em EPUB com capítulos, sumário e modelo de livro." },
            { title: "Arquivos do site", to: "/admin/midias", kicker: "Biblioteca", description: "Envie imagens, vídeos, áudios e documentos e copie o endereço para usar." },
            { title: "Mensagens", to: "/admin/mensagens", kicker: "Contato", description: "Leia e acompanhe o que chega pelo formulário de contato." },
            { title: "Usuários e alunos", to: "/admin/usuarios", kicker: "Acessos", description: "Crie contas e defina administradores, clientes e visitantes convidados." },
            { title: "Clientes e projetos", to: "/admin/clientes", kicker: "Trabalhos", description: "Quadros de tarefas, entregáveis e aprovação de etapas." },
          ].map(item => <div className="col-md-6 col-lg-4" key={item.title}><article className="card h-100 lf-admin-card"><div className="card-body p-4 d-flex flex-column"><span className="small text-primary fw-bold mb-3">{item.kicker}</span><h3 className="h4 fw-bold">{item.title}</h3><p>{item.description}</p><Link to={item.to} className="btn btn-outline-primary mt-auto">Abrir {item.title}</Link></div></article></div>)}
        </div>
        <div className="row g-4">
          <div className="col-lg-6">
            <article className="card h-100 shadow-sm lf-admin-card lf-corner">
              <div className="card-body p-4 p-xl-5 d-flex flex-column">
                <span className="lf-badge lf-badge-blue align-self-start mb-4">Componentes</span>
                <h3 className="h4 card-title fw-bold">Design System</h3>
                <p className="card-text">Cores, tipografia, botões, cards, formulários, alertas, grafismos e critérios de acessibilidade com exemplos prontos para copiar.</p>
                <ul className="small text-muted mb-4">
                  <li>Demonstrações visuais e código reutilizável</li>
                  <li>Contraste e foco de teclado documentados</li>
                  <li>Texturas e elementos gráficos da marca</li>
                </ul>
                <Link to="/admin/design-system" className="btn btn-primary btn-lg mt-auto align-self-start">Abrir Design System</Link>
              </div>
            </article>
          </div>
          <div className="col-lg-6">
            <article className="card h-100 shadow-sm lf-admin-card lf-admin-card-orange">
              <div className="card-body p-4 p-xl-5 d-flex flex-column">
                <span className="lf-badge align-self-start mb-4">Marca</span>
                <h3 className="h4 card-title fw-bold">Identidade Visual</h3>
                <p className="card-text">Manual de aplicação da marca: uso do logotipo, paleta, tipografia, personalidade, grafismos, exemplos e cuidados.</p>
                <ul className="small text-muted mb-4">
                  <li>Regras de proteção e tamanho do logotipo</li>
                  <li>Aplicações corretas e usos que devem ser evitados</li>
                  <li>Arquivo oficial da marca para download</li>
                </ul>
                <Link to="/admin/identidade-visual" className="btn btn-dark btn-lg mt-auto align-self-start">Abrir manual da marca</Link>
                <Link to="/identidade-visual" className="small mt-3">Ver página pública de Identidade Visual</Link>
              </div>
            </article>
          </div>
        </div>

        <div className="alert alert-primary mt-5 mb-0 d-flex align-items-start gap-3" role="note">
          <strong>Dica:</strong> comece pela Identidade Visual para entender a marca; use o Design System para aplicá-la em interfaces digitais.
        </div>
      </section>
    </main>
  );
}
