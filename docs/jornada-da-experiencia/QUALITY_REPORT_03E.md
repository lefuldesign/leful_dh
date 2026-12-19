# Qualidade e regressão 03E

Base integrada be91368. Primeira rodada compilada em 03c995e. A revisão seguinte corrige a resolução do arquivo de ambiente no lançador e inclui documentos. O ensaio automatizado consulta o HEAD de cada execução e exige que os quatro arquivos correspondam à mesma revisão.

## Código

- 122 testes passaram em 13 arquivos. Atualizada a expectativa de versão nos testes existentes. O formato continua 03D.1.
- TypeScript sem emissão, build e lint da rota, componentes, motor, configuração Vite, lançador e adaptador histórico passaram. Avisos de depreciação do TanStack e de recursos hospedados no build.
- npm run lint global falhou com 2.384 erros e 10 avisos. Saída equivalente à da 03D, com 2.383 erros de formatação e um no-control-regex em src/lib/content-validation.ts. Recomenda-se uma branch de manutenção do portal para tratar primeiro o diagnóstico funcional, depois formatação por módulo. Não houve formatação global ou supressão de regras.

## Regressão no Chromium

Roteiro playthrough03b.py em cópia temporária para preservar imagens anteriores, ativando o Laboratório no segundo cenário. Acesso direto e recarga da Jornada responderam 200. Restaurada a partida após recarga nos cenários 1 e 3. Verificados modo imersivo, cartas, escolhas, relatório, exportação e tratamento de salvamento inválido. Nenhum desvio em relação à [03D](TEST_REPORT_03D.md).

| Persona | Modo | Semente | Resultado | PX | IQE simulado | RP gastos / saldo |
|---|---|---:|---|---:|---:|---:|
| Marina | Desafio | 14 | Vitória com adaptação | 410 | 78,8 | 18 / 6 |
| Rafael | Desafio | 7 | Derrota | 20 | 48 | 2 / 22 |
| Marina | Aprendizagem | 14 | Vitória com revisita | 380 | 78,8 | 19 / 9 |
| Rafael | Aprendizagem | 11 | Vitória | 395 | 78,8 | 17 / 11 |

Identidade Visual respondeu 200. Sem erro de hidratação identificado na Jornada. Em perfil com validação normal de certificados houve ERR_CERT_AUTHORITY_INVALID para Google Fonts e Supabase. Início e Contato retornaram HTTP 500 com erro React 520 na recuperação da renderização. Não atestar homologação completa do portal.

## Privacidade e integridade

Em perfil descartável, consentimento sintético, seis territórios, encerramento, uma resposta técnica Não se aplica e exclusão. Primeira execução com 95 eventos, 29 indicadores e 15 itens. JSON e CSV comparados por campo, ordem, código, versão e SHA. As quantidades podem variar com o salvamento assíncrono. O código não apareceu no relatório do jogador nem no salvamento. A exclusão manteve o relatório, o salvamento e os arquivos baixados. Os testes de unidade conferem descarte de eventos e respostas e exportação nula após exclusão.

O observador opera em memória. Não foram identificados envios automáticos de pesquisa no código ou no ensaio. Durante a observação do tráfego após a abertura, só foram observadas requisições de script na primeira execução. O roteiro verifica ausência do código em URLs e corpos. O portal pode buscar recursos de rede. O ensaio não equivale a auditoria completa de tráfego. Descartar como evidência do piloto qualquer conjunto sem revisão ou com revisão divergente. A interface ainda permite exportação para diagnóstico, e a conferência do roteiro rejeita divergências.

## Acessibilidade

keyboard03c.py passou por consentimento, ativação, interrupção, foco no questionário, Escape, reabertura, quatro downloads, exclusão e retorno à investigação. Zoom nativo de 200% em larguras úteis de 720 e 320 CSS px, diálogo sem transbordamento horizontal. Axe-core não sinalizou violações nos cinco estados do diálogo. Contraste inconclusivo em três, com as mesmas cores da [verificação anterior](ACCESSIBILITY_CHECK_03D.md). Sem Orca instalado ou acesso a leitores reais de outros sistemas. Validar anúncios, foco, contraste nativo e ampliação com as configurações assistivas planejadas.
