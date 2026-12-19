# Saúde das rotas · Etapa 01

Antes = auditoria #5, Worker local sem saída funcional. Depois = build da etapa com transporte autorizado em Wrangler. Comparação de ambientes distintos. O controle com o mesmo transporte já funcionava antes da correção de interface. A coluna final mostra acesso direto e repetição com seguimento de redirecionamentos.

| Caminho | Antes | Leitura do loader público | Depois |
|---|---|---|---|
| / | 500 | page_texts, home | 200 / 200 |
| /sobre | 500 | page_texts, sobre | 200 / 200 |
| /manifesto | 500 | page_texts, manifesto | 200 / 200 |
| /contato | 500 | page_texts, contato | 200 / 200 |
| /servicos | 500 | servicos, projetos e respectivos page_texts em paralelo | 200 / 200 |
| /projetos | 500 | projetos e page_texts | 200 / 200 |
| /academy | 500 | academy_itens, page_texts e cursos | 200 / 200 |
| /academy/cursos/janelas-para-o-futuro | 500 | courses, course_units, course_lessons e seleção pelo slug | 200 / 200 |
| /academy/janelas-para-o-futuro | 301 → 500 | beforeLoad redireciona ao curso | 301 → 200 / 200 |

Para cada caminho usar curl sem -L e com -L, descartando o corpo e registrando apenas o código. Repetir no navegador após hidratação. O redirecionamento legado funcionava antes. O erro ocorria no destino.

O curso ausente /academy/cursos/ausente-etapa-01 retorna 404, página desconhecida passou de 200 a 404. A identidade oficial ausente também passa a 404. /jornada-da-experiencia e /identidade-visual responderam 200. /admin/clientes entregou o shell 200 e levou o navegador anônimo a /auth.

Na porta 4219, a repetição inicial confirmou 500 em /contato, /manifesto e /projetos. Algumas requisições excederam a janela de medição ou foram interrompidas no reinício. Não foram contadas como HTTP 500 novos. A raiz também retornou 500 com a nova mensagem. As nove entradas seguem dependentes de conectividade para homologação padrão.
