# Isolamento entre clientes · bloqueio P0 de aceite

**B** — sem ambiente segregado e contas sintéticas A/B explicitamente autorizadas. **N** — login, mutação, download, expiração e revogação entre titulares. Não há aprovação de isolamento nem constatação de vazamento real.

**V** — /cliente sem sessão levou à entrada. **P** — getMyAccount seleciona projetos pelo titular, tarefas e arquivos pelos projetos. O serviço de download consulta os metadados com a sessão antes da assinatura temporária por 300 segundos. A aprovação exige done. As políticas em 0003–0005 são evidência versionada. Nenhuma política implantada foi alterada ou testada com identidade privilegiada.

**R** — retenção local no teste inicial de cache, tratada conforme [relatório de acesso](AUTH_SECURITY_TESTS_07.md). A correção não comprova RLS.

## Ensaio exigido antes da liberação

Preparar por via institucional duas contas e dois contratos de QA com tarefas e entregas sintéticas distinguíveis. Obter autorização para escritas reversíveis. Conferir em ambos os sentidos, primeiro com acesso próprio positivo, depois com a combinação não autorizada. Usar o portal, as URLs diretas existentes e a suíte de integração autorizada, em sessões separadas.

| Recurso | Evidência necessária |
|---|---|
| Minha conta e Workspace | Apenas projetos e totais próprios antes e depois de alternar sessão |
| Tarefa e aprovação | Consulta, criação, movimento e aceite próprios conforme regras. Rejeição cruzada sem alteração persistida |
| Arquivo e entrega | Somente metadados autorizados, sem emissão de link para terceiro. Validar expiração e distinguir URL emitida de nova solicitação |
| Revogação | Repetir operações após retirada do acesso, recarga, troca de aba e volta no histórico. Definir tratamento de links já emitidos |
| Cursos | Progresso e matrícula independentes para cada titular |

Confirmar o estado final com a conta proprietária. Um botão ausente ou resposta sem erro não demonstra isolamento. Interromper ao primeiro sinal de exposição, proteger evidências mínimas e encaminhar à segurança. Não capturar o conteúdo. Se precisar de RLS, preparar mudança separada com política anterior versionada, testes positivos e negativos, autorização e reversão. Não usar service role para representar um cliente.
