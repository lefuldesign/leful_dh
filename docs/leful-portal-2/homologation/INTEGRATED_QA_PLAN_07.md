# Plano integrado · Portal LeFul 2.0

Base confirmada d7fcd9fb97681f30ead397f6085e57d0aa1c3754, merge do PR #11. Branch feature/leful-portal-2-homologacao. Confrontar os resultados com a [estabilização](../STABILIZATION_REPORT_01.md), [matriz editorial](../strategy/CONTENT_APPROVAL_MATRIX.md), [acessibilidade](../design-system/ACCESSIBILITY_REPORT_03.md), [portfólio](../portfolio/IMPLEMENTATION_REPORT_04.md), [Academy](../academy/IMPLEMENTATION_REPORT_05.md) e [Workspace](../workspace/IMPLEMENTATION_REPORT_06.md).

## Critérios comuns aos onze documentos

| Código | Estado | Significado |
|---|---|---|
| V | Verificado com evidência | Exercitado no contexto indicado |
| P | Verificado parcialmente | Faltam etapas ou o resultado vem de simulação ou inspeção |
| N | Não testado | Sem execução |
| B | Bloqueado por dependência | Requer acesso, conta, infraestrutura ou decisão |
| R | Reprovado | Resultado observado diverge do esperado |

Não extrapolar um V local para a hospedagem. P0 interrompe a liberação por risco crítico ou indisponibilidade essencial. P1 exige correção antes de liberar a família afetada. P2 indica falha localizada. P3 é refinamento. Um bloqueio de evidência não prova um incidente.

| Lote | Como repetir | Evidência e decisão |
|---|---|---|
| A | Build e Worker padrão, depois mesmo artefato com transporte controlado | [Infraestrutura](INFRASTRUCTURE_REPORT_07.md) · R local, B destino |
| B | Comparar tipo, bytes e origem da assinatura com manifesto | [Marca](BRAND_ASSET_REPORT_07.md) · R |
| C | Abrir endereços anônimos, simular eventos em teste unitário e reservar sessões para QA | [Acesso](AUTH_SECURITY_TESTS_07.md) e [isolamento](CLIENT_ISOLATION_REPORT_07.md) · V anônimo, B privado |
| D | Seguir links com Enter, voltar, recarregar e abrir endereços diretos | [Regressão](REGRESSION_REPORT_07.md) · P |
| E | Examinar semântica, foco, zoom, largura e mensagens | [Acessibilidade](ACCESSIBILITY_VALIDATION_07.md) · P |
| F | Cruzar ofertas com fichas e disponibilidade de recursos | [Conteúdo](CONTENT_READINESS_07.md) · P |
| G | Reproduzir falhas, corrigir no escopo, executar suíte e repetir as medições | [Decisão](FINAL_READINESS_REPORT_07.md) |

Sem escrita em serviços externos ou testes com usuários reais. Produção N. Suspender o ensaio se aparecer conteúdo privado inesperado e acionar o responsável por segurança sem copiar o conteúdo.
