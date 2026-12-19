# Regressão · Etapa 01

| Verificação | Resultado |
|---|---|
| npm test | 127/127 em 14 arquivos, incluindo os 122 anteriores |
| npx tsc --noEmit | passou |
| ESLint dos cinco módulos TS/TSX alterados | passou |
| npm run build | passou, avisos de externalização de módulos Node em dependências do sanitize-html |
| npm run preview | Wrangler iniciou. Ver limites de rede no relatório de prévia |

Os cinco novos casos verificam foco, mensagem e bloqueio de repetição durante nova tentativa, distinção de ausência, recuperação SSR em português e dois caminhos inexistentes (página e arquivo). O lint global preexistente não integra este resultado.

## Chromium local

Com o transporte do relatório de prévia, em 1440, 768, 390 e 320 px de largura por 900 px de altura, acesso direto e reload das nove entradas resultaram em 36 pares HTTP 200 finais. Tab encontrou um link, sem exceção JavaScript não tratada ou excesso de largura do documento no instante medido. Algumas telas ainda hidratavam nessa medição. A raiz do layout limita overflow horizontal, portanto essa métrica não exclui recortes internos.

Em cada largura, o teste local devolveu 503 na leitura de /sobre. O documento respondeu 500, o foco chegou ao H1, o alerta apareceu e Tab alcançou Tentar novamente. Removida a falha, Enter recuperou o título real. Uma verificação paralela de Academy coincidiu com a falha induzida e retornou 500. Repetida sem indução, retornou 200. O estado de carregamento da nova tentativa foi verificado em teste de componente.

A matriz de larguras precedeu o ajuste final da rota curinga. Depois do ajuste, repetiu-se a matriz HTTP no build final, inclusive os controles de ausência e a identidade. Sem leitor de tela real, aparelho físico, inspeção completa de todos os controles, validação de produção, editor Lovable ou sessão privada. A cobertura de CADUX e Workspace é limitada à suíte existente e às verificações anônimas aplicáveis.
