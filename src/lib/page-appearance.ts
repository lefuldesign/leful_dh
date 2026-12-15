/** Presentation only: never use these families for authorisation. */
export function pageAppearance(pathname: string): string {
  const path = pathname.toLowerCase().replace(/\/$/, '') || '/';
  if (path === '/') return 'lf-page lf-page--home';
  if (path === '/auth' || path === '/reset-password' || path === '/cadastro') return 'lf-page lf-page--access';
  if (path.startsWith('/admin') || path === '/perfil' || path === '/minha-conta' || path === '/cliente' || path === '/conteudos-reservados') return 'lf-page lf-page--admin';
  if (path.includes('agendamento') || path === '/contato') return 'lf-page lf-page--contact';
  if (path === '/cursogc' || path === '/academy/gestao-do-conhecimento' || /^\/modulo[1-5]gc$/.test(path) || path === '/inscricaogc') return 'lf-page lf-page--education lf-gc';
  if (path.includes('academy') || path.includes('curso') || path.includes('modulo') || path.includes('unidade')) return 'lf-page lf-page--education';
  if (path.startsWith('/projetos') || path.startsWith('/case')) return 'lf-page lf-page--portfolio';
  if (path.startsWith('/servicos') || ['/servicos', '/brandingpage', '/designcentradohumano', '/designtransformador', '/educacaodesignpage', '/experienciasdigitais', '/gestaoconhecimentopage', '/treinamentospage'].includes(path)) return 'lf-page lf-page--services';
  if (path === '/politica' || path === '/manifesto') return 'lf-page lf-page--editorial';
  return 'lf-page lf-page--institutional';
}
