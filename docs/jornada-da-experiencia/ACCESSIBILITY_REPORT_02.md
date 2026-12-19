# Acessibilidade digital · arena individual

Referências de projeto e avaliação parcial — WCAG 2.2 AA e ABNT NBR 17225:2025. Esta matriz não certifica conformidade integral. O escopo automatizado foi o elemento .je-game. A navegação e o rodapé comuns do site não foram auditados em sua totalidade.

|Critério|Componente|Método|Resultado|Evidência|Limitação|Correção necessária ou próxima verificação|
|---|---|---|---|---|---|---|
|1.1.1 Conteúdo não textual|Mapa e ícones|DOM e Playwright|Aprovado|Lista com seis territórios, SVG decorativo oculto para AT, nomes em controles|Não houve escuta real|Conferir ordem com leitor de tela|
|1.3.1 Relações|Cabeçalhos, grupos e seleção|Inspeção e axe|Aprovado|main, h1, fieldset, legend, labels e aria-pressed|Amostra de estados|Revisar com participantes|
|1.4.1 Uso da cor|Mão e mapa|Inspeção visual|Aprovado|Texto de posição, principal, apoio, bloqueio e alerta crítico, capturas 05 e 07|Sem alto contraste forçado|Testar cores forçadas|
|1.4.3 Contraste de texto|Textos e avisos|axe-core 4.14.1 e inspeção|Parcial|Após retirar opacidade inicial das animações, sem violações reportadas em 13 estados|O teste de contraste ficou incompleto na arena com SVG|Medir manualmente cada combinação de fundo e texto|
|1.4.4 Ampliação|Portal até consequência|Zoom de página de 200% no Chromium|Aprovado|Perfil temporário configurado em 200%, janela 1440 × 900, innerWidth 720, devicePixelRatio 2 e scrollWidth 720 em nove pontos|Fluxo parcial em um navegador|Completar matriz de diálogos e relatório|
|1.4.10 Reflow|Arena|Playwright|Aprovado|Larguras 320, 390, 720, 768 e 1440 com scrollWidth igual a clientWidth na arena inicial|Rótulos do mapa ficam pequenos, com lista equivalente|Testar aparelhos reais e textos ampliados|
|1.4.11 Contraste não textual|Indicadores, cartas e foco|Inspeção visual|Parcial|Foco laranja claro e indicação textual, captura 15|Sem medição de todos os estados|Medir controles e bordas em todos os modos|
|2.1.1 Teclado|Percurso completo|keyboard.py|Aprovado|Uma intervenção, cinco passes e relatório por Tab, Enter, Espaço e setas|Não exercita cada papel|Repetir com os demais papéis|
|2.1.2 Ausência de armadilha|Manual e biblioteca|Teclado no Chromium|Aprovado|Escape fecha a janela e o foco retorna ao acionador do manual|Diálogo aninhado em outros navegadores pendente|Conferir Safari e Firefox|
|2.2.1 Limites de tempo|Partida|Revisão de código|Não aplicável|Nenhum prazo punitivo|Sem integração acadêmica|Manter sem limite|
|2.3.3 Movimento, referência adicional|Dado, pino, indicadores|Emulação reduce e inspeção|Aprovado|animationName none no HUD, regra para animação e transição, opção de redução manual|Não avalia percepção vestibular|Consultar participantes|
|2.4.3, 2.4.7 e 2.4.11 Foco|Telas, mão e navegação|Teclado e capturas|Parcial|Foco visível e títulos focados, margem de rolagem, atalho em telas menores|Cobertura insuficiente em todas as ampliações e ordens de retorno|Verificar foco sob a barra fixa em dispositivos reais|
|2.5.7 Arrastar|Cartas|Inspeção|Não aplicável|Seleção por botão, sem arrastar|Toque físico não testado|Preservar controles nativos|
|2.5.8 Tamanho do alvo|Botões|CSS e inspeção|Parcial|Altura mínima de 44 px nos botões|Sem revisão completa do espaçamento em telas físicas|Medir checkboxes e alvos adjacentes|
|3.3.1 Identificação de erro|Saldo e restauração|Vitest e navegador|Aprovado|RP insuficiente, alerta de estado incompatível e exclusão confirmada|Falhas de quota não induzidas|Testar armazenamento indisponível|
|4.1.2 Nome, função e valor|Controles|Playwright e axe|Aprovado|Nomes acessíveis, pressed, current e controles HTML|Amostra Chromium|Verificar árvore em outras plataformas|
|4.1.3 Mensagens de estado|Evidências, saldo e fases|Inspeção de DOM|Parcial|role status, alert, aria-live e foco da fase|Não se mediu repetição de anúncios|Escutar com NVDA e VoiceOver|
|Tecnologia assistiva real|Experiência integral|Sessão humana|Não testado|Nenhuma sessão realizada|Não permite inferir conformidade|Agendar avaliação assistida|

O axe-core foi executado fora das dependências da aplicação, com filtros WCAG A/AA disponíveis até 2.2, em portal, manual, biblioteca, missão, configuração, briefing, arena, dado, evidência, estratégia, evento, consequência e conquista. A primeira análise encontrou contraste transitório insuficiente durante uma animação. A versão final conserva o deslocamento e elimina a transparência inicial. Nenhum critério da amostra permaneceu classificado como Reprovado após a correção. Verificações parciais continuam abertas.
