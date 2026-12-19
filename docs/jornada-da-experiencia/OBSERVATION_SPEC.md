# Observação local 03D.1

No portal da Jornada, Laboratório abre um diálogo nativo. Consentimento desmarcado e botão de ativação desabilitado por padrão. A recusa fecha o diálogo. Só a ativação cria Session em memória. O controle muda para Observando. Interromper congela os eventos e libera o formulário opcional. Avaliação reabre a ficha. Excluir exige confirmação e remove a sessão, inclusive respostas. Outra sessão exige novo consentimento. Download depende de ação explícita e cria uma cópia independente.

ExperienceGame encaminha somente comandos aceitos após a redução, estados para leitura e transições da interface. GameArena e Library comunicam o código da carta aberta. O observador não despacha comandos nem muda o motor. O identificador interno da partida serve apenas para distinguir substituições em memória. A exportação usa outro código. Nenhuma escrita do laboratório em storage, banco, autenticação ou rede. O salvamento normal permanece independente. Nenhuma captura de texto livre, teclado, ponteiro, URL ou características do navegador.

Uma sessão acompanha no máximo uma partida. Ativar durante jogo ou retomar salvamento anterior produz recorte parcial. Voltar ao portal da Jornada suspende o tempo ativo até continuar. Concluir, substituir uma partida acompanhada ou interromper encerra a observação. Sair da rota ou recarregar perde a ficha. Para preservar uma sessão interrompida, exportar antes de sair. Uma exportação em andamento é parcial.

## Relógio e limites

Cada evento usa performance.now relativo à ativação, arredondado em ms. Atribuir o intervalo até o próximo evento à última fase e território, acumulando revisitas. Subtrair a união dos intervalos de aba oculta e retorno ao portal. Enquanto a aba está visível, leitura, diálogos e inatividade podem contar como tempo ativo. A troca de janela sem ocultação pode passar despercebida. Duração elevada pode refletir reflexão. Repetição de ações pode refletir dificuldade. Nenhuma das duas permite classificar usabilidade ou engajamento isoladamente.

Consultar [dicionário](DATA_DICTIONARY.md) e [arquivos sintéticos históricos da 03C](exemplos-sinteticos-03c/).

A 03D sinaliza ensaio sintético na interface. A liberação institucional é processual. A aplicação não identifica quem está operando nem verifica aprovação. Em builds limpos, a configuração Vite inclui a revisão Git nos quatro arquivos. Usar o [ensaio 03D](rehearsal03d.py) para validar o conjunto encerrado.
