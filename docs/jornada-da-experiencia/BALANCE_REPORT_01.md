# Balanceamento computacional da MIS-01

Foram 1.000 partidas, 100 sementes por combinação de persona e estratégia. A tabela vale separadamente para Marina e Rafael. Em conjunto ocorreram 200 vitórias, com médias de 347,91 PX, IQE 81,548 e consumo de 21,39 RP.

|Estratégia|Vitórias/100|PX médio|IQE médio|RP médio|B02/05/06 resolvidas|Revisitas|Passes|Visitas com bloqueio|
|---|---|---|---|---|---|---|---|---|
|aleatória|0|244,55|76,34|23,95|28/12/6|3|66|142|
|pertinência|0|430,00|83,80|24,00|100/100/0|0|100|0|
|economia|0|220,00|72,00|12,00|0/0/0|200|0|0|
|barreiras|100|470,00|88,80|23,00|100/100/100|0|0|0|
|multidimensional|0|375,00|86,80|24,00|100/0/0|0|100|0|

Só a política de barreiras venceu nesta amostra. A de pertinência esgotou o orçamento antes de Feedback. A multidimensional deixou duas barreiras abertas mesmo com IQE 86,8. O IQE aleatório variou de 63,8 a 88. Nas demais políticas o resultado foi constante porque a mão garante as opções pertinentes e o dado apenas orienta.

## Protocolo
Execute `bun src/lib/jornadaExperiencia/balance.ts` na raiz após instalar pelo lockfile. A saída JSON por linha inclui frequências, amplitude e exemplos. Sementes de 1 a 100. Todas usam PAP-01 na abertura. A evidência específica tem preferência nas compras. A política aleatória sorteia o limite de consultas entre zero e duas, depois sorteia um plano pagável entre combinações com principal ordenada e apoios sem permutação. Usa intenção compatível quando possível. As demais usam uma evidência por território, exceto economia que só aproveita gratuitas. Avaliam planos completamente efetivos com conhecimento dos eventos fixos. Em empate vence a ordem de enumeração da mão.

G é a soma das variações após limites e K o custo das cartas. Pertinência maximiza 100 × PX − K, economia G/K, multidimensional 100 × dimensões + G − K e barreiras 10000 × resoluções + G − 10K + I. Esses coeficientes pertencem apenas aos agentes de teste. Na exploração inicial a política de barreiras com G − 8K sem I deixou apenas 1 RP para S06 na semente 1. A política final incorpora essa observação. As sementes foram reutilizadas. Não há amostra independente de generalização. Revisitas exigem saldo de pelo menos dois na política dos agentes, com alvo aleatório ou primeira barreira pendente. Passes indicam ausência de plano aceito pela política.

## Frequências por carta
Cada célula mostra seleções/ativações em 200 partidas, somadas as duas personas.

|Carta|aleatória|pertinência|economia|barreiras|multidimensional|
|---|---|---|---|---|---|
|ACE-01|86/64|200/200|0/0|200/200|200/200|
|ACE-05|298/178|0/0|0/0|0/0|0/0|
|ACE-06|336/330|600/600|800/800|800/800|600/600|
|USA-04|224/186|400/400|0/0|0/0|200/200|
|USA-06|118/92|0/0|0/0|0/0|0/0|
|USA-07|226/210|400/400|200/200|400/400|400/400|
|FUN-02|148/0|0/0|0/0|0/0|0/0|
|FUN-03|160/0|0/0|0/0|0/0|0/0|
|FUN-14|32/12|0/0|0/0|200/200|0/0|
|EMO-01|98/76|200/200|200/200|0/0|200/200|
|EMO-03|332/316|800/800|200/200|800/800|600/600|
|EMO-14|84/42|0/0|200/200|0/0|0/0|
|VAL-01|110/92|0/0|0/0|0/0|0/0|
|VAL-03|186/172|0/0|0/0|0/0|400/400|
|VAL-10|160/130|200/200|0/0|400/400|0/0|

FUN-02 e FUN-03 não têm uso efetivo possível. Também ficam inacessíveis a sinergia FUN-02 com USA-07 e a penalidade emocional de FUN-02. USA-07 torna-se obrigatória em S05. ACE-06 e EMO-03 oferecem ganhos altos por RP em vários territórios. Comparar em versão experimental um evento alternativo em S05 com o cenário fixo, medindo diversidade e sucesso antes de qualquer alteração. Não alterar custos com base nesta amostra. São agentes com conhecimento prévio, sem trocas nem adaptação após evento. Não medem aprendizado, dificuldade humana ou acessibilidade real.
