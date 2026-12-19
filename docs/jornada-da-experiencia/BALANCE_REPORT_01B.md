# Balanceamento e sensibilidade · MIS-01

Na raiz, execute `bun src/lib/jornadaExperiencia/balance.ts > resultados.jsonl`. Cada uma das 5.000 linhas combina uma partida normal e outra com erro forçado. Identificadores de comparação são control, budget, persona, strategy e seed. Cada grupo contém 2 personas × 5 políticas × 100 sementes. Não somar recovered às vitórias normais.

## Desenho experimental

Todos usam PAP-01 na abertura, com uma consulta por visita como meta, salvo economia que só usa gratuitas e aleatória que sorteia meta de zero a duas. Consultas pagas priorizam o último espaço elegível. EVT-25 pode adicionar evidência. O agente vê o briefing da situação, intenções e resolutores, sem espiar pilha, eventos ou textos ocultos. Avalia a mão com custos impressos e até três cartas. Seleciona a primeira intenção compatível quando disponível. A política aleatória sorteia planos pagáveis e mantém a escolha. As demais descartam opções inadequadas, redundantes e restrições já reveladas, e replanejam após bloqueio. Empate por xorshift32 em fluxo próprio. O agente não usa a prosa das evidências na escolha. As reações à persona medidas decorrem da rubrica.

Com G igual à soma nominal dos efeitos, K ao custo, D ao número de dimensões, M à presença de intenção compatível, P à principal da situação, A à quantidade de apoios e B à possibilidade observável de resolução, os agentes maximizam respectivamente 30P + 20M + 5A − K, G/K, 10000B + G − 10K + 20M e 100D + G − K. São preferências dos agentes. O motor não concede pontos pela diversidade em si. Sem plano pagável o agente passa. Com barreira aberta e ao menos 2 RP tenta revisitar o primeiro território pendente ou, na política aleatória, um território sorteado. O erro pareado substitui o plano de S02 pela carta fora de contexto da mão, cobra seu custo e mantém a política. A trajetória pode então divergir.

## Resultados por política

Cada célula registra vitórias normais e vitórias após erro, em duas séries de 200.

|Política|Controle|24|26|28|30|
|---|---|---|---|---|---|
|Aleatória|0/0|2/0|0/0|2/0|4/2|
|Pertinência|0/0|0/0|0/0|0/0|0/32|
|Economia|0/0|0/0|0/0|0/0|0/0|
|Barreiras|200/0|200/0|200/58|200/200|200/200|
|Multidimensional|0/0|0/0|0/0|0/0|0/0|

A concentração de vitórias na política de barreiras persiste. A troca forçada em S02 pode custar menos que uma seleção de três cartas e deslocar gasto para a revisita. Por isso a recuperação da política de pertinência a 30 RP não implica que errar seja vantajoso em geral. No cenário de 24 RP a aleatória vence na semente 37 com ambas as personas. As 500 comparações pareadas por orçamento têm as mesmas mãos e eventos para as duas personas. Não constituem mil observações humanas independentes.

## Eventos de S05 no orçamento oficial

|Primeira visita|Partidas|Vitórias|FUN-02 efetiva na partida|FUN-03 efetiva na partida|
|---|---|---|---|---|
|Congelamento|244|66|34|4|
|Estabilidade|276|76|96|8|
|Recurso complementar|222|60|58|10|
|Passe antes da revelação|258|0|0|0|

Estabilidade e recurso complementar oferecem a mesma viabilidade no modelo atual. Não atribuir causalidade a diferenças brutas entre sementes. A redução de adaptações do controle para 24 RP foi de 200 para 40 no conjunto das visitas. Repetir a visita não sorteia novo evento. Não há prêmio pela repetição. O teto matemático é 6 × 100 PX. A pontuação por investigação substitui a anterior na revisita. O aproveitamento de uma habilidade fica registrado em toda a partida.

As tabelas por orçamento, contribuição das 15 cartas e rotas de referência estão em IMPLEMENTATION_REPORT_01B.md. Os registros brutos separam selected e active. O controle reproduz as regras da Tarefa 01 com agentes sem antecipação. A execução histórica com conhecimento privilegiado, disponível em 4141089, permanece fora das séries.
