/** Presentation only: never use these families for authorisation. */
export function pageAppearance(pathname: string): string {
  const path = pathname.toLowerCase().replace(/\/$/, '') || '/';
  if (path === '/') return 'lf-page lf-page--home';
  if (path === '/auth' || path === '/reset-password') return 'lf-page lf-page--access';
  if (path.startsWith('/admin') || path === '/perfil') return 'lf-page lf-page--admin';
  if (path.includes('agendamento') || path === '/inscricaogc' || path === '/contato') return 'lf-page lf-page--contact';
  if (path.includes('academy') || path.includes('curso') || path.includes('modulo') || path.includes('unidade')) return 'lf-page lf-page--education';
  if (path === '/projetos' || path.startsWith('/case')) return 'lf-page lf-page--portfolio';
  if (['/servicos', '/brandingpage', '/designcentradohumano', '/designtransformador', '/educacaodesignpage', '/experienciasdigitais', '/gestaoconhecimentopage', '/treinamentospage'].includes(path)) return 'lf-page lf-page--services';
  if (path === '/politica' || path === '/manifesto') return 'lf-page lf-page--editorial';
  return 'lf-page lf-page--institutional';
}
