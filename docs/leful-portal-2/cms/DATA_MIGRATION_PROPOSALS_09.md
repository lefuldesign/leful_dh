# Propostas separadas · nenhuma execução autorizada

Esta branch estende o contrato de objetos JSON no código. Não há DDL, carga de registros ou alteração de política. Antes de integrar, conferir restrições de JSON com amostra sintética na infraestrutura segregada. Guardar cópia autorizada dos registros antes de qualquer edição. Reverter código não desfaz publicações.

| Proposta futura | Invariantes e teste de reversão |
|---|---|
| Revisões por entidade e ID, versão esperada, estado, responsável e instante de decisão | Expor apenas versão publicada. Criar revisão sem afetar a atual. Rejeitar gravação concorrente, publicação sem papel e transições inválidas. Voltar o leitor à versão anterior |
| Fichas do portfólio e referências por ID | Separar autorização de divulgação, evidências, parceiros e serviços. Sem copiar client_projects. Validar vínculos órfãos e restaurar leitura da curadoria anterior |
| Registro de ativos e referências | Chave de bucket e objeto, versão, dimensões, titularidade, licença, validade, alternativa contextual. Bloquear exclusão concorrente no serviço. Reverter mantendo os objetos originais |
| Oferta de curso e recursos individuais | Manter IDs, slugs e progresso. Separar visibilidade de aula, janela de inscrição e autorização de certificação. Validar negação e preservação de matrículas |

Submeter cada proposta ao responsável Lovable com backup, ensaio de restauração, testes positivos e negativos em ambiente segregado e aprovação antes de operação remota. Rejeitar migração automática de todos os publicados para aprovados.
