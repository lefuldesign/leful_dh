# Acessibilidade integrada

Referências WCAG 2.2 AA e ABNT NBR 17225:2025. Inspeção de código, DOM, Chromium Linux, teclado automatizado, viewport, zoom nativo e axe-core. A saída de rede do Worker local usou o controle descrito em [infraestrutura](INFRASTRUCTURE_REPORT_07.md). O navegador bloqueou origens externas.

## V · amostra pública

Home, Serviços, Projetos, Academy, Contato, Entrada e 404. Após aguardar hidratação, as sete páginas tinham um h1 na amostra. Nas 28 medições a largura do documento coincidiu com a janela em 320, 390, 768 e 1440 px. Em janela de 1440 px, o zoom nativo de 200% resultou em 720 px e o de 400% em 360 px, sem excesso horizontal nas sete páginas. Movimento reduzido ativado.

O menu móvel devolveu o foco ao botão após Escape. Links foram ativados com Enter. O envio vazio de Contato focou o resumo com role alert. Nenhuma mensagem foi enviada. Imagens amostradas tinham atributo alt, sujeito à revisão de sentido. Cabeçalho e rodapé exibiram a alternativa existente. A marca oficial falhou.

## R inicial e reteste

Axe com wcag2a, wcag2aa, wcag21aa e wcag22aa em 1440 e 320 px detectou contraste insuficiente no identificador da página 404. Após o primeiro ajuste, a nova medição apontou também a ação Academy (3,86:1). No formulário com erros, nome, e-mail, escopo e mensagem atingiram só 4,32:1. A correção usa identificador escuro e botão escuro local na 404 e a cor de erro do Design System apenas nos avisos do painel de contato. A paleta institucional foi preservada.

**V no reteste** — executar python scripts/contrast-07.py --port 4323 --axe /caminho/axe.min.js com Playwright Python, Chromium em /usr/bin/chromium e prévia funcional local. O teste limita o navegador a GET local e confirma as mensagens antes de medir. Oito verificações da regra color-contrast passaram nas quatro larguras. As demais cinco páginas não apontaram violações nas regras amostradas. Os ensaios de zoom e o conjunto amplo de regras precedem o último ajuste localizado.

## P, B e N

Leitura linear, nomes, operação e retorno de foco foram amostrais. Quadros e campos privados têm evidência sintética [da etapa 06](../workspace/ACCESSIBILITY_REPORT_06.md). Fluxos privados bloqueados por falta de contas QA. Não foram testados NVDA, VoiceOver, leitores de tela reais, dispositivo físico, tabelas administrativas em sessão ou reprodução completa de mídia. Janelas não apresentou recursos de aula para aferir legendas ou transcrição. Não emitir declaração integral de conformidade.
