# Testes da arena · Tarefa 02

Base ab2e8e5 com 95 testes em 10 arquivos, todos aprovados antes da edição. Execução final com 103 testes em 11 arquivos e zero falhas. Os 95 casos anteriores foram preservados. Não houve medição de cobertura.

|Comando a partir da raiz|Resultado|
|---|---|
|npm test|103 aprovados|
|node_modules/.bin/tsc --noEmit|Saída 0|
|node_modules/.bin/eslint src/lib/jornadaExperiencia src/components/jornadaExperiencia src/routes/jornada-da-experiencia.tsx|Saída 0, sem avisos|
|npm run build|Saída 0, Vite/Nitro|
|python docs/jornada-da-experiencia/playthrough.py|Quatro partidas em Chromium, exportações e 15 capturas|
|python docs/jornada-da-experiencia/keyboard.py|Um percurso integral por teclado|

O lint isolado cobre o TypeScript escrito para a entrega. O arquivo gerado pelo TanStack foi verificado pelo build e pelo TypeScript. Não foi executada correção global. Os 2.384 erros e 10 avisos vêm da medição da Tarefa 01. Avisos de ferramentas de desenvolvimento, incluindo depreciação de inputValidator em funções já existentes, ficaram fora da intervenção.

## Rastreio da solicitação

|Critérios|Evidência|
|---|---|
|1–8|Acesso direto à rota, ambas as personas e modos, papel, configuração e briefing no Playwright. Vitest cobre o setup, retomada e a rejeição de modos e orçamentos inválidos.|
|9–15|Dado, evidência, habilidade, intenção, principal e apoio, remoção, desconto, reserva e confirmação sem saldo nos testes de interface e do motor.|
|16–21|Reviravolta mantida e adaptada em S05, consequências, conquista, pontos e passe nos percursos.|
|22–26|Revisita e vitória em Aprendizagem com Marina, encerramento sem vitória com Rafael, histórico no relatório e conquistas do motor.|
|27–30|Gravação real, recarga nos dois modos, rejeição e exclusão de registro inválido, leitura do JSON de cada partida e impressão PDF em Chromium.|
|31–32|Tab, Enter, Espaço, Escape, seleção por setas, retorno de foco, conclusão via teclado, lista textual com seis territórios.|
|33|95 casos anteriores continuam aprovados. Não foi realizada inspeção manual completa das demais páginas do portal.|

Oito novos casos em ExperienceGame.test.tsx usam jsdom. A integração de tela isola o adaptador de armazenamento. Os testes de navegador usam o IndexedDB e o localStorage reais em perfis descartáveis. As primeiras execuções revelaram uma importação de título ausente nos detalhes e falta de validação do comando draft na restauração. As duas falhas foram corrigidas e testadas novamente.

Para reproduzir, usar Node 24 e as dependências do lockfile. Iniciar em localhost:3000. Os scripts Python necessitam de Playwright e Chromium fora do pacote da aplicação. É possível definir CHROMIUM e JOURNEY_URL. A execução do playthrough atualiza os PNGs. Não foram testados Safari, Firefox, leitores de tela ou dispositivos físicos.
