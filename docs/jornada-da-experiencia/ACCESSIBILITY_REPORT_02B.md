# Acessibilidade · verificação parcial

Chromium com axe-core 4.14.1, escopo .je-game e tags wcag2a, wcag2aa, wcag21a, wcag21aa e wcag22aa. Verificados portal, tutorial, manual, biblioteca, missões, configuração, briefing, arena, ampliação, dado, evidências, estratégia, seleção, detalhe, evento, consequência, conquista e relatório. Na seleção, a transição entre botão desabilitado e ativo produziu 1,45 para 1. Retirada a transição de fundo, a repetição não apontou violações nos 18 estados. A regra color-contrast ficou inconclusiva em superfícies com gradiente ou SVG.

Conferência por luminância relativa sRGB, razões aproximadas sobre as cores especificadas no CSS.

|Par|Razão|
|---|---|
|Texto e secundário sobre #343D49|10,15 e 6,19|
|Borda interativa #7D8EA3 e foco #FFB65C sobre #292F39|4,02 e 7,76|
|Principal #FFB65C sobre superfície e apoio #60CFFF sobre #153752|7,76 e 6,98|
|Texto #14191F sobre ação e #C3CBD5 sobre desabilitado|6,53 e 7,42|
|Alerta de bloqueio e ganho sobre superfície|7,74 e 9,31|
|Ícones brancos sobre ACE, USA, FUN, EMO e VAL|5,27, 5,79, 4,80, 5,02 e 4,81|

Pares nominais não cobrem todos os pixels de gradientes e antialiasing. Estados têm rótulos. O SVG do radar é redundante e fica fora da árvore de acessibilidade. O painel nomeado, a ampliação, a tabela e a lista de territórios dão alternativas. Há status para salvamento, reserva, seleção e evidências, com foco no título após transição.

keyboard02b.py percorreu a missão por teclado, com redução de movimento, Tab, Enter, Espaço, setas e Escape, retorno de foco após tutorial e manual e sem armadilha observada. Zoom de 200% em perfil Chromium de 1440 px resultou em 720 CSS px, sem extrapolação da região em nove verificações do portal à consequência. Reflow até 320 CSS px. A rolagem vertical e a percepção de mensagens dinâmicas precisam ser avaliadas com usuários.

Sem execução de NVDA, VoiceOver, Orca, Safari ou Firefox, indisponíveis. Sem testes em aparelhos físicos. Não se declara conformidade integral com WCAG 2.2 AA ou ABNT NBR 17225:2025.
