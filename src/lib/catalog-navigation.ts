/** Stable identities survive title changes in the editorial manager. */
export function catalogSlug(item: Record<string, unknown>): string {
  const title = String(item['title'] ?? item['titulo'] ?? 'item');
  const label = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${label || 'item'}--${String(item['id'] ?? '')}`;
}
export function findCatalogItem(items: Record<string, unknown>[], slug: string) {
  const id = slug.split('--').pop();
  return items.find(item => item['id'] === id);
}
/** Preserve editorial custom destinations; repair only generic legacy CTAs. */
export function serviceDestination(item: Record<string, unknown>, areas: Record<string, unknown>[]): string {
  const target = String(item['link'] ?? '');
  if (target && target !== '/contato') return target;
  const title = String(item['title'] ?? item['titulo'] ?? '').toLowerCase();
  const keywords = title.includes('auditor') ? ['auditor'] : title.includes('workshop') || title.includes('cadux') ? ['workshop'] : title.includes('design') ? ['design system'] : ['educacion', 'educacionais'];
  const area = areas.find(a => a['id'] === item['id']) ?? areas.find(a => keywords.some(key => String(a['titulo']).toLowerCase().includes(key)));
  return area ? `/servicos/${catalogSlug(area)}` : '/servicos';
}
export function caseDestination(title: string, projects: Record<string, unknown>[]): string {
  const name = title.toLowerCase();
  const key = name.includes('coin') ? 'coin' : name.includes('jornada') ? 'jornada' : name.includes('cadux') ? 'cadux' : name;
  const item = projects.find(p => String(p['title']).toLowerCase().includes(key));
  return item ? `/projetos/${catalogSlug(item)}` : '/projetos';
}
export const servicePages = [
  { title: 'Branding', to: '/BrandingPage' },
  { title: 'Design centrado no humano', to: '/DesignCentradoHumano' },
  { title: 'Design transformador', to: '/DesignTransformador' },
  { title: 'Educação em design', to: '/EducacaoDesignPage' },
  { title: 'Experiências digitais', to: '/ExperienciasDigitais' },
  { title: 'Gestão do conhecimento', to: '/GestaoConhecimentoPage' },
  { title: 'Treinamentos', to: '/TreinamentosPage' },
];
