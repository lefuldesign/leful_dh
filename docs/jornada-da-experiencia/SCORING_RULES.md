# Pontuação normativa MVP 0.4

Cada seleção contém uma a três cartas diferentes da mão. A primeira é a principal. Duplicatas são rejeitadas sem gasto. Cada carta bloqueada custa zero e não atua. Toda outra carta custa o valor impresso, inclusive inadequada (fora das duas listas locais) ou redundante (já efetiva na situação). O desconto único do estrategista reduz uma carta efetiva em 1 RP. A mesma carta pertinente em outro território custa novamente e pode atuar. Uma carta bloqueada antes não foi contabilizada. Repetir uma melhoria já aplicada nunca concede novo efeito. Uma melhoria adicional exige outra carta efetiva ou uma intervenção antes inviável. A cobrança individual e o motivo aparecem em charges.

PX = C + I + P + S + R. C vale 10 por evidência elegível distinta consultada na visita, até 20. I vale 20 quando a primeira carta é efetiva e a intenção pertence à carta e à situação. P vale 15 pela primeira efetiva listada como principal e 5 por apoio efetivo até 25. R vale 15 se a primeira efetiva está na lista de principais e nenhuma selecionada foi bloqueada. Passe voluntário mantém C, preserva saldo após consultas e revisita, registra dificuldades e zera I, P, S e R. Sem efeito ou resolução automática.

## Integração S

Exige I = 20. Os componentes são binários e somam no máximo 20.

- 10 por pelo menos um par efetivo de synergies.json ou USA-04 com USA-06 em S04. A segunda previne erros na simplificação da primeira.
- 5 se alguma evidência da visita corresponde a uma intervenção nova efetiva segundo needs em context.ts. A correspondência usa a observação, sem peso de identidade.
- 5 quando USA-06 trata o risco de USA-04 ou EMO-03 trata o de FUN-02. A proteção precisa ser nova. O risco pode ter sido introduzido na visita ou anteriormente. Não há estorno de penalidade histórica.

S04 com INT-02 e E1, USA-04 + USA-06 obtém 20 em S mesmo com uma dimensão. USA-04 + EMO-03 com as duas evidências obtém 15 e mantém FUN −5. Em S02, ACE-01 + EMO-01 sem evidência e INT-01 obtém zero em S. Misturar dimensões não dá pontos.

## Consequências

Somar os efeitos inteiros antes de limitar cada indicador a 0–100. USA-04 em S04 sem USA-06 reduz FUN em 5. FUN-02 sem EMO-03 reduz EMO em 3. Considerar proteções previamente aplicadas na situação. S não afeta o IQE. Afinidade é informativa. Barreira exige I = 20 e resolver efetivo da situação. B-06 exige FUN-14. A última avaliação de cada território substitui o PX anterior, inclusive se for inferior. Histórico permanente, total até 600. Vitória exige seis territórios, nenhuma barreira crítica aberta e média exata ≥ 75. Exibir uma casa. Início em 40, 45, 65, 35 e 55 resulta em 48.
