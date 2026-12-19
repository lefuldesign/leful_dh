# Resultados de regressão

Antes da edição, 103 testes passaram. Depois, 109 testes em 12 arquivos, incluindo seis novos testes de componente. TypeScript sem emissão, ESLint do diretório de componentes e build passaram. Vite sinalizou pacotes acima de 500 kB e opção inlineDynamicImports ignorada com codeSplitting. Não houve mudança na configuração global.

Com o servidor em localhost:3000, executar na raiz npm test, node_modules/.bin/tsc --noEmit, node_modules/.bin/eslint src/components/jornadaExperiencia e npm run build. Em Chromium com Playwright Python, executar python docs/jornada-da-experiencia/playthrough02b.py e python docs/jornada-da-experiencia/keyboard02b.py. O primeiro renova as capturas e o PDF de teste. Verificar o arquivo comparacao.html em navegador local.

|Estrategista|Semente|Dados|PX|IQE|RP gastos e restantes|Resultado|
|---|---|---|---|---|---|---|
|Marina Desafio|14|6 6 5 2 1 2|410|78,8|18 e 6|Vitória após adaptação|
|Rafael Desafio|7|3 4 2 6 5 4|20|48|2 e 22|B-02, B-05 e B-06 abertas|
|Marina Aprendizagem|14|6 6 5 2 1 2 2|380|78,8|19 e 9|B-02 resolvida na revisita|
|Rafael Aprendizagem|11|5 4 3 6 1 2|395|78,8|17 e 11|Vitória|

Resultados coincidentes com PLAYTHROUGH_REPORT_02. Mesmas escolhas e consultas. Exportação JSON nas quatro partidas, retomada após recarga nos dois modos e recusa de registro inválido no último perfil. Impressão do relatório de Marina em A4 com sete páginas. Inspeção visual da primeira página e verificação de texto das seis visitas e recomendações. O conversor do PDF avisou sobre a caixa de um glifo Type 3, sem corte observado na primeira página.

Larguras de 1440, 1280, 1024, 768, 390 e 320 CSS px nos 16 estados de captura principais. Verificação de largura interna da região, diálogos abertos, área de decisão e centro. Não houve excesso horizontal nesses pontos. A inspeção visual das capturas complementa a medição, sem garantir todas as combinações de conteúdo. Ver ACCESSIBILITY_REPORT_02B.
