import { describe, expect, it } from 'vitest';
import { catalogSlug, findCatalogItem, serviceDestination, caseDestination } from '@/lib/catalog-navigation';
import { pageAppearance } from '@/lib/page-appearance';
const audit = { id: 'audit-id', titulo: 'Auditoria de Conformidade NBR 17225' };
const workshop = { id: 'workshop-id', titulo: 'Workshops Corporativos CADUX ®' };
describe('Jornadas específicas do catálogo LeFul', () => {
  it('cada frente genérica abre seus próprios detalhes, não o contato comum', () => {
    expect(serviceDestination({ title: 'Auditoria Express', link: '/contato' }, [audit, workshop])).toBe('/servicos/auditoria-de-conformidade-nbr-17225--audit-id');
    expect(serviceDestination({ title: 'Workshops CADUX', link: '/contato' }, [audit, workshop])).toBe('/servicos/workshops-corporativos-cadux--workshop-id');
  });
  it('preserva os destinos personalizados pelo proprietário', () => {
    expect(serviceDestination({ title: 'Auditoria', link: '/Agendamento' }, [audit])).toBe('/Agendamento');
  });
  it('mantém identidade da página mesmo após a edição do título', () => {
    const slug = catalogSlug(audit);
    const updated = { ...audit, titulo: 'Novo título do proprietário' };
    expect(findCatalogItem([updated], slug)).toEqual(updated);
    expect(findCatalogItem([updated], 'inexistente')).toBeUndefined();
  });
  it('cases da página de Serviços abrem o projeto correspondente', () => {
    const coin = { id: 'coin-id', title: 'Plataforma CoIn' };
    expect(caseDestination('Plataforma CoIn & Auditoria', [coin])).toBe('/projetos/plataforma-coin--coin-id');
  });
  it('novos detalhes e cursos mantêm sua família visual', () => {
    expect(pageAppearance('/projetos/framework--id')).toContain('lf-page--portfolio');
    expect(pageAppearance('/servicos/auditoria--id')).toContain('lf-page--services');
    expect(pageAppearance('/modulo2gc')).toContain('lf-gc');
  });
});
