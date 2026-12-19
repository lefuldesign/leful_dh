# Jornada da Experiência — Relatório da Tarefa 02

## 1. Resumo executivo
A MIS-01 é jogável do portal ao relatório. Quatro percursos no Chromium cobriram as duas personas e os dois modos. Três terminaram em vitória, incluindo uma recuperação por revisita. Um quinto percurso foi concluído apenas pelo teclado.

## 2. Situação do ambiente
O ambiente preservou a implementação anterior. A linha de base foi de 95 testes aprovados. A rota pública é /jornada-da-experiencia em React, TypeScript e TanStack Start/Router.

## 3. Controle de versão
A branch feature/jornada-da-experiencia preserva 15aa012, 6c30682, 4141089, c921aae e ab2e8e5. Os commits 5039c30 e 013890a implementam o contrato e a arena. O GitHub recusou o push com HTTP 403. Main preservada, sem merge ou deploy de produção.

## 4. Arquitetura da interface
ExperienceGame mantém a partida, o foco, os diálogos e o salvamento. GameArena mantém pessoa, mapa e indicadores durante as rodadas. Os componentes de apresentação recebem dados públicos.

## 5. Integração com o motor
start inicia, view projeta, available verifica, reduce executa e report consolida. reservation calcula o valor reservado. draft preserva escolhas parciais sem permitir confirmar planos incompletos. Custos, pesos e critérios de vitória foram mantidos.

## 6. Inventário de arquivos
Em src/lib/jornadaExperiencia mudaram commands.ts, engine.ts, index.ts e view.ts. A rota foi criada em src/routes/jornada-da-experiencia.tsx. O TanStack regenerou src/routeTree.gen.ts.

Em src/components/jornadaExperiencia foram criados ExperienceGame.tsx, GameArena.tsx, Resources.tsx, Report.tsx, art.tsx, presentation.ts, storage.ts, jornada-experiencia.css e ExperienceGame.test.tsx.

Em docs/jornada-da-experiencia estão os cinco relatórios 02, playthrough.py, keyboard.py e 15 PNGs. ENGINE_API.md, TECHNICAL_DECISIONS.md e CHANGELOG.md foram atualizados.

## 7. Telas implementadas
Portal, central com a única missão disponível, configuração, briefing, arena e relatório. Manual, biblioteca e configurações podem ser consultados sem abandonar a partida.

## 8. Componentes implementados
A arena reúne tabuleiro, persona, habilidade, evidências, indicadores, sequência da rodada, mão e ações. A biblioteca permite busca e filtro. A consequência e a composição dos PX também aparecem no histórico final.

## 9. Identidade visual aplicada
A navegação mantém a marca LeFul. A Jornada usa assinatura tipográfica, Inter do portal com alternativas locais, ícones Lucide e geometria própria. A paleta combina grafite, azul e laranja. Não foi adicionada fonte externa.

## 10. Funcionamento do tabuleiro
O SVG conecta seis hexágonos em sentido horário ao redor da pessoa. Pino, nomes e estados representam o progresso. Uma lista textual informa visitas, barreiras e disponibilidade de retorno. Os comandos de avanço e revisita dependem do motor.

## 11. Funcionamento das cartas
Há 15 cartas no catálogo. A mão permite selecionar uma principal e até dois apoios, remover, trocar, consultar detalhes e conferir a reserva. O evento explicita restrições. Nenhum PX antecipado é exibido.

## 12. Experiência dos seis momentos
A situação apresenta o incidente. Na investigação, o dado orienta a leitura das pistas. A estratégia combina intenção e cartas. A reviravolta permite manter ou adaptar o plano. A consequência explica custos, ganhos, riscos e pendências. A conquista discrimina os PX e permite seguir, revisitar ou terminar.

## 13. Modos de jogo
Desafio mantém os 24 RP oficiais. Aprendizagem usa 28 RP e é identificado como experimental em validação. Os resultados dos modos não devem ser comparados em competição.

## 14. Persistência
Salvamento automático e manual em um espaço local. seal e resume usam chave HMAC não exportável gerada no navegador e armazenada no IndexedDB. O replay v2 valida os comandos e o estado reconstruído. A interface rejeita registros incompatíveis e pede confirmação para substituir ou excluir.

## 15. Relatórios
O encerramento distingue PX, IQE e barreiras. Registra decisões, indicadores, RP, conquistas, revisitas e hipóteses de validação. O JSON foi exportado nos quatro percursos. O HTML de impressão gerou um PDF de teste no Chromium.

## 16. Responsividade
A arena foi inspecionada em 1440, 768, 720, 390 e 320 px. Não houve rolagem horizontal na arena inicial nessas larguras. O celular exige mais deslocamento vertical. Há atalho para a rodada e alternativa textual para os rótulos pequenos do mapa.

## 17. Acessibilidade
Um percurso integral por teclado foi concluído. Houve verificação de foco, retorno do manual, redução de movimento e zoom de 200%. Após correção de contraste transitório, o axe-core não reportou violações nos 13 estados examinados. Parte do contraste permaneceu inconclusiva. Não se declara conformidade integral com WCAG 2.2 AA ou ABNT NBR 17225:2025.

## 18. Resultados dos testes
Os 95 testes anteriores e os oito novos passaram. TypeScript, build e ESLint dos módulos e da rota passaram. Os 2.384 erros globais registrados anteriormente não foram tratados nem recontados.

## 19. Partidas executadas pela interface
|Persona|Modo|Semente|Resultado|PX|IQE|RP restantes|
|---|---|---|---|---|---|---|
|Marina|Desafio|14|Vitória após adaptação|410|78,8|6|
|Rafael|Desafio|7|Três barreiras pendentes|20|48|22|
|Marina|Aprendizagem|14|Vitória após revisita|380|78,8|9|
|Rafael|Aprendizagem|11|Vitória mantendo os planos|395|78,8|11|

Marina substituiu FUN-02 bloqueada por USA-07 no Desafio. Em Aprendizagem, aplicou EMO-03 indevidamente em Acesso e voltou com ACE-01 para resolver B-02. Rafael passou nas seis visitas do Desafio. Os percursos são cenários dirigidos, sem valor de estimativa de dificuldade.

## 20. Capturas reais
A pasta screenshots/task-02 contém 15 capturas do navegador, numeradas de 01 a 15. Cobrem portal, missões, configuração, briefing, arena, investigação, estratégia, detalhe da carta, reviravolta, consequência, conquista, relatório, tablet, smartphone e foco por teclado.

## 21. Decisões técnicas
A implementação usa CSS escopado, diálogos nativos e botões operáveis sem arrastar. O navegador gera a impressão. Não foram adicionadas dependências ao portal. O orçamento validado determina o modo e mantém compatibilidade com partidas oficiais v2.

## 22. Decisões metodológicas pendentes
Validar com participantes o orçamento de Aprendizagem, as perguntas narrativas, a distribuição dos eventos, a cobertura contextual e os pares de mitigação. Os resultados simulados não constituem pesquisa com usuários.

## 23. Problemas identificados
Foram corrigidos uma importação ausente nos detalhes, a rejeição de rascunhos na restauração e o contraste temporariamente baixo durante animações. O bloqueio de escrita no GitHub permanece.

## 24. Riscos e limitações
A chave e o progresso dependem da origem e do perfil do navegador. Perder dados locais pode inviabilizar a retomada. O mecanismo não certifica desempenho acadêmico. Não houve avaliação humana, uso de leitores de tela reais ou testes em Safari, Firefox e aparelhos físicos.

## 25. Recomendações para a próxima etapa
Observar participantes jogando sem instrução adicional, testar NVDA e VoiceOver, revisar contraste do mapa e verificar a compreensão da reserva, dos passes e das barreiras. Regularizar a permissão de escrita antes da colaboração remota.

## 26. Parecer técnico final
**Apta com ressalvas.** A arena individual está pronta para avaliação de experiência. A validação com pessoas e tecnologias assistivas permanece necessária. Não houve expansão do catálogo, multiplayer ou integração acadêmica.
