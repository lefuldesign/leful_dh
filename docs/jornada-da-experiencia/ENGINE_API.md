# Contrato público da Jornada · 01B

Importar de @/lib/jornadaExperiencia. Criar uma instância por partida. O contêiner controla State, sem alterar propriedades diretamente. Componentes recebem apenas PublicState de view(state) e uma função para despachar Action. Não passar o catálogo bruto, State, eligible, snapshot ou informações da pilha ao componente de decisão. eligible devolve objetos integrais para uso interno e testes. O módulo simulation não é uma dependência da arena.

```ts
const state = start({ id: "partida-1", persona: "PER-01", role: "PAP-01", seed: 11 })
const action = { type: "roll" } as const
const check = available(state, action)
const next = check.allowed ? reduce(state, action) : state
const screen = view(next)
```

## Consultas

- start(Setup) recebe id não vazio, persona e papel válidos e seed uint32 positiva. Sempre 24 RP. experiment não integra a API pública.
- view retorna cópia com fase, persona e papel, situação, mão e restrições, seleção, dado e orientação, evidências elegíveis, evento, indicadores, IQE, RP, PX, extrato, conquistas, barreiras e histórico sem pilhas. Texto não revelado é null. O custo de releitura é zero. O evento permanece null até prévia ou TWIST. Em S05 mostrar description, local, operational e restrições por carta. Usar event da projeção para EVT-03-R, que não está na lista histórica de eventos.
- available(state, action) executa o mesmo reducer sem persistir o retorno. Retorna allowed e reason. Consultar para o comando completo, incluindo alvos, sem estimar regras no React. Erros incluem fase, evidência inelegível, seleção inválida, habilidade usada, revisita ou desconto inválido e saldo insuficiente.
- reduce(state, action) retorna State. Em erro preservar a referência anterior e anunciar a mensagem. Não enviar comandos em efeitos de renderização. Não há eventos assíncronos. Observar phase, history, ledger e achievements.
- iqe(indicators) calcula a média exata. Para resultado usar success em FINISHED. Não inferir vitória pelo arredondamento.

|Fase|Comandos e dados|
|---|---|
|SITUATION|roll inicia investigação.|
|INVESTIGATION|investigate com id, ability de evidência, prévia ou barreira, strategy encerra consultas.|
|STRATEGY|plan com plan contendo cards na ordem principal/apoios e intention. ability para prévia, barreira ou troca anterior com id. twist exige plano. pass preserva C.|
|TWIST|plan substitui seleção. swap com id remove a carta trocada da seleção. ability com id para facilitador após troca. confirm aceita discount com ID efetivo do estrategista. pass continua disponível.|
|CONSEQUENCE|read após apresentar o último Result.|
|CONQUEST|advance antes da sexta visita. Depois finish ou revisit com id da situação, até duas vezes e mediante saldo.|
|FINISHED|report(state). Nenhum comando de jogo.|

## Resultados e persistência

Result conserva intenção, original, seleção, evento e ambiente, plano adaptado, saldo e gasto, charges por carta, score, detail, delta líquido após limites, after, tradeoffs, resolved e consequence. Em consequence mostrar improved, unchanged, worsened, difficulties, pending e hypotheses. Cruzar com charges e indicadores de validação. O valor effects por carta é nominal. O custo cost é de cartas e spent inclui investigação e revisita. A última visita vale para PX. O histórico completo é de auditoria.

report devolve GameReport com missão, persona, papel, visitas, extrato, indicadores, PX, IQE, pendências, conquistas, recomendações e aviso de simulação. Não expor visitas de report antes do fim. A projeção de interface não protege contra inspeção deliberada do cliente.

Para persistência verificável usar await seal(state,key) e await resume(raw,key) com CryptoKey Web Crypto HMAC SHA-256 não exportável, usos sign e verify, mantida separadamente. Retorno null exige oferecer reinício. A aplicação ainda terá de gerir a chave. Não carregar JSON cru como fallback de uma assinatura inválida. serialize e restore servem a replay local confiável. A restauração exige JSON canônico v2, comandos válidos e estado idêntico após replay. Versão 1, controle e orçamentos experimentais são rejeitados. Uma assinatura válida não impede restaurar um snapshot antigo. Não há servidor, persistência automática ou garantia contra comprometimento do cliente.

## Contrato da Tarefa 02 · substitui as restrições de modo da 01B

`start(setup, mode = "Desafio")` aceita somente os nomes em modes. Desafio usa 24 RP e Aprendizagem 28 RP em validação. O modo é determinado pelo orçamento validado. O formato v2 permanece compatível com os jogos oficiais anteriores. Um estado íntegro de 28 RP sem marca de controle é aceito mediante reconstrução integral. Não carregar 26, 30, controle, versão diferente ou ações malformadas. Na interface, exigir também autenticação local.

`view` inclui mode, budget e territories com nome, visitas, posição, barreira e disponibilidade de revisita. `reservation(state, ids, discount?)` calcula a reserva sobre as cartas da seleção, descontando apenas quando autorizado e considerando apenas restrições reveladas. Não é uma prévia de PX. `report` inclui mode e budget.

Em STRATEGY e TWIST o comando draft recebe plan com zero a três cartas da mão e intenção válida ou vazia. Permite editar e retomar escolhas parciais. Exige unicidade e pertinência à mão. Não debita, revela ou confirma nada. plan exige seleção e intenção completas. twist e confirm rejeitam rascunhos incompletos. Desconto é escolhido na confirmação, sem reserva permanente da habilidade.
