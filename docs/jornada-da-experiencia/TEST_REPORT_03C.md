# Verificação técnica 03C

Node 24.22.3, Vitest 4.1.12, Chromium com Playwright. Base integrada com 114 testes aprovados. Na 03C, npm test aprovou 121 testes em 13 arquivos. Os sete novos cobrem consentimento, recusa, eventos e isolamento, pausas sobrepostas, interrupção e exclusão, ausências nas exportações e troca de partida. Passaram npx tsc --noEmit, npx eslint src/components/jornadaExperiencia e npm run build.

## Regressão MIS-01

O roteiro playthrough03b.py foi executado em cópia temporária para preservar capturas históricas, ativando o laboratório no segundo caso. Os quatro relatórios coincidiram com a referência. IQE e PX são valores simulados do motor.

| Persona | Modo | Semente | Resultado | PX | IQE | RP gastos / saldo |
|---|---|---:|---|---:|---:|---:|
| Marina | Desafio | 14 | Vitória com adaptação | 410 | 78,8 | 18 / 6 |
| Rafael | Desafio | 7 | Derrota | 20 | 48 | 2 / 22 |
| Marina | Aprendizagem | 14 | Vitória após revisita | 380 | 78,8 | 19 / 9 |
| Rafael | Aprendizagem | 11 | Vitória | 395 | 78,8 | 17 / 11 |

## Teclado e acessibilidade

O roteiro keyboard03b.py completou a partida. O [novo roteiro](keyboard03c.py) percorreu com Tab, Espaço, Enter e Escape a ativação, o dado, a interrupção, o formulário, as quatro exportações e a exclusão, verificando foco visível e continuidade na investigação. Para repetir, usar o servidor de [homologação](LOCAL_SETUP.md) e Python com Playwright e Chromium disponíveis.

```sh
LAB_OUTPUT=/tmp/jornada-sintetica python docs/jornada-da-experiencia/keyboard03c.py
```

Axe-core no escopo da Jornada, regras WCAG A e AA até 2.2, sem violações sinalizadas em consentimento, controle, instrumento e janela de 320 px. Contraste ficou inconclusivo nos três últimos estados. O diálogo a 320 px teve largura interna e de conteúdo de 280 px. A arena foi verificada de 320 a 1440 px. Confirmar manualmente contraste, ampliação real, leitores de tela e navegadores adicionais antes do piloto. Nenhum teste automático demonstra acessibilidade universal, satisfação ou aprendizagem.
