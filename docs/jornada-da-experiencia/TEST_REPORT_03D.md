# Verificação técnica 03D

Revisão compilada e exercitada **c17ffd727cd78087a99ff4f1fedac119ed8762cb**, derivada de ce73588. O registro posterior dos relatórios e roteiro de QA não integra esse build. Não houve alteração nos arquivos do motor, catálogo, salvamento ou relatório do jogador.

| Verificação | Resultado |
|---|---|
| npm test | 122 testes em 13 arquivos, incluindo os 121 anteriores |
| npx tsc --noEmit | Aprovado |
| npx eslint vite.config.ts src/components/jornadaExperiencia | Aprovado |
| npm run lint | Falhou com 2.384 erros e 10 avisos. Relatórios idênticos após normalizar caminhos em uma cópia de ce73588 com as mesmas dependências. 2.383 erros de formatação e um no-control-regex em src/lib/content-validation.ts |
| npm run build | Concluído com avisos de depreciação do portal. SHA encontrado no pacote da Jornada |
| npm run preview | HTTP 500 na rota. O adaptador procura dist/server/server.js e o build Nitro gera .output/server/index.mjs |
| Ensaio local | Executado com Node servindo o módulo Nitro compilado por fetch e os arquivos de .output/public em loopback, sem deploy |
| Teclado, zoom e contraste | [Relatório de acessibilidade](ACCESSIBILITY_CHECK_03D.md) |

## Ensaio sintético

O [roteiro](rehearsal03d.py) usa perfil isolado Chromium. Conferiu ativação inicialmente bloqueada, consentiu para teste, configurou semente 7, passou sem intervenção nos seis territórios e encerrou. Preencheu um único marcador técnico “Não se aplica” e deixou os demais itens ausentes. Nenhuma resposta de participante.

O JSON e as três tabelas apresentaram o mesmo código, contrato, versão, esquema e SHA do HEAD compilado. Comparação integral de 95 eventos em ordem, 29 indicadores e 15 itens, incluindo conversão de null para NA. O número de salvamentos pode variar com operações assíncronas. O código da sessão não apareceu no relatório do jogo ou no salvamento. Após exclusão, a caixa voltou desmarcada, o salvamento permaneceu byte a byte idêntico e o JSON normal manteve o mesmo conteúdo. Arquivos baixados não são apagados pela exclusão local.

## Quatro partidas de referência

Reexecução do roteiro playthrough03b.py com saída temporária e ativação do Laboratório no segundo cenário. Os valores representam simulação do motor.

| Persona e modo | Semente | Desfecho | PX | IQE | RP gastos / saldo |
|---|---:|---|---:|---:|---:|
| Marina, Desafio | 14 | Vitória com adaptação | 410 | 78,8 | 18 / 6 |
| Rafael, Desafio | 7 | Derrota | 20 | 48 | 2 / 22 |
| Marina, Aprendizagem | 14 | Vitória após revisita | 380 | 78,8 | 19 / 9 |
| Rafael, Aprendizagem | 11 | Vitória | 395 | 78,8 | 17 / 11 |

## Repetição em build limpo

Na raiz da revisão que contém o roteiro, instalar as dependências conforme LOCAL_SETUP.md, confirmar git status --porcelain vazio e executar npm run build. Executar node docs/jornada-da-experiencia/preview03d.mjs em outro terminal na raiz. Esse adaptador local usa 127.0.0.1 na porta 4215 e serve somente os arquivos públicos e a rota da Jornada. Não reproduz toda a infraestrutura Cloudflare. Definir JOURNEY_URL com o endereço completo da rota desse build e executar python docs/jornada-da-experiencia/rehearsal03d.py com Playwright e Chromium instalados. O teste compara o SHA a git rev-parse HEAD. Não usar servidor dev para essa validação. O roteiro de teclado separado aceita LAB_OUTPUT apontando para uma pasta temporária.
