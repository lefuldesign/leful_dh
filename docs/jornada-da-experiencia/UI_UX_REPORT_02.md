# UI e UX · revisão técnica da arena

Esta é uma inspeção da implementação e de capturas reais do Chromium. Não houve estudo de usabilidade com participantes.

|Aspecto|Observação|Próxima verificação|
|---|---|---|
|Identidade|A marca do portal permanece na navegação. A Jornada tem título tipográfico e peças hexagonais próprias. Inter vem da raiz, com alternativas locais. Não há arquivo específico de marca do jogo ou Space Grotesk no projeto.|Direção de arte pode confirmar a assinatura.|
|Hierarquia|O portal destaca o início da partida e a única missão. A arena separa saldo e PX da qualidade e das barreiras.|Testar se os jogadores distinguem os três conceitos sem consultar o manual.|
|Legibilidade|Contraste alto no texto principal. A paleta dimensional aparece também em ícones com nomes e números.|Os rótulos internos do SVG encolhem no smartphone. A representação textual expande os nomes e estados.|
|Consistência|Laranja identifica a ação primária e a posição atual. Azul acompanha contexto e informações auxiliares. O relatório preserva os mesmos identificadores.|Verificar se o texto dos estados basta em alto contraste forçado.|
|Orientação espacial|O tabuleiro mantém pessoa no centro, sequência horária e marcador de posição. O estado textual informa revisitas e barreiras sem exigir clicar no SVG.|Comparar a consulta no mapa à lista textual.|
|Ações|Na mão, o primeiro clique define a principal. Slots permitem remover e reorganizar por nova escolha. Há rascunho, reserva e confirmação posterior.|Avaliar a facilidade de substituir a principal preservando apoios.|
|Carga cognitiva|Painéis recolhíveis contêm evidências, conquistas e barreiras. As seis cartas aparecem juntas no desktop.|A reviravolta e as consequências ocupam várias linhas. Verificar se os jogadores encontram a confirmação abaixo da dobra.|
|Feedback|O dado sugere um olhar. A mão marca seleção, custo e bloqueio. A consequência explica cobrança e variação. A conquista detalha PX.|Avaliar a compreensão de cartas pagas sem benefício.|
|Continuidade|Os seis momentos usam a mesma arena e o foco se desloca ao título da etapa. A volta ao portal permite retomar.|Comparar a orientação após uma pausa longa.|
|Responsividade|Tablet coloca o mapa acima das laterais. Smartphone empilha os painéis e adapta a mão. Botão de salto leva diretamente à rodada.|O percurso vertical é longo. Avaliar em aparelhos físicos e com tecnologia assistiva.|
|Caráter lúdico|Peças, pino, cartas, dado e reviravoltas apoiam decisões. O movimento é breve e opcional. Não há áudio automático.|Verificar envolvimento e compreensão em sessão moderada.|

O conteúdo dos incidentes e as perguntas por persona são hipóteses narrativas educativas. Não são falas coletadas em pesquisa. Os próximos testes devem verificar se participantes conseguem localizar uma evidência, adaptar um plano bloqueado, entender o IQE e reconhecer uma pendência mesmo com alta pontuação.
