# Verificação da Tarefa 03B

Base 9bac3a5, árvore limpa, 109 testes em 12 arquivos. Ao final, 114 testes em 12 arquivos. As cinco adições verificam ativação e controles, saída sem novo salvamento, estado da intenção e cartas na reviravolta, interação com o manual e saída para o portal. O teste de unidade fornece os métodos de diálogo ausentes no jsdom. O comportamento nativo também foi exercitado em Chromium.

## Reprodução

Na raiz com dependências instaladas, executar os comandos abaixo. Os scripts de navegador requerem Python com Playwright e Chromium. O caminho padrão do navegador é /usr/bin/chromium e pode ser configurado com CHROMIUM.

```sh
npm test
npx tsc --noEmit
npx eslint src/components/jornadaExperiencia
npm run build
npm run homologacao
```

Em outro terminal na raiz, com o servidor ativo, executar os roteiros. Nesta avaliação foi usada a porta alternativa 4195 com JOURNEY_URL configurada para a rota da Jornada. O padrão dos scripts é 4173. A execução de playthrough03b.py renova as imagens de depois. Para reproduzir o antes, aponte JOURNEY_URL para um servidor separado em 9bac3a5 e use BEFORE=1 somente nesse servidor.

```sh
python docs/jornada-da-experiencia/playthrough03b.py
python docs/jornada-da-experiencia/keyboard03b.py
python docs/jornada-da-experiencia/reflow03b.py
```

## Regressão de MIS-01

Estrategista nos quatro percursos. Verificação pelos controles do navegador e pelos relatórios JSON exportados.

|Pessoa e modo|Semente|Faces|PX|IQE|RP gastos / restantes|Resultado|
|---|---|---|---:|---:|---|---|
|Marina · Desafio|14|6 6 5 2 1 2|410|78,8|18 / 6|Vitória com adaptação de FUN-02 para USA-07|
|Rafael · Desafio|7|3 4 2 6 5 4|20|48|2 / 22|Três barreiras abertas|
|Marina · Aprendizagem|14|6 6 5 2 1 2 2|380|78,8|19 / 9|Vitória após revisitar Acesso e resolver B-02|
|Rafael · Aprendizagem|11|5 4 3 6 1 2|395|78,8|17 / 11|Vitória|

Os resultados reproduziram 03A. Houve retomada após recarga nos dois modos e recusa de um registro inválido em perfil descartável. A partida adicional por teclado chegou a Missão com pendências. As medidas de rolagem estão em UX_REVIEW_03B.md. A avaliação de contraste e seus limites estão em ACCESSIBILITY_REPORT_03B.md.

Durante a validação, um roteiro inicial parou antes do terceiro percurso por ausência da função de ajuste de janela. O script passou a usar diretamente a API do Playwright. Também foram corrigidos o teste de diálogo do jsdom, a identificação ambígua entre consulta e remoção de apoio e a leitura tipada do atributo de modo. As verificações finais usam os roteiros corrigidos.
