# Acessibilidade da Academy

Referências de revisão — WCAG 2.2 AA, ABNT NBR 17225:2025 e [relatório anterior](../design-system/ACCESSIBILITY_REPORT_03.md). Verificação parcial em Chromium Linux, sem declaração de conformidade.

| Página | 320 | 390 | 768 | 1440 | Zoom nativo de 200% |
|---|---|---|---|---|---|
| Academy | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 720 / 720 |
| Janelas | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 720 / 720 |
| Unidade 1 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 720 / 720 |

Primeiras quatro colunas indicam excesso horizontal em pixels e regras com violação no axe-core (wcag2a, wcag2aa, wcag21aa, wcag22aa). Preferência de movimento reduzido ativa. Última coluna indica largura interna e largura de conteúdo na janela de 1440 px com zoom do navegador, DPR 2.

- Estrutura revisada por DOM e código. Título principal, seções h2, fichas h3, listas e navegação nomeada mantêm a sequência em coluna única. O livro decorativo fica fora da árvore acessível. Os estados aparecem por escrito.
- Teclado em 200% com amostra de três avanços por página após o primeiro link do conteúdo. Contorno sólido e ordem consistente. Na unidade, o salto até a próxima unidade ainda rolava após 180 ms. Repetição em desenvolvimento com 1,6 s confirmou foco visível abaixo do cabeçalho. Em 390 px, Enter percorreu catálogo, programa e duas unidades.
- Contraste de links em painéis claros e texto branco na abertura revisados nas capturas. O axe não sinalizou contraste nas páginas. Gradientes, modos de alto contraste e combinações de estados precisam de revisão humana.
- Slug inexistente devolveu 404 e título de conteúdo não encontrado. ContentError conserva alerta, foco, nova tentativa e saída para a Home. Não foi provocada indisponibilidade de produção.
- Sem recurso de aula publicado, a indicação textual acompanha o formato previsto. Não foi possível avaliar legendas, audiodescrição, transcrições, texto alternativo de mídias futuras ou o funcionamento de players com tecnologia assistiva.

Pendentes leitor de tela real, outros navegadores, dispositivos físicos, percurso autenticado, revisão completa do legado e validação por pessoas com deficiência mediante autorização. Não houve coleta.
