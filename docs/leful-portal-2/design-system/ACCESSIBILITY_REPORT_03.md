# Acessibilidade · avaliação do piloto

Referências WCAG 2.2 AA e ABNT NBR 17225:2025. Verificação amostral de operação, percepção, compreensão e semântica. Não constitui laudo ou declaração de conformidade.

## Método e resultados

Chromium local com Playwright e axe-core após hidratação, tags wcag2a, wcag2aa, wcag21aa e wcag22aa. Mesmo serviço de auditoria por ID com a minuta S1 ligada em desenvolvimento. Cada célula registra violações reportadas e largura excedente do documento em pixels.

| Tela | 320 | 390 | 768 | 1440 |
|---|---|---|---|---|
| Home | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Soluções | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Auditoria | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

- Em 390 px no build, Tab alcançou salto ao conteúdo, assinatura e Menu. Enter abriu a lista, Tab chegou a Início, Escape fechou e devolveu foco ao botão. Reabrir e seguir Soluções fechou a lista. O estado é expresso por aria-expanded e aria-controls. Conferir Shift+Tab e foco com ampliação de sistema em nova sessão manual.
- Links de navegação, um H1 por página piloto, agrupamentos H2/H3, trilha e títulos de serviço foram verificados no DOM. A assinatura usa o nome de texto do link. A imagem redundante tem alt vazio. Ilustração ignorada por tecnologia assistiva. Link de ficha inclui nome do serviço. A ação de contato preencheu o assunto esperado sem envio.
- Zoom de 200% simulado por CSS em 1440 × 900 e viewport complementar de 720 × 450 a escala 2 no build. Sem excesso horizontal medido nem links ou títulos do piloto além da margem direita. Simulação distinta do controle de zoom nativo. O layout raiz já recorta overflow. A medida do documento isolada não comprova ausência de cortes internos.
- Com prefers-reduced-motion em reduce, duração computada de transição das ações de Home, Soluções e detalhe igual a 0 s.
- Detalhe inexistente retornou 404. A suíte cobre ausência de oferta, anúncio de falha, recuperação e foco. A falha de imagem institucional foi observada e o ícone local apresentou largura natural 64. Sem nova injeção de indisponibilidade geral do Supabase nesta etapa.

## Contraste calculado por luminância relativa

| Par | Razão |
|---|---|
| Tinta / branco | 15,96:1 |
| Corpo secundário / branco | 7,65:1 |
| Link / branco | 7,21:1 |
| Tinta / painel de contato | 11,69:1 |
| Corpo secundário / azul claro do detalhe | 6,59:1 |
| Aviso / fundo claro do aviso | 7,18:1 |
| Foco azul / branco | 9,09:1 |
| Laranja / branco | 3,38:1 |
| Azul sinal / branco | 2,99:1 |

O azul sinal é decorativo. O laranja atende ao limiar para texto grande e é usado também como marcador. Informação não depende apenas da cor.

## Limitações

Sem leitores de tela reais, aparelho físico, auditoria de todos os estados de sessão ou mapeamento integral de critérios normativos. Pendentes zoom nativo, navegadores adicionais e revisão com pessoas com deficiência. Executar antes de qualquer alegação de conformidade.
