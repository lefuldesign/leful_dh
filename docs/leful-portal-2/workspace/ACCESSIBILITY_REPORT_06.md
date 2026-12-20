# Verificação de acessibilidade

Referências WCAG 2.2 AA, ABNT NBR 17225:2025 e [relatório 03](../design-system/ACCESSIBILITY_REPORT_03.md). Medição local em Chromium com preferência de movimento reduzido. Acesso e cadastro foram abertos diretamente. As demais páginas usaram HTML dos componentes com dados sintéticos e as folhas locais do portal.

| Conteúdo principal | 320 | 390 | 768 | 1440 | Tab a 390 px | Zoom 200% |
|---|---|---|---|---|---|---|
| Entrar | 0 | 0 | 0 | 0 | 6/6 | 720/720 |
| Cadastro | 0 | 0 | 0 | 0 | 5/5 | 720/720 |
| Conta | 0 | 0 | 0 | 0 | 7/7 | 720/720 |
| Cliente | 0 | 0 | 0 | 0 | 12/12 | 720/720 |
| Gestão | 0 | 0 | 0 | 0 | 26/26 | 720/720 |

As quatro larguras mostram regras com violação no axe-core (wcag2a, wcag2aa, wcag21aa e wcag22aa). Nenhum excesso horizontal nas 20 combinações. Zoom nativo em janela de 1440 px, DPR 2, largura interna e largura do conteúdo em pixels. Tab indica controles habilitados e visíveis alcançados sobre o total no main das amostras. Os cinco primeiros avanços em zoom tiveram contorno sólido.

O primeiro ensaio isolado estava sem parte do CSS. Foi descartado. Repetimos com oito folhas da base, estilos locais, área maior para o link de programa e fundo explícito para a aprovação. O título auxiliar administrativo com contraste insuficiente passou ao padrão p-tag.

- Enter na recuperação levou o foco ao e-mail. O caminho de recuperação inválido exibiu nova solicitação. O erro de tarefa simulado mostrou alerta e preservou a entrada.
- As colunas têm títulos e contagens, os cartões recebem nomes e os botões identificam destino e tarefa. A movimentação por botão foi acionada em teste de componente com serviço simulado. O foco retornou ao cartão. Não houve escrita real.
- A administração recebeu rótulos persistentes. Os arquivos formam lista. O envio usa um input de arquivo com nome acessível e indicador no rótulo. Não há tabela nova.
- Verificar leitor de tela real, navegação reversa, foco após atualização remota, seletor de arquivos, ampliação com barra administrativa, alto contraste e dispositivos físicos. Não houve avaliação assistiva completa ou declaração de conformidade.
