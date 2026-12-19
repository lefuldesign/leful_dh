# Verificação da tarefa 01

Na linha de base passaram 57 testes em 8 arquivos. Depois passaram 78 em 9 arquivos, incluindo 21 novos. Sem reprovação ou teste ignorado na suíte final. TypeScript e build concluíram antes e depois. ESLint global falhou nas duas execuções com 2.384 erros e 10 avisos. ESLint isolado do motor passou. Cobertura não medida. Nenhuma regressão detectada pelas verificações executadas.

## Reprodução
Use Node 24 e Bun 1.5.0. Na raiz, execute `bun install --frozen-lockfile`, `npm test`, `npm run lint`, `node_modules/.bin/eslint src/lib/jornadaExperiencia`, `node_modules/.bin/tsc --noEmit` e `npm run build`. Para o recorte use `npm test -- jornadaExperiencia`. O build usa Vite e Nitro. Não houve deploy. O teste inicial com ambiente Node isolado esbarrou no setup global que usa window. A suíte final respeita jsdom do projeto. O simulador roda em Bun sem DOM.

## Rastreio de ACCEPTANCE_TESTS
|Itens|Resultado e evidência em engine.test.ts|
|---|---|
|1|Parcial. 24 RP e três barreiras. O teste comprova IQE 48. O valor 47 é incompatível.|
|2–5|Reprodução, sequência D6, consulta, repetição, elegibilidade e seleção passaram.|
|6–9|Eventos, adaptação, rubricas de 90 e 65 PX e exigência de FUN-14 passaram.|
|10–15|Barreira com média alta, duplicidade, duas revisitas, saldo, habilidades e snapshot passaram no motor. Tratamento visual pendente.|
|16|Pendente integralmente. Testar teclado, foco, anúncios, cor, contraste e zoom na arena.|
|17–18|Saldo zero e 200 caminhos vencedores passaram. As duas falhas exploratórias da estratégia inicial foram corrigidas no simulador.|
|19|Testes e build aprovados. Lint global continua com dívida anterior.|
|20|Inspeção do diff restrito aos diretórios da Jornada. Sem migrations, credenciais ou CADUX.|

Também há testes de dados corrompidos, descarte e compra, mitigação, limites de IQE, custo de carta inadequada e restauração após revisita. O cenário isolado de FUN-02 troca o evento em uma cópia de teste. Não ocorre em MIS-01. A preservação do portal foi verificada pela suíte existente e pelo escopo do diff. Não houve teste visual ou ponta a ponta.
