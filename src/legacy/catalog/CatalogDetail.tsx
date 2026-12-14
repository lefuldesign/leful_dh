import { Link } from '@/lib/legacy-router';
import { ArrowRight, ArrowLeft, Check, ExternalLink } from 'lucide-react';
import { catalogSlug } from '@/lib/catalog-navigation';
import { BrandImage } from '@/legacy/components/BrandImage';

type Item = Record<string, unknown>;
const text = (item: Item, key: string) => typeof item[key] === 'string' ? item[key] as string : '';
const strings = (item: Item, key: string) => Array.isArray(item[key]) ? (item[key] as unknown[]).filter((value): value is string => typeof value === 'string') : [];
export function CatalogDetail({ item, items, kind }: { item: Item; items: Item[]; kind: 'projetos' | 'servicos' }) {
  const project = kind === 'projetos';
  const title = text(item, project ? 'title' : 'titulo');
  const related = items.filter(other => other['id'] !== item['id']).slice(0, 3);
  return <main className="lf-detail">
    <header className="lf-detail-hero">
      <div className="container">
        <nav aria-label="Navegação estrutural"><Link to={`/${kind}`} className="lf-back"><ArrowLeft size={18} aria-hidden="true" /> Voltar a {project ? 'Projetos' : 'Serviços'}</Link></nav>
        <p className="lf-kicker">LeFul Design House · {project ? text(item, 'badge') : 'Frente de atuação'}</p>
        <h1>{title}</h1>
        {project && <p className="lf-detail-lead">{text(item, 'headline')}</p>}
        {project && <dl className="lf-detail-meta"><div><dt>Contexto</dt><dd>{text(item, 'client')}</dd></div><div><dt>Período</dt><dd>{text(item, 'year')}</dd></div></dl>}
      </div>
    </header>
    <section className="container py-5">
      <div className="row g-5">
        <div className={project ? 'col-lg-7' : 'col-lg-8'}>
          <p className="lf-kicker">{project ? 'Sobre o projeto' : 'Escopo de atuação'}</p>
          <h2 className="lf-section-mark">{project ? 'Design, método e aplicação' : title}</h2>
          <p className="lf-detail-description">{text(item, project ? 'description' : 'descricao')}</p>
          {project && text(item, 'image') && <BrandImage key={text(item, 'image')} src={text(item, 'image')} alt={title} className="lf-detail-image" width={1000} height={625} loading="lazy" />}
        </div>
        <aside className={project ? 'col-lg-5' : 'col-lg-4'} aria-label="Entregáveis e informações">
          <h2 className="h4">Entregáveis</h2>
          <ul className="lf-detail-list">{strings(item, project ? 'deliverables' : 'entregaveis').map(value => <li key={value}><Check size={18} aria-hidden="true" /><span>{value}</span></li>)}</ul>
          {project && text(item, 'registroINPI') && <p className="lf-detail-note">{text(item, 'registroINPI')}</p>}
          {!project && <ul className="lf-detail-tags">{strings(item, 'metricas').map(value => <li key={value}>{value}</li>)}</ul>}
          {project && /^https:\/\//.test(text(item, 'externalUrl')) && <a href={text(item, 'externalUrl')} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary">Acessar aplicação <ExternalLink size={16} aria-hidden="true" /></a>}
          <Link to="/contato" state={{ assunto: title }} className="btn lf-btn-orange mt-3">Conversar sobre {project ? 'este projeto' : 'este serviço'} <ArrowRight size={18} aria-hidden="true" /></Link>
        </aside>
      </div>
    </section>
    {related.length > 0 && <section className="lf-detail-related py-5"><div className="container"><p className="lf-kicker">Continue explorando</p><h2>{project ? 'Outros projetos' : 'Outras frentes de atuação'}</h2><div className="row g-4 mt-3">{related.map(other => <div className="col-md-4" key={String(other['id'])}><Link to={`/${kind}/${catalogSlug(other)}`} className="lf-related-link"><span>{text(other, project ? 'title' : 'titulo')}</span><ArrowRight size={20} aria-hidden="true" /></Link></div>)}</div></div></section>}
    {project && <section className="container py-5"><h2 className="h4">Estudos de caso da LeFul</h2><nav className="lf-detail-tags" aria-label="Estudos de caso"><Link to="/CaseFotografiaEmpodera">Fotografia que Empodera</Link><Link to="/CaseLivro">Design editorial</Link><Link to="/CasePlaceBe">PlaceBe</Link></nav></section>}
  </main>;
}
