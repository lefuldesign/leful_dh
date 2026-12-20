# Gestão interna · lote C

/admin/projetos permanece o portfólio público. /admin/clientes concentra a gestão de trabalhos contratados. A navegação lateral e o caminho de volta distinguem esses contextos.

O operador cadastra um cliente, escolhe o vínculo para o projeto e inclui escopo e data opcionais. A senha inicial fica mascarada. Não registrar ou transmitir credenciais em capturas, chamados ou canais informais. A política de provisionamento continua sob gestão da instituição.

O filtro por cliente afeta a lista exibida. A seleção do cliente no formulário de criação é independente. Quando não há resultados, a mensagem explica como rever a lista. Não há tabela de dados neste módulo. Usam-se seções por projeto, títulos por estado, artigos por tarefa e lista de arquivos.

| Estado | Rótulo preservado | Ação sem arraste |
|---|---|---|
| todo | A fazer | Avançar para Fazendo |
| doing | Fazendo | Voltar para A fazer ou avançar para Feito |
| done | Feito | Aprovar se elegível ou voltar para Fazendo |

O quadro usa os mesmos serviços nos dois contextos. A operação administrativa acrescenta exclusão de tarefa, envio e remoção de arquivo. O arraste aceita apenas um identificador da lista local. A autorização continua no servidor. A interface redireciona o foco ao cartão após a atualização.

Falhas propagadas pelo loader usam mensagem e nova tentativa. listClients ainda usa listas vazias como alternativa em consultas sem dados e não propaga todos os erros de leitura. Confirmar a origem de um resultado inesperadamente vazio antes de repetir cadastros. Propor tratamento de falhas parciais no serviço em revisão específica.
