# Tarefa 03B · Experiência imersiva e refinamento da jogabilidade

**Pronta para revisão da direção.** Implementação em feature/jornada-experiencia-03b a partir de 9bac3a5 em lefuldesign/leful_dh. Durante a validação, a main avançou para 393ed7e com alteração isolada do README raiz. A feature não altera esse arquivo. Nenhum merge ou deploy foi realizado.

## Como avaliar

Execute npm run homologacao conforme [LOCAL_SETUP.md](LOCAL_SETUP.md). Abra /jornada-da-experiencia, entre na arena e acione **Focar na arena**. Selecione uma intenção e duas cartas. Confira os detalhes no plano, feche o diálogo, alterne o modo e verifique se a seleção permanece. Teste também Escape com o manual aberto e depois sem diálogo. Use Portal e Continuar partida para verificar a retomada.

## Implementação

- ExperienceGame.tsx mantém a escolha da visualização em estado local. O jogo não é remontado durante a troca. A barra mantém identificação LeFul, retorno ao portal, salvamento e consultas. O modo não acrescenta comandos ao motor e não usa a API de tela cheia.
- GameArena.tsx apresenta posição territorial, seleção anunciada, plano consultável e revisão expansível dos efeitos. Resources.tsx destaca o custo no cartão.
- jornada-experiencia.css amplia a órbita e diferencia os controles. O recolhimento da navegação e do rodapé depende da presença da arena imersiva na rota. Não há mudança de componente ou folha global do portal.
- ExperienceGame.test.tsx, keyboard03b.py, playthrough03b.py e reflow03b.py cobrem as transições e a operação no navegador. MANUAL, DESIGN_SYSTEM e CHANGELOG descrevem o uso e a linguagem visual.

Permanecem intactos o motor, o catálogo, os custos, os indicadores, as personas, as missões, as regras de vitória, o CADUX, a autenticação, os cursos e o banco de dados. As cinco dimensões, seis áreas territoriais e seis momentos foram mantidos.

## Evidências do Chromium

|Estado|Antes · 9bac3a5|Depois · 03B|
|---|---|---|
|Arena institucional|[Antes](screenshots/task-03b/antes/institucional.png)|[Depois](screenshots/task-03b/depois/institucional.png)|
|Arena imersiva|Não existia|[Focar na arena](screenshots/task-03b/depois/imersiva.png)|
|Tabuleiro pentagonal|[Antes](screenshots/task-03b/antes/pentagono.png)|[Depois](screenshots/task-03b/depois/pentagono.png)|
|Mão selecionada|[Antes](screenshots/task-03b/antes/cartas.png)|[Depois](screenshots/task-03b/depois/cartas.png)|
|Celular de 390 px|[Antes](screenshots/task-03b/antes/celular.png)|[Depois](screenshots/task-03b/depois/celular.png)|
|Consequência|[Antes](screenshots/task-03b/antes/consequencia.png)|[Depois](screenshots/task-03b/depois/consequencia.png)|
|Relatório comparativo|[Antes](screenshots/task-03b/antes/relatorio.png)|[Depois](screenshots/task-03b/depois/relatorio.png)|
|Foco de teclado|[Antes](screenshots/task-03b/antes/teclado.png)|[Depois](screenshots/task-03b/depois/teclado.png)|

## Resultado e próximos passos

Os 109 testes existentes e os cinco novos passaram. TypeScript, lint dos componentes e build concluídos. Quatro percursos preservaram as pontuações e uma partida adicional chegou ao relatório por teclado. O axe-core não detectou violações na repetição dos 20 estados após as correções. Há limitações de validação em fundos compostos e tecnologias assistivas reais.

Em 1440 px a órbita passou de 520 para 560 px no modo imersivo. Em 390 px, a altura útil aumentou de 622 para 722 px entre os modos atuais. A rolagem no celular permanece significativa. Recomenda-se avaliar a descoberta do atalho, a reserva, a comparação de cartas e a saída por teclado com participantes antes de considerar o modo padrão.

Consulte [medidas e revisão de UX](UX_REVIEW_03B.md), [acessibilidade](ACCESSIBILITY_REPORT_03B.md) e [testes e partidas](TEST_REPORT_03B.md).
