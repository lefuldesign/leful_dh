# Testes da Tarefa 01B

Base 4141089 com 78 testes em nove arquivos. Execução final com 95 testes em dez arquivos, 95 aprovados, zero falhas e zero ignorados. Preservados 57 testes do portal e 21 da Jornada. Acrescentados 17 casos. O teste de bloqueio histórico usa o controle explícito. O de revisita agora exige substituição do PX e o de versão inválida rejeita v1. A expectativa de IQE já era 48 no código. Corrigido o documento de aceitação.

## Reprodução na raiz

```sh
npm test
node_modules/.bin/eslint src/lib/jornadaExperiencia
node_modules/.bin/tsc --noEmit
npm run build
```

Todos retornaram 0. Vite/Nitro emitiu avisos de empacotamento, inclusive sobre inlineDynamicImports. Nenhum deploy. Os 2.384 erros e 10 avisos de lint global são da medição da Tarefa 01. Não foram corrigidos nem recontados. Não houve mensuração de cobertura ou teste visual.

## Verificações

engine.test.ts cobre o contrato anterior com as expectativas atualizadas, incluindo 200 partidas da política de barreiras. refinement.test.ts verifica investigação no passe, condicionantes das sementes 7, 11 e 14, prévia e ocultação, adaptação, cobertura por observação, integração na mesma dimensão, reaplicação entre territórios, duas revisitas, bloqueio de habilidade usada, controle histórico, rejeição de comandos alterados, orçamento e estado forjados, autenticação do histórico, três famílias de vitória, reprodutibilidade, teto de PX e recuperação com saldo reservado.

A verificação de integridade usa Web Crypto do Node no teste. Gestão de chave e acessibilidade dos controles ficam para a futura integração. Não houve regressão detectada nos testes do portal. Os resultados do simulador são computacionais.
