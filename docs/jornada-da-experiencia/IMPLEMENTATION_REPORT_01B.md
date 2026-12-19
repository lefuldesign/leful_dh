# Jornada da Experiência — Relatório integral da Tarefa 01B

## 1. Resumo executivo
A MIS-01 admite três famílias de vitória com 24 RP. A estratégia de barreiras continua dominante. Recomenda-se testar 28 RP como alternativa pedagógica, mantendo 24 RP oficiais.

## 2. Ambiente e controle de versão
No repositório lefuldesign/leful_dh, a branch local feature/jornada-da-experiencia preserva 6c30682 e 4141089. O commit c921aae implementa o refinamento. Push recusado com HTTP 403. Main preservada em 15aa012, sem merge ou deploy.

## 3. Correções metodológicas
IQE inicial 48 pela média de 40, 45, 65, 35 e 55. Fase INVESTIGATION. Cartas pertinentes, inadequadas e redundantes custam RP. Bloqueadas são gratuitas. Duplicatas são rejeitadas. O desconto do estrategista vale uma vez para uma carta efetiva. A cobrança individual registra motivo e efeito.

## 4. Regras anteriores e atuais
|Tema|Tarefa 01|Tarefa 01B|
|---|---|---|
|S05|Veto fixo|Congelamento condicionado, estabilidade ou recurso complementar|
|Integração|Dimensões e pares|10 por complementaridade, 5 por cobertura, 5 por mitigação|
|Passe|Zero PX|Somente C, até 20 PX|
|Revisita|Maior PX|Último PX, até duas no mesmo território|
|Persona|Elegibilidade|Elegibilidade, cobertura e hipóteses de validação|

S exige intenção coerente. USA-04 + USA-06 com INT-02 e E1 em S04 alcança 20. ACE-01 + EMO-01 sem evidência em S02 alcança zero. Mantidos os limites C20, I20, P25, S20 e R15. Ganhos já contabilizados não se repetem. O total não ultrapassa 600.

## 5. Arquivos criados e modificados
Em src/lib/jornadaExperiencia foram criados commands.ts, context.ts, examples.ts, refinement.test.ts, snapshot.ts e view.ts. Foram modificados balance.ts, engine.test.ts, engine.ts, index.ts, scoring.ts e simulation.ts.

Em docs/jornada-da-experiencia foram criados IMPLEMENTATION_REPORT_01B.md, TEST_REPORT_01B.md, BALANCE_REPORT_01B.md e ENGINE_API.md. Foram atualizados ACCEPTANCE_TESTS.md, CHANGELOG.md, GAME_ENGINE_SPEC.md, MANUAL.md, README.md, SCORING_RULES.md e TECHNICAL_DECISIONS.md.

## 6. Testes
Base de 78 testes. Resultado final de 95 aprovados, 17 novos, zero falhas. Atualizadas as expectativas de revisita e versão, mantendo o cenário antigo no controle. TypeScript, lint do módulo e build passaram. Os 2.384 erros globais anteriores ficaram fora do escopo.

```sh
npm test
node_modules/.bin/eslint src/lib/jornadaExperiencia
node_modules/.bin/tsc --noEmit
npm run build
bun src/lib/jornadaExperiencia/balance.ts > resultados.jsonl
```

## 7. Simulações originais e refinadas
A execução histórica com informação privilegiada teve 20% de vitórias, 347,91 PX e IQE 81,548. O novo controle usa as regras anteriores com os mesmos agentes sem antecipação dos cenários refinados. Cada grupo reúne duas personas, cinco políticas e sementes 1–100. Foram 5.000 partidas principais e 5.000 com erro pareado. A repetição gerou saída idêntica.

## 8. Comparação de orçamentos
Médias por partida, exceto vitórias e contagens de barreiras resolvidas. Cada linha contém 1.000 partidas principais.

|RP|Vitórias|IQE|PX|Saldo|Evidências|Cartas distintas efetivas|Revisitas|Passes|B02/B05/B06|
|---|---|---|---|---|---|---|---|---|---|
|Controle 24|20,0%|81,319|323,20|2,420|5,358|6,670|0,410|0,802|540/424/210|
|24|20,2%|81,486|289,48|2,412|5,330|6,842|0,400|0,826|540/446/206|
|26|20,0%|83,107|302,68|3,020|5,504|7,086|0,408|0,650|540/578/210|
|28|20,2%|84,191|323,80|3,822|5,784|7,496|0,430|0,304|540/684/228|
|30|20,4%|85,386|327,915|4,824|5,900|7,626|0,456|0,258|540/696/242|

## 9. Diversidade estratégica
A política de barreiras venceu 200 de 200 em cada orçamento. A aleatória venceu 2, 0, 2 e 4 vezes, respectivamente. Pertinência, economia e multidimensional não venceram nas séries principais. A liberdade de intervenção aumentou, mas a concentração de vitórias permaneceu.

## 10. Utilização das 15 cartas
Ativações efetivas por grupo, incluindo reutilizações legítimas em outros territórios.

|Carta|Controle|24|26|28|30|
|---|---|---|---|---|---|
|ACE-01|584|584|584|584|584|
|ACE-05|364|366|370|378|394|
|ACE-06|3258|3258|3244|3254|3254|
|USA-04|516|516|518|518|522|
|USA-06|198|198|340|350|372|
|USA-07|1542|1382|1514|1624|1666|
|FUN-02|0|188|288|396|396|
|FUN-03|0|22|38|52|110|
|FUN-14|210|206|210|228|248|
|EMO-01|580|572|580|594|610|
|EMO-03|2420|2416|2530|2534|2656|
|EMO-14|430|408|442|652|680|
|VAL-01|82|82|82|82|82|
|VAL-03|678|678|678|680|678|
|VAL-10|502|486|710|736|944|

## 11. Influência das personas
Antes, só a quantidade de evidências afetava os PX. Agora, em S02, ACE-05 cobre o controle sem identificação observado por Rafael. A dificuldade de recuperação de Marina exige outra resposta. A diferença é de 5 PX com a evidência específica e zero com E1 comum. Em 24 RP, 192 dos 500 pares tiveram PX diferentes. Marina obteve média 289,58 e Rafael 289,38. Ambos venceram 101 vezes. Nenhum efeito dimensional ou requisito de vitória depende da identidade.

Hipóteses narrativas educacionais para aprovação, sem valor de depoimento real.

- Marina — “Se a conexão cair, consigo retomar sem preencher tudo de novo?”
- Rafael — “Ao concluir, o leitor de tela anuncia que a matrícula foi registrada?”

## 12. Barreiras críticas
A vitória requer seis territórios, IQE ≥ 75 e todas as barreiras resolvidas, inclusive B-02 de acesso. B-05 admite FUN-02 ou USA-07 com intenção coerente. Das 202 vitórias a 24 RP, 82 dispensaram USA-07 em S05 e duas dispensaram a carta na partida inteira. FUN-03 trata falhas operacionais, sem resolver sozinha perda de progresso. B-06 continua exigindo FUN-14.

## 13. Estratégias vencedoras reproduzíveis
Referências com informação privilegiada, separadas das séries. Usar witness(persona, routes[i]) de examples.ts, com i de 0 a 2 e persona PER-01 ou PER-04. Papel PAP-02, desconto em Acesso e consultas específicas em S02 e S05.

|Semente|Acesso|Desempenho|RP gastos|IQE|PX Marina/Rafael|
|---|---|---|---|---|---|
|14|Canal alternativo|USA-07|17|78,8|395/395|
|11|Compatibilidade assistiva|FUN-02 + EMO-03|19|79,2|360/365|
|7|Canal e compatibilidade|FUN-03 + USA-07|20|80,8|375/375|

## 14. Recuperação após erro
Forçou-se a carta inadequada da mão em Acesso. Entre 1.000 repetições por cenário, o controle e 24 RP tiveram zero vitórias. Com 26, 28 e 30 RP houve 58, 200 e 234. A recuperação é possível com 24 RP. Em witness("PER-01", routes[0], true), EMO-03 em Acesso é seguida por revisita com ACE-01. Resultado de 19 RP gastos, 380 PX e IQE 78,8.

## 15. Contrato público
start cria a partida. view omite pilhas e informações ainda ocultas. available explica indisponibilidade. reduce aplica comandos. report reúne visitas, custos, consequências e validações. seal e resume autenticam snapshots com chave externa. ENGINE_API.md detalha fases e parâmetros.

## 16. Decisões técnicas
O evento usa fluxo pseudoaleatório separado e permanece igual na revisita. No congelamento, FUN-02 exige continuidade local e FUN-03 exige tratamento viável de falhas. O efeito integral só é concedido quando a intervenção é viável. O replay v2 rejeita estados inconsistentes e orçamentos experimentais. Os arquivos JSON originais foram preservados.

## 17. Decisões metodológicas pendentes
Ratificar o mapa de cobertura das evidências, os pares de mitigação, a distribuição das variantes, os exemplos narrativos e o eventual piloto de 28 RP. Nenhuma mudança definitiva no orçamento foi aplicada.

## 18. Riscos e limitações
Estabilidade e recurso complementar têm a mesma viabilidade atual. As políticas usam PAP-01 e não interpretam a prosa das pistas. A seleção das ações influencia fortemente o resultado. A recuperação mede um erro específico. A autenticação depende de chave externa protegida e não impede restaurar uma versão antiga válida. Não há validação pedagógica, empírica ou visual.

## 19. Recomendação de orçamento
Manter 24 RP oficiais e testar 28 RP com participantes. A passagem de 24 para 28 reduziu os passes de 826 para 304 e permitiu 200 recuperações vencedoras, sem elevar a taxa principal de vitória. Com 30 RP houve 34 recuperações adicionais e maior saldo ocioso.

## 20. Parecer
**Apta com ressalvas.** O motor está preparado para integração após deliberação metodológica. A arena não foi iniciada. A publicação remota permanece pendente.
