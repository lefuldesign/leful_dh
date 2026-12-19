# Dicionário 03D.1

O JSON contém meta, eventos, indicadores e respostas. CSV em UTF-8 com vírgulas, cabeçalho, aspas duplas e id comum. Cada linha dos três CSV começa por id, jogo, versao, esquema e commit, nessa ordem. Os cinco valores devem coincidir com meta no JSON. null no JSON e NA no CSV indicam ausência. Campo inexistente indica contexto ainda indisponível. Zero representa contagem observada nula. Não imputar valores.

| Campo | Significado |
|---|---|
| meta.id, data, ativa | Código aleatório local, início ISO UTC, observação em andamento na exportação |
| jogo, versao, esquema, commit | Contrato MVP 0.4, entrega 03D, formato 03D.1 e SHA completo da revisão compilada em árvore Git limpa |
| dispositivo, modalidade | Categorias opcionais autodeclaradas, sem detecção automática |
| missao, persona, papel, modo, semente | Códigos fictícios do catálogo, Desafio ou Aprendizagem e inteiro inicial |
| inicio | integral desde a entrada ou parcial em uma retomada |
| eventos | Sequência de ms relativos, tipo e alvo opcional. Preservar ordem em empates |
| indicadores | Objeto numérico ou categórico. CSV longo com indicador e valor |
| respostas | Chave composta de dimensão e ordinal de 1 a 3, opção textual da [escala](EVALUATION_INSTRUMENT.md). CSV com item e resposta |

## Tipos de evento

| Tipos | Semântica e alvo |
|---|---|
| sessao, partida, fim_partida, fim_sessao | Limites da observação e do jogo. Pode faltar fim_partida |
| portal, retomar, ocultar, mostrar | Saída da arena, continuação e visibilidade da aba |
| tutorial, fim_tutorial, manual, biblioteca | Abertura dos recursos e fechamento do tutorial |
| imersao_on, imersao_off | Entrada e saída da visualização imersiva |
| territorio, momento | Código do cenário e fase inicial ou alterada |
| dado, evidencia, pista_automatica, detalhe | Face, código da pista consultada ou revelada automaticamente, código da carta aberta |
| principal, apoio, remover, intencao | Carta por posição, retirada ou intenção escolhida. A promoção de apoio muda a posição |
| revisao | Ação que retira carta selecionada ou troca intenção já definida |
| estrategia, reviravolta, confirmar, passar | Plano enviado, código do evento, decisão final ou passagem |
| adaptacao, consequencia, conquista, revisita | Adaptação reconhecida no histórico, entrada nas fases de efeito e conquista, cenário revisitado |
| salvar | Persistência concluída durante observação, inclusive automática |

## Indicadores

- sessao_ms cobre toda a observação. partida_ms vai da primeira entrada observada ao corte. ativo_ms e interrupcao_ms particionam esse período. territorio_ID_ms e momento_FASE_ms acumulam tempo ativo separadamente.
- evidencia, detalhe, revisao, revisita, manual, biblioteca, imersao_on e imersao_off contam ocorrências, incluindo repetições. alternancias soma as duas últimas. Pistas automáticas ficam fora das consultas.
- rp_gastos é orçamento menos saldo, inclusive antes de uma retomada. pendentes conta barreiras abertas. resolvidas conta as fechadas desde a entrada observada. resultado admite vitoria ou derrota somente no encerramento. São dados da simulação.
- Não se aplica e Prefiro não responder preservam escolhas distintas de um item em branco. Não exportar justificativas pessoais.

## Rastreabilidade

Em desenvolvimento, com alterações pendentes ou sem Git verificável, commit fica null no JSON e NA nos CSV. Impedir uso no piloto. O SHA identifica o código no build, sem atestar ambiente, dependências ou integridade dos arquivos após download. Reiniciar e recompilar a cada revisão. A versão de entrega identifica a série, o SHA identifica a revisão exata.

Exportações ativas são instantâneos independentes. Para comparação, exigir ativa falsa, respostas finalizadas e mesmo código. Conferir cada evento em ordem, inclusive empates, e cada par indicador/valor e item/resposta. A pasta exemplos-sinteticos-03c preserva o formato anterior com referencia histórica e não serve de comprovação da revisão atual.
