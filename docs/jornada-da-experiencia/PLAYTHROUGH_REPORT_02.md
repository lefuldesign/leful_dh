# Partidas pela interface · MIS-01

Chromium automatizado por Playwright Python. Ações realizadas em controles da rota real, sem injetar estado ou invocar o motor diretamente. As sementes foram preenchidas em Configurações. Relatórios obtidos pelo botão Exportar JSON. O papel dos quatro percursos foi Estrategista. Com o servidor em localhost:3000, executar na raiz `python docs/jornada-da-experiencia/playthrough.py`. A variável CHROMIUM indica o executável e JOURNEY_URL permite selecionar outra origem de teste. O script renova as 15 capturas.

|Persona|Modo e largura da partida|Semente|Dado por visita|Resultado|PX|IQE|RP gastos/restantes|
|---|---|---|---|---|---|---|---|
|Marina|Desafio, 1440|14|6, 6, 5, 2, 1, 2|Vitória|410|78,8|18/6|
|Rafael|Desafio, 1440|7|3, 4, 2, 6, 5, 4|Sem vitória|20|48|2/22|
|Marina|Aprendizagem, 768|14|6, 6, 5, 2, 1, 2, 2|Vitória com recuperação|380|78,8|19/9|
|Rafael|Aprendizagem, 390|11|5, 4, 3, 6, 1, 2|Vitória|395|78,8|17/11|

## Decisões e exceções

|Território|Intenção|Cartas da trajetória vencedora padrão|
|---|---|---|
|Descoberta|INT-03|ACE-06, VAL-10|
|Acesso|INT-01|ACE-01, com desconto|
|Navegação|INT-03|ACE-06, EMO-03|
|Utilização|INT-02|USA-04, USA-06|
|Desempenho|INT-08|USA-07|
|Feedback|INT-10|FUN-14, EMO-14|

Nos quatro cenários consultou-se a evidência específica em Acesso e Desempenho. Em Navegação a revelação gratuita depende de chegar ao evento.

1. Marina em Desafio também investigou em Descoberta. Em Desempenho foi selecionada FUN-02 e, diante da restrição local do EVT-03, a escolha passou para USA-07. Conferiu detalhes de ACE-06 e retomou o jogo depois de recarregar o navegador.
2. Rafael em Desafio passou nas seis visitas antes da reviravolta. Os 20 PX refletem as duas consultas. Todas as barreiras permaneceram abertas.
3. Marina em Aprendizagem aplicou EMO-03 em Acesso, sem resolver B-02. Após Feedback, voltou a Acesso e aplicou ACE-01 com desconto. O novo resultado substituiu o anterior. O navegador foi recarregado para conferir a persistência do modo.
4. Rafael em Aprendizagem manteve os planos nas seis reviravoltas. Após exportar, o teste substituiu o registro local do perfil descartável por conteúdo inválido. A interface recusou a retomada e permitiu excluir o registro mediante confirmação.

## Interação

O primeiro ensaio expôs falha ao abrir detalhes por uma importação ausente. A correção foi verificada com abertura e fechamento da carta. A rolagem vertical em telas estreitas motivou o atalho para a etapa. Durante a edição, o rascunho parcial passou a ser persistido sem autorizar confirmação incompleta. O relatório de Marina foi impresso pelo Chromium em PDF e teve o texto conferido.

Um percurso adicional com `python docs/jornada-da-experiencia/keyboard.py` percorreu toda a missão com teclado e redução de movimento, incluindo manual, seleção de intenção, carta, confirmação, passes e encerramento. O resultado foi uma missão com pendências. Não compõe a tabela de partidas com semente predefinida.
