# Acessibilidade do Laboratório 03D

Ensaio técnico em Chromium no Linux, revisão c17ffd7, sem participantes.

## Verificações concluídas

- keyboard03c.py percorreu consentimento, ativação, entrada na arena, dado, interrupção, abertura de dimensão, seleção por foco, Escape, reabertura, quatro downloads e exclusão. Tab, Espaço e Enter funcionaram. O roteiro verifica :focus-visible e a permanência da investigação. O estado de interrupção recebe foco programático.
- Zoom nativo de 200% por preferência de perfil Chromium. Janela 1440 × 900, largura útil 720 CSS px. O diálogo mediu 675 px internos e 675 de conteúdo em consentimento inicial, opções, observação e questionário expandido. A 640 × 1000, largura útil 320 CSS px e diálogo 280/280. Sem transbordamento horizontal do diálogo. Rolagem vertical necessária.
- Axe-core, escopo dialog, regras A e AA até WCAG 2.2. Nenhuma violação sinalizada nos cinco estados. O contraste ficou inconclusivo com opções e nas duas larguras do questionário. Os pares abaixo foram conferidos por luminância relativa sRGB a partir das cores computadas e estilos do módulo.

| Elemento | Frente / fundo | Razão |
|---|---|---:|
| Títulos | #f4f6f8 / #222933 | 13,53 |
| Parágrafos e rótulos | #b6c4d3 / #222933 | 8,25 |
| Resumo e foco sobre diálogo | #ffb65c / #222933 | 8,44 |
| Texto de controles | #f4f6f8 / #292f39 | 12,43 |
| Ação principal | #14191f / #f57c00 | 6,53 |
| Borda sobre controle | #7d8ea3 / #292f39 | 4,02 |

## Validação pendente

Orca indisponível no ambiente. Não houve uso de leitor de tela real, linha braille, controle por voz, ampliação do sistema, alto contraste do sistema ou dispositivos físicos móveis. As medições não cobrem todos os estados nativos ou combinações de temas. Não declarar conformidade integral.

Antes de convidar participantes, percorrer com leitor real o nome do diálogo, a ordem de leitura do termo, o estado da caixa e das opções, as mudanças de foco ao interromper, o código, as perguntas, a confirmação de exclusão e o retorno à partida. Registrar sistema, navegador, leitor, versão, tarefa, resultado e solução alternativa. Repetir com ampliação e configuração de acesso prevista. Suspender diante de bloqueio.
