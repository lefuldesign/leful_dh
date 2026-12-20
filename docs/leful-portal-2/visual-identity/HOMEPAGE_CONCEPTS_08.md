# Três aberturas para a mesma Home

## Comparação local

Em ambiente autorizado com dependências e acesso de leitura pública configurados, executar npm run homologacao. Em rede que exige proxy autorizado para o Node, usar NODE_USE_ENV_PROXY=1 npm run homologacao. Abrir os endereços no navegador da própria máquina.

| Composição | Endereço de desenvolvimento | Escolha espacial |
|---|---|---|
| Base | http://127.0.0.1:4173/ | Axonometria e campo claro atuais |
| A | http://127.0.0.1:4173/?composicao=a | Grafismo à esquerda, plano laranja oblíquo e texto à direita sobre grafite |
| B | http://127.0.0.1:4173/?composicao=b | Construção em perspectiva, trama de pontos e planos separados sobre fundo mineral |
| C | http://127.0.0.1:4173/?composicao=c | Linhas convergentes, vazios, núcleo quente e campo escuro contínuo |

A faixa Estudo local troca a composição ou volta à Base 2.0. Ela é posterior às ações na leitura por teclado. A navegação institucional, a proposta de valor e o restante da Home permanecem funcionais. Se a porta estiver ocupada, iniciar Vite em outra porta de loopback e trocar apenas o número.

O componente Home mantém o agrupamento editorial e a estrutura original. LocalStudy fica condicionado a import.meta.env.DEV e host de loopback. Após hidratar, interpreta apenas a, b ou c. O SSR inicial entrega a base. A troca pode produzir uma breve mudança de composição durante o desenvolvimento. Não há rota nova, preferência persistente, cookie ou seleção remota. O build público usa a abertura 2.0.

## Decisão

Examinar as capturas em desktop e celular antes de escolher a referência. Conferir se a identidade é reconhecível sem o símbolo, se a primeira frase continua clara e se as duas ações têm destaque suficiente. A escolha de A, B ou C deve gerar uma mudança própria após aprovação da direção. Não promover o seletor de estudo ao site.
