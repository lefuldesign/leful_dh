# Homologação 03A · Jornada da Experiência

**Apta para avaliação interna com ressalvas.** Use o [guia de execução local](LOCAL_SETUP.md) e o [diagnóstico de game design](GAME_DESIGN_REVIEW_03A.md). O comando npm run homologacao compila e serve a rota /jornada-da-experiencia em 127.0.0.1:4173. O acesso depende do servidor local em execução. Não há publicação em produção.

## Procedência e escopo

RenanBinda/leful-accessible-futures, feature/jornada-da-experiencia. Início em f20f7e7 igual ao remoto, árvore limpa. Código homologado em 8c9bc22. Na consulta, main já continha o PR #1 em 6bade64 seguido de c2497a7, uma atualização de README. Nenhum envio ou merge para main nesta tarefa. Os registros anteriores são históricos. As novas evidências são do repositório oficial.

React 18.3.1, React Router 6.30.1 com BrowserRouter, TypeScript 5.8.3, Vite 5.4.19, Bootstrap 5.3.5, Tailwind 3.4.17 e Zod 3.25.76. Sem novas dependências. Foram conferidos GDD, manual, especificação do motor, critérios de aceitação, regras de pontuação e referências da MIS-01. A regra de vitória conserva seis territórios, IQE de pelo menos 75 e nenhuma barreira crítica aberta. O diff de implementação limita-se a package.json, src/App.tsx e ao CSS da Jornada. Motor, catálogo, identidade e demais páginas preservados.

## Acesso e reprodutibilidade

Clone independente da feature obtido do GitHub, atualizado por fast-forward a 8c9bc22. npm ci, npm run homologacao e abertura direta verificados no Chromium. Após lançar o dado e recarregar, Continuar partida voltou à investigação. Radar ampliado e biblioteca de 15 cartas disponíveis. Desenvolvimento verificado também em 5173. A porta Cloud 3000 já tinha outra execução e não foi reaproveitada. A consulta à API retornou zero Codespaces existentes para a conta. Não se confirmou disponibilidade de franquia ou vínculo Lovable para esta branch. Nenhum ambiente pago foi criado.

## Integração com o portal

Acesso direto, marca LeFul para a página inicial, retorno pelo navegador e recarga funcionaram. Navbar e footer institucionais permaneceram no portal. A barra fixa mediu 90 px no desktop e 116 px em 390 e 320 CSS px. No celular, antes do ajuste, a área de navegação do jogo começava em 104 px. Agora começa em 124 px. A primeira ação começa em 138 px a 390 px.

O contêiner com overflow-x hidden impedia a faixa da rodada de acompanhar a rolagem. Com a mão a 230 px do topo, a faixa ficava em aproximadamente −376 px. Após aplicar overflow-x clip apenas ao ancestral da Jornada, ela começa em 120 px no mesmo teste de 390 × 844. A regra depende de suporte a :has e clip. Em navegadores antigos, a faixa pode rolar junto com o conteúdo. Nenhuma alteração nos arquivos globais do Bootstrap, Tailwind, navbar ou rodapé. O rodapé aparece após as ações e não bloqueou os controles verificados.

As verificações de largura em 16 estados passaram em 1440, 1280, 1024, 768, 390 e 320 CSS px. A mão e o histórico exigem rolagem vertical. Sem exceções de página registradas durante as partidas. No desenvolvimento, o console indicou duas mudanças futuras do React Router v7. O build sinalizou dados de navegadores desatualizados, ordem de @import de fontes no CSS preexistente e pacote principal acima de 500 kB. npm ci avisou sobre whatwg-encoding e xmldom obsoletos. Rever a cadeia de dependências do portal em manutenção separada.

## Verificações

|Verificação|Resultado|
|---|---|
|Vitest antes e depois|52 de 52 em quatro arquivos|
|TypeScript, tsconfig.app.json|Sem erros|
|ESLint do motor, componentes, App, configuração e setup de testes|Sem erros ou avisos|
|Build e prévia local|Aprovados|
|Teclado em Chromium, redução de movimento|Tutorial, manual, seleção por espaço, seis visitas e relatório com pendências|
|Persistência|Retomada nos dois modos e recusa de registro inválido em perfil descartável|
|Saída|Quatro JSON conferidos e PDF de teste gerado|

### Partidas completas com o papel Estrategista

|Persona e modo|Semente|Dado por visita|PX|IQE|RP gastos / saldo|Resultado|
|---|---|---|---:|---:|---|---|
|Marina · Desafio|14|6 6 5 2 1 2|410|78,8|18 / 6|Vitória, FUN-02 substituída por USA-07 em Desempenho|
|Rafael · Desafio|7|3 4 2 6 5 4|20|48|2 / 22|Sem vitória, B-02, B-05 e B-06 pendentes|
|Marina · Aprendizagem|14|6 6 5 2 1 2 2|380|78,8|19 / 9|Vitória após recuperar B-02 em Acesso|
|Rafael · Aprendizagem|11|5 4 3 6 1 2|395|78,8|17 / 11|Vitória|

Resultados idênticos às referências. A quinta partida foi exclusiva por teclado. A captura de foco é ilustrativa. Os testes não envolveram participantes, tecnologias assistivas reais ou dispositivos físicos.

## Desempenho

Tamanhos indicados pelo Vite em kB, com gzip entre parênteses. Mesmo ambiente para as duas medições.

|Recurso|Antes|Depois|
|---|---:|---:|
|JS inicial|1.122,95 (312,18)|989,10 (273,76)|
|CSS inicial|271,17 (40,97)|255,74 (37,05)|
|JS da rota sob demanda|incluído|133,28 (39,18)|
|CSS da rota sob demanda|incluído|15,76 (4,35)|

O import estático da Jornada no App incluía o jogo em todo acesso. React.lazy e Suspense adiam o módulo e seu estilo. A página inicial fez zero requisições de ExperienceGame. A rota solicitou os dois arquivos com HTTP 200. A redução inicial de JS é de 11,9% pelo tamanho informado, sem inferir ganho de tempo. O acesso direto ao jogo ainda baixa a base do portal e os dois arquivos adicionais. Páginas institucionais, React Router, Bootstrap e integrações importadas pelas páginas permanecem no grafo inicial. Não foi medido o peso individual de cada biblioteca. O alerta de 500 kB permanece. Uma análise por módulo deve preceder qualquer divisão adicional.

## Evidências da branch oficial

[Galeria de 24 PNGs](screenshots/task-03a/) · [Portal](screenshots/task-03a/01-portal.png) · [Configuração](screenshots/task-03a/03-configuracao.png) · [Briefing](screenshots/task-03a/04-briefing.png) · [Arena completa](screenshots/task-03a/21-arena-completa.png) · [Tabuleiro](screenshots/task-03a/22-pentagono.png) · [Radar](screenshots/task-03a/06-radar.png) · [Persona](screenshots/task-03a/23-persona.png) · [Investigação](screenshots/task-03a/07-investigacao.png) · [Mão](screenshots/task-03a/08-mao.png) · [Detalhe](screenshots/task-03a/09-detalhe.png) · [Reviravolta](screenshots/task-03a/10-reviravolta.png) · [Consequência](screenshots/task-03a/11-consequencia.png) · [Conquista](screenshots/task-03a/13-conquista.png) · [Revisita](screenshots/task-03a/14-revisita.png) · [Relatório](screenshots/task-03a/24-relatorio.png) · [Celular](screenshots/task-03a/19-smartphone.png).

## Parecer para a direção

A versão permite revisão interna independente da prévia Cloud. Recomenda-se avaliar a distância entre pessoa, radar e mão no celular, a compreensão das reservas e o efeito da navegação institucional fixa. Um modo imersivo opcional está descrito na revisão de design. Não foi implementado. Aguardar aprovação antes da 03B.
