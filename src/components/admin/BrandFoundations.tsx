import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, Check, Copy, Layers, Triangle, Users, Video } from 'lucide-react';
import identity from '@/assets/leful-official-identity.png.asset.json';
import stationery from '@/assets/leful-papelaria.png.asset.json';
import signage from '@/assets/leful-sinalizacao.png.asset.json';
import studio from '@/assets/leful-estudio-referencia.png.asset.json';
import concept from '@/assets/leful-peca-conceito-codigo.jpg.asset.json';
import architecture from '@/assets/leful-peca-arquitetura.jpg.asset.json';
import system from '@/assets/leful-peca-sistema.jpg.asset.json';
import bespoke from '@/assets/leful-peca-sob-medida.jpg.asset.json';
import { BrandImage } from '@/legacy/components/BrandImage';

const palette = [
  { name: 'Azul sinal', hex: '#019FDE', token: '--lf-brand-signal', group: 'principal', source: 'Sinalização · amostra RGB #019FDE', use: 'Planos geométricos e destaques, com texto noite.', text: '#12171B', ratio: '6,0:1' },
  { name: 'Grafite', hex: '#333333', token: '--lf-brand-graphite', group: 'principal', source: 'Papelaria · aproximação dos cinzas #383838–#4B4B4B', use: 'Assinatura institucional e estrutura, com texto branco.', text: '#FFFFFF', ratio: '12,6:1' },
  { name: 'Branco', hex: '#FFFFFF', token: '--lf-brand-white', group: 'principal', source: 'Papelaria · branco normalizado, sem sombras do mockup', use: 'Respiro e leitura, com texto noite.', text: '#12171B', ratio: '18,0:1' },
  { name: 'Noite', hex: '#12171B', token: '--lf-brand-night', group: 'complementar', source: 'Peças escuras · amostra RGB #12171B', use: 'Aberturas técnicas, com texto branco.', text: '#FFFFFF', ratio: '18,0:1' },
  { name: 'Petróleo vivo', hex: '#279EB2', token: '--lf-brand-teal', group: 'complementar', source: 'Peça “Do conceito ao código” · amostra #279EB2', use: 'Conexões e sublinhados, com texto noite.', text: '#12171B', ratio: '5,7:1' },
  { name: 'Laranja criação', hex: '#EB5F2C', token: '--lf-brand-energy', group: 'complementar', source: 'Cor já usada na Home; apoio quente no estúdio', use: 'Ponto focal de criação, com texto noite.', text: '#12171B', ratio: '5,3:1' },
  { name: 'Papel', hex: '#F5F4EF', token: '--lf-brand-paper', group: 'complementar', source: 'Diagrama técnico · amostra RGB #F5F4EF', use: 'Superfícies editoriais, com texto noite.', text: '#12171B', ratio: '16,4:1' },
  { name: 'Névoa', hex: '#C7E4EA', token: '--lf-brand-mist', group: 'complementar', source: 'Peça clara · amostra do sublinhado #C7E4EA', use: 'Destaques suaves, com texto noite.', text: '#12171B', ratio: '13,5:1' },
];
const functional = [
  ['Azul ação', '#0B6FA4', 'Texto branco · 5,5:1. Links e ações em fundos claros.'],
  ['Petróleo texto', '#1A7384', 'Texto branco · 5,5:1. Variante escurecida para leitura.'],
  ['Cinza leitura', '#5D666D', 'Sobre papel · 5,3:1. Legendas e informação secundária.'],
  ['Amarelo foco', '#FFB020', 'Contorno externo duplo com noite; não é uma cor de categoria.'],
];
const families = [
  ['Início', 'Preservar o quadrado laranja, a tipografia expressiva e a composição assimétrica. A assinatura é a referência, não um molde para copiar.'],
  ['Sobre e Manifesto', 'Narrativa editorial em papel e noite; fotografias conceituais identificadas, margens amplas e frases com destaque pontual.'],
  ['Serviços e seus detalhes', 'Fichas abertas numeradas; laranja marca o próximo passo, azul organiza entregáveis. Sem coleções de caixas genéricas.'],
  ['Projetos e seus detalhes', 'Galeria orientada por imagens, legendas e processo. Grafite e azul dão unidade; evidências reais têm prioridade sobre decoração.'],
  ['Academy e cursos', 'Índice editorial, percurso de aprendizagem e azul de orientação. Na aula, reduzir grafismos para priorizar texto, vídeo e progresso.'],
  ['Contato e Agendamento', 'Canais claros e formulário legível; um acento quente e sinais técnicos discretos, sem competição com campos ou ações.'],
  ['Login e cadastro', 'Manter o fundo aprovado; título claro, poucos campos, erros explicados e contraste estável. Nenhuma mudança de acesso nesta etapa.'],
  ['Aluno, cliente e administração', 'Mais densidade útil, menos decoração. Mesmos controles e ícones; curso, quadro de tarefas e edição preservam suas hierarquias.'],
  ['Livros, política e conteúdo reservado', 'Leitura em papel, largura controlada e navegação clara. Reservas e estados são informados por texto, nunca só por cor.'],
];
const textures = [ ['lf-brand-blueprint', '01 · Malha de projeto'], ['lf-brand-blueprint lf-brand-dark', '02 · Blueprint noite'], ['lf-brand-dots', '03 · Pontos de conexão'], ['lf-brand-grain', '04 · Papel mineral'] ];
const tokenCode = ':root {\n  --lf-brand-signal: #019FDE;\n  --lf-brand-graphite: #333333;\n  --lf-brand-night: #12171B;\n  --lf-brand-white: #FFFFFF;\n  --lf-brand-teal: #279EB2;\n  --lf-brand-energy: #EB5F2C;\n  --lf-brand-paper: #F5F4EF;\n  --lf-brand-mist: #C7E4EA;\n  --lf-brand-action: #0B6FA4;\n  --lf-brand-text: #5D666D;\n  --lf-brand-focus: #FFB020;\n  --lf-brand-title: "Oswald", sans-serif;\n  --lf-brand-body: "Inter", sans-serif;\n}\n/* Carregar as fontes e BrandSystem.css após os estilos legados. */';

function Chapter({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return <section id={id} className="lf-brand-chapter"><div className="lf-brand-chapter-heading"><span className="lf-brand-label">{number} /</span><h2>{title}</h2></div>{children}</section>;
}
/** Decorative geometry: an extension of the triangle, not a replacement logo. */
export function BrandGeometry() {
  return <svg viewBox="0 0 400 340" className="lf-brand-geometry" aria-hidden="true"><path d="M50 35L345 170L50 305Z" className="lf-brand-geo-outline" /><path d="M65 65L315 170L65 275Z" className="lf-brand-geo-plane" /><path d="M65 275L190 170H315Z" className="lf-brand-geo-blue" /><circle cx="292" cy="60" r="12" className="lf-brand-geo-dot" /><path d="M12 145L36 130V160Z M278 267L305 250V282Z" className="lf-brand-geo-small" /><path d="M40 20V0M30 10H50M350 320V340M340 330H360" className="lf-brand-geo-register" /></svg>;
}

export default function BrandFoundations({ kind = 'identity', publicView = false }: { kind?: 'identity' | 'system'; publicView?: boolean }) {
  const isSystem = kind === 'system';
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [validated, setValidated] = useState(false);
  const title = isSystem ? 'Design System LeFul' : 'Identidade Visual LeFul';
  const chapters = [['fundamentos','Fundamentos'],['cores','Paleta de cores'],['tipografia','Tipografia'],['grafismos','Grafismos e texturas'],['aplicacoes','Aplicações'],...(isSystem ? [['componentes','Elementos de interface']] : [['marca','Uso da marca']]),['estrategia','Aplicação no portal'],['acessibilidade','Acessibilidade']];
  async function copyTokens() {
    try { await navigator.clipboard.writeText(tokenCode); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
  }
  return <main className={`lf-brand-book ${publicView ? 'lf-brand-public' : 'lf-brand-admin'}`}>
    <header className="lf-brand-cover lf-brand-blueprint lf-brand-dark">
      <div className="lf-brand-cover-top"><span className="lf-brand-label">LeFul Design House / {isSystem ? 'Sistema digital' : 'Manual de aplicação'}</span><span className="lf-brand-label">Design · Tecnologia · Educação</span></div>
      <div className="lf-brand-cover-grid"><div><p className="lf-brand-label lf-brand-accent">Da identidade à experiência</p><h1>{title}</h1><p className="lf-brand-cover-lead">Precisão técnica.<br />Energia criativa.<br /><span>Conhecimento em movimento.</span></p><p className="lf-brand-cover-note">Uma linguagem visual para uma casa de projetos — da forma geométrica à experiência de quem aprende, cria e transforma.</p><a className="lf-brand-button lf-brand-button-signal" href="#fundamentos">Explorar o {isSystem ? 'sistema' : 'manual'} <ArrowRight size={18} aria-hidden="true" /></a></div><div className="lf-brand-cover-art"><BrandGeometry /><span className="lf-brand-label">01 / Forma · conexão · direção</span></div></div>
      <div className="lf-brand-cover-bottom"><span>Geometria como linguagem. Conteúdo como centro.</span><span>Referências visuais / dezembro 2026</span></div>
    </header>
    <div className="lf-brand-body-grid"><nav className="lf-brand-index" aria-label={`Seções do ${title}`}><p className="lf-brand-label">Índice /</p>{chapters.map(([id,label], i) => <a key={id} href={`#${id}`}><span>{String(i+1).padStart(2,'0')}</span>{label}</a>)}{!publicView && <Link to={isSystem ? '/admin/identidade-visual' : '/admin/design-system'} className="lf-brand-crosslink">{isSystem ? 'Manual da marca' : 'Design System'} <ArrowRight size={16} aria-hidden="true" /></Link>}</nav>
    <div className="lf-brand-content">
      <Chapter id="fundamentos" number="01" title="Uma marca, três forças.">
        <p className="lf-brand-intro">A LeFul integra Design, Tecnologia e Educação. Sua comunicação não precisa escolher entre rigor e criatividade: a identidade vive no encontro dos dois.</p>
        <div className="lf-brand-pillars">{[['Design','Composição, forma e ponto focal quente.'],['Tecnologia','Malhas, precisão e conexões.'],['Educação','Hierarquia, clareza e espaço para aprender.']].map(([t,d],i)=><article key={t}><span className="lf-brand-label">0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="lf-brand-observation"><strong>O que as referências mostram</strong><p>Triângulo direcional com planos cinza e azul, casa em negativo na marca oficial, pequenos triângulos satélites e ponto circular. As peças acrescentam malhas ortogonais, marcas de registro, fios de conexão, sublinhados e numeração técnica.</p><p>A Home contribui com o laranja, a assimetria e a presença expressiva dos títulos. Preservar esse calor evita transformar o portal em uma interface fria e monocromática.</p></div>
      </Chapter>
      <Chapter id="cores" number="02" title="Cor com função e presença.">
        <p>Valores RGB de referência extraídos das imagens, normalizados quando há luz ou sombra. Não são especificações Pantone ou CMYK oficiais; o azul varia entre sinalização, papelaria e peças digitais.</p>
        {['principal','complementar'].map(g=><div key={g}><h3 className="lf-brand-subhead">Paleta {g}</h3><div className="lf-brand-palette">{palette.filter(c=>c.group===g).map(c=><article key={c.token} className="lf-brand-swatch"><div className="lf-brand-swatch-color" style={{background:c.hex,color:c.text}}><span>Aa</span><span>{c.ratio}</span></div><h4>{c.name}</h4><code>{c.hex}</code><p>{c.use}</p><details><summary>Origem e variável</summary><p>{c.source}</p><code>{c.token}</code></details></article>)}</div></div>)}
        <h3 className="lf-brand-subhead">Variantes funcionais</h3><div className="lf-brand-functional">{functional.map(([n,h,d])=><div key={n}><span style={{background:h}} aria-hidden="true" /><strong>{n} <code>{h}</code></strong><p>{d}</p></div>)}</div>
        <p className="lf-brand-callout"><strong>Azul luminoso não é azul de texto.</strong> Branco sobre azul sinal mede aproximadamente 3,0:1; sobre petróleo vivo, 3,2:1. Para texto comum, use noite nessas superfícies ou a variante azul ação com branco. Os índices das amostras usam exatamente o par exibido.</p>
        <p>Índigo #3129A3 e ciano #14D0F5 aparecem no diagrama técnico, mas não se repetem como assinatura nas outras peças. Reservar para diagramas pontuais, sem criar novas categorias da marca.</p>
      </Chapter>
      <Chapter id="tipografia" number="03" title="Expressão nos títulos. Conforto na leitura.">
        <p>As imagens mostram títulos sans-serif fortes, textos de leitura neutros e pequenas legendas monoespaçadas. Não é possível identificar a família exata a partir destas imagens rasterizadas; a combinação abaixo é uma recomendação para o portal, não uma identificação do logotipo.</p>
        <div className="lf-brand-type-title"><span className="lf-brand-label">Títulos / Oswald · 400, 600, 700</span><p>Do conceito<br />à experiência.</p><span>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz · 0123456789</span></div>
        <div className="lf-brand-type-body"><span className="lf-brand-label">Textos / Inter · 400, 500, 600, 700</span><p className="lf-brand-intro">Design, tecnologia e educação ganham sentido quando ajudam as pessoas.</p><p>Inter organiza textos, legendas, menus e campos com boa leitura em diferentes tamanhos. Oswald mantém a personalidade condensada já presente na Home, sem exigir títulos em caixa alta em todas as páginas.</p></div>
        <div className="lf-brand-specs"><div><strong>Títulos</strong><p>H1: 40–80 px · H2: 28–44 px · H3: 22–28 px. Entrelinha de 1,05 a 1,2. Escala fluida, sem cortar palavras.</p></div><div><strong>Leitura</strong><p>Texto: 16–18 px · entrelinha 1,6–1,75 · largura de 55–72 caracteres. Alinhamento à esquerda, sem hifenização automática.</p></div><div><strong>Legendas técnicas</strong><p>13–14 px; fonte monoespaçada do sistema apenas para códigos e números. Não substituir os textos corridos por linguagem de terminal.</p></div></div>
      </Chapter>
      <Chapter id="grafismos" number="04" title="Um vocabulário, não um enfeite.">
        <p>Recursos novos desenhados por código a partir das referências. O triângulo conduz; o ponto marca uma conexão; a malha organiza. São extensões decorativas, nunca versões alternativas do logotipo.</p>
        <div className="lf-brand-textures">{textures.map(([c,n])=><figure key={n}><div className={`lf-brand-texture ${c}`} aria-hidden="true"><span className="lf-brand-register" /></div><figcaption>{n}<code>{c}</code></figcaption></figure>)}</div>
        <div className="lf-brand-graphic-strip"><div className="lf-brand-shape-sample"><BrandGeometry /></div><div><span className="lf-brand-label">05 / Plano direcional</span><h3>Construir com a geometria da marca.</h3><p>Planos triangulares, recorte diagonal e ponto satélite. Usar uma composição dominante por abertura; manter as formas fora da área de leitura.</p><p><span className="lf-brand-underline">Sublinhar uma ideia</span>, não cada frase.</p><div className="lf-brand-connector" aria-hidden="true" /><code>lf-brand-underline · lf-brand-connector</code></div></div>
        <p className="lf-brand-callout">Malha larga, linhas discretas e granulação leve. Nada de animação automática, sombras volumétricas, ícones com aparência infantil ou textura atrás de textos longos.</p>
      </Chapter>
      <Chapter id="aplicacoes" number="05" title="A mesma marca, em diferentes escalas.">
        <div className="lf-brand-applications">{[[stationery,'Papelaria','Diagonal azul, respiro e estrutura grafite.'],[signage,'Sinalização','Planos direcionais e leitura à distância.'],[studio,'Ambiente conceitual','Apoio quente, materialidade e presença da marca.']].map(([a,t,d]) => {
          const asset = a as typeof stationery;
          return <figure key={String(t)}><BrandImage src={asset.url} alt={String(t)} width={1920} height={1080} loading="lazy" /><figcaption><h3>{String(t)}</h3><p>{String(d)}</p></figcaption></figure>;
        })}</div>
        <p className="lf-brand-small">Imagens enviadas pelo proprietário, usadas como referências conceituais; não comprovam sede, evento realizado ou material produzido.</p>
        <details className="lf-brand-reference-details"><summary>Ver as quatro peças digitais de referência</summary><div className="lf-brand-reference-grid">{[[concept,'Do conceito ao código'],[architecture,'Arquitetura e acessibilidade'],[system,'Diagrama de sistema'],[bespoke,'Projetos sob medida']].map(([a,t])=><figure key={String(t)}><BrandImage src={(a as typeof concept).url} alt={String(t)} width={895} height={1120} loading="lazy" /><figcaption>{String(t)}</figcaption></figure>)}</div><p className="lf-brand-small">Textos, domínios e selos destas peças não são adotados automaticamente. Menções a “100% compliant”, AAA ou normas exigem auditoria própria antes de qualquer afirmação pública.</p></details>
      </Chapter>
      {isSystem ? <Chapter id="componentes" number="06" title="Interfaces com assinatura, sem excesso.">
        <p>Mesma linguagem para ações, fichas abertas e informação editorial. Uma caixa só se justifica quando reúne controles ou diferencia um estado — não para cercar todo conteúdo.</p>
        <div className="lf-brand-interface-sample"><span className="lf-brand-label">Exemplo / ficha aberta</span><div className="lf-brand-service-demo"><span>01</span><div><h3>Design que conecta ideias e pessoas.</h3><p>Exemplo visual da composição, sem acrescentar uma oferta ao catálogo.</p><Link to="/servicos" className="lf-brand-text-link">Explorar serviços <ArrowRight size={18} aria-hidden="true" /></Link></div></div><div className="lf-brand-button-row"><Link to="/contato" className="lf-brand-button lf-brand-button-action">Conversar sobre um projeto <ArrowRight size={18} aria-hidden="true" /></Link><Link to="/projetos" className="lf-brand-button lf-brand-button-outline">Ver projetos</Link></div></div>
        <div className="lf-brand-icon-row" aria-label="Exemplos da família de ícones flat">{[[BookOpen,'Aprendizagem'],[Video,'Vídeo'],[Users,'Pessoas'],[Layers,'Projetos'],[Triangle,'Forma']].map(([I,n])=>{const Icon=I as typeof BookOpen;return <span key={String(n)}><Icon size={26} strokeWidth={1.7} aria-hidden="true" />{String(n)}</span>;})}</div>
        <form className="lf-brand-demo-form" onSubmit={e=>{e.preventDefault();setValidated(true);}}><label htmlFor="brand-email">E-mail para testar o campo</label><input id="brand-email" type="email" required placeholder="nome@exemplo.com" /><button type="submit" className="lf-brand-button lf-brand-button-action">Testar preenchimento</button>{validated && <p role="status">Preenchimento válido. Este exemplo não envia nem armazena seus dados.</p>}</form>
        <div className="lf-brand-code-header"><h3>Variáveis reutilizáveis</h3><button className="lf-brand-button lf-brand-button-outline" type="button" onClick={copyTokens}>{copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{copied ? 'Variáveis copiadas' : 'Copiar variáveis'}</button></div><pre className="lf-brand-code"><code>{tokenCode}</code></pre><p role="status">{copyError ? 'Não foi possível copiar automaticamente. Selecione o código acima.' : copied ? 'Variáveis copiadas para a área de transferência.' : ''}</p>
        <pre className="lf-brand-code"><code>{'<section className="lf-brand-blueprint lf-brand-dark">…</section>\n<div className="lf-brand-dots" aria-hidden="true" />\n<div className="lf-brand-grain" aria-hidden="true" />\n<span className="lf-brand-underline">Ideia principal</span>'}</code></pre>
      </Chapter> : <Chapter id="marca" number="06" title="A marca é um original, não uma aproximação.">
        <div className="lf-brand-logo-grid"><div className="lf-brand-logo-space"><BrandImage src={identity.url} alt="Identidade visual oficial LeFul" width={240} height={240} loading="lazy" /></div><div><h3>Preservar a assinatura oficial.</h3><p>Usar o arquivo oficial, sem redesenhar a casa, alterar proporções, girar o símbolo ou recolorir os planos. Grafismos derivados não substituem a marca.</p><a href={identity.url} target="_blank" rel="noreferrer" className="lf-brand-button lf-brand-button-outline">Abrir arquivo oficial <ArrowRight size={18} aria-hidden="true" /></a></div></div>
        <p className="lf-brand-callout"><strong>Recomendações provisórias:</strong> respiro mínimo de metade da altura do símbolo; símbolo com ao menos 32 px no digital e 10 mm no impresso. Validar com o arquivo original e prova de impressão; estas medidas não foram extraídas de um manual técnico oficial.</p><p>Não inventar versão negativa. Sobre fundo escuro, usar a versão oficial apropriada ou uma área clara de proteção. Nunca aplicar brilho, efeitos tridimensionais ou distorção.</p>
      </Chapter>}
      <Chapter id="estrategia" number="07" title="Uniformizar a linguagem, não as páginas.">
        <p className="lf-brand-intro">A aplicação completa no portal é a próxima etapa. Estes fundamentos já estão nas duas páginas de referência; as demais mantêm sua apresentação e funcionamento nesta entrega.</p>
        <div className="lf-brand-family-list">{families.map(([t,d],i)=><article key={t}><span className="lf-brand-label">{String(i+1).padStart(2,'0')}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        <ol className="lf-brand-rollout"><li><strong>Consolidar a base.</strong> Validar paleta e fontes; substituir valores locais por variáveis sem alterar a Home aprovada.</li><li><strong>Aplicar por família.</strong> Começar por Serviços, Projetos e Academy; depois institucional, contato, acesso e áreas de trabalho.</li><li><strong>Conferir os percursos.</strong> Lista → detalhe → ação; curso → unidade → conta. Não mudar dados, permissões ou destinos como efeito do redesenho.</li><li><strong>Verificar em conjunto.</strong> Computador e celular, teclado, foco, contraste, imagens ausentes, estados de erro e conteúdo longo.</li></ol>
      </Chapter>
      <Chapter id="acessibilidade" number="08" title="Clareza é parte do projeto.">
        <ul className="lf-brand-checklist"><li>Texto comum: contraste mínimo de 4,5:1; texto grande e elementos essenciais: 3:1.</li><li>Foco visível, controles com alvo de pelo menos 44 × 44 px e rótulos explícitos.</li><li>Ícones flat com traço uniforme; estados e instruções sempre acompanhados por texto.</li><li>Grafismos decorativos fora da leitura; fotos informativas com descrição e proporções reservadas.</li><li>Sem hifenização automática, cortes de palavras ou movimento decorativo obrigatório.</li></ul>
        <p className="lf-brand-small">Contrastes calculados para pares sólidos desta paleta. Isso não certifica conformidade do portal com WCAG ou ABNT; cada aplicação precisa ser verificada no contexto real.</p>
      </Chapter>
      <footer className="lf-brand-book-end"><span className="lf-brand-label">LeFul / Design · Tecnologia · Educação</span><a href="#" className="lf-brand-text-link">Voltar ao início do manual ↑</a></footer>
    </div></div>
  </main>;
}
