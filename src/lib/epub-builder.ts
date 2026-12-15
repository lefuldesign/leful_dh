import sanitizeHtml from "sanitize-html";
/** Montagem de livros EPUB 3 a partir do HTML de um documento Word. Sem dependências de navegador. */

export type EpubTemplate = "editorial" | "academico" | "contemporaneo";
export const epubTemplates: Record<EpubTemplate, { label: string; description: string; css: string }> = {
  editorial: {
    label: "Editorial LeFul",
    description: "Títulos em caixa alta com acento laranja e texto sem serifa.",
    css: `body{font-family:"Helvetica Neue",Arial,sans-serif;line-height:1.6;margin:5%;color:#1E2229}
h1{font-size:1.9em;text-transform:uppercase;letter-spacing:.03em;border-top:.25em solid #EB5F2C;padding-top:.6em;margin:0 0 1.2em}
h2{font-size:1.3em;color:#0B6FA4;margin:1.8em 0 .6em}h3{font-size:1.1em;margin:1.4em 0 .4em}
p{margin:0 0 .9em;text-align:left}blockquote{border-left:.2em solid #EB5F2C;margin:1em 0;padding-left:1em}`,
  },
  academico: {
    label: "Acadêmico",
    description: "Texto serifado, justificado, com recuo de parágrafo.",
    css: `body{font-family:Georgia,"Times New Roman",serif;line-height:1.55;margin:6%;color:#111}
h1{font-size:1.7em;text-align:center;margin:2em 0 1.6em;font-weight:normal}
h2{font-size:1.25em;margin:1.8em 0 .6em}h3{font-size:1.05em;font-style:italic;margin:1.4em 0 .4em}
p{margin:0;text-indent:1.4em;text-align:justify}h1+p,h2+p,h3+p{text-indent:0}blockquote{margin:1em 2em;font-size:.95em}`,
  },
  contemporaneo: {
    label: "Contemporâneo",
    description: "Leitura arejada, títulos em azul e mais espaço entre parágrafos.",
    css: `body{font-family:Verdana,Geneva,sans-serif;line-height:1.75;margin:7%;color:#22262d}
h1{font-size:2em;color:#0B6FA4;margin:0 0 1.4em;line-height:1.2}
h2{font-size:1.3em;margin:2em 0 .7em;border-bottom:1px solid #c9d3da;padding-bottom:.3em}h3{font-size:1.1em;color:#EB5F2C;margin:1.5em 0 .5em}
p{margin:0 0 1.1em}blockquote{background:#eef6fb;margin:1.2em 0;padding:1em 1.2em}`,
  },
};
const sharedCss = `img{max-width:100%;height:auto}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:.3em .5em}
nav ol{list-style:none;padding-left:0}nav ol ol{padding-left:1.2em}nav a{text-decoration:none;color:inherit}
.cover{text-align:center;margin:0;padding:0}.cover img{max-height:100%}.title-page{text-align:center;margin-top:30%}`;

export type Section = { title: string; anchor: string };
export type Chapter = { title: string; html: string; sections: Section[] };
export type EpubMeta = { title: string; author: string; language: string; publisher: string; description: string; identifier: string; modified: string };
export type EpubImage = { name: string; type: string; data: Uint8Array };
export type EpubFile = { path: string; content: string | Uint8Array };

export const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const stripTags = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

/** Torna o HTML do Word válido como XHTML: fecha elementos vazios e troca entidades nomeadas. */
export function toXhtml(html: string): string {
  return html
    .replace(/<(br|hr)\s*\/?>/gi, "<$1/>")
    .replace(/<img\b([^>]*?)\s*\/?>/gi, "<img$1/>")
    .replace(/&nbsp;/g, "&#160;")
    .replace(/<a id="([^"]*)"><\/a>/g, '<span id="$1"></span>');
}

/**
 * Divide o documento em capítulos: cada "Título 1" abre um capítulo e cada "Título 2" vira uma seção do sumário.
 * O conteúdo anterior ao primeiro título vira uma abertura; sem títulos, o documento inteiro é um capítulo.
 */
export function splitChapters(html: string, fallbackTitle = "Texto"): Chapter[] {
  const parts = html.split(/(?=<h1\b)/i).map((part) => part.trim()).filter(Boolean);
  const chapters: Chapter[] = [];
  parts.forEach((part) => {
    const heading = part.match(/^<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const title = heading ? stripTags(heading[1] ?? "") : chapters.length === 0 && parts.length > 1 ? "Abertura" : fallbackTitle;
    if (!heading && !stripTags(part) && !/<img/i.test(part)) return;
    const index = chapters.length + 1;
    const sections: Section[] = [];
    const body = part.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (_match, _attrs: string, inner: string) => {
      const anchor = `c${index}-s${sections.length + 1}`;
      sections.push({ title: stripTags(inner), anchor });
      return `<h2 id="${anchor}">${inner}</h2>`;
    });
    chapters.push({ title: title || `Capítulo ${index}`, html: body, sections: sections.filter((s) => s.title) });
  });
  return chapters;
}

/** Retira imagens embutidas do Word e as transforma em arquivos do livro. */
export function extractImages(html: string): { html: string; images: EpubImage[] } {
  const images: EpubImage[] = [];
  const out = html.replace(/src="data:(image\/(png|jpeg|gif|webp|svg\+xml));base64,([^"]+)"/g, (_m, type: string, ext: string, b64: string) => {
    const name = `img-${images.length + 1}.${ext === "jpeg" ? "jpg" : ext === "svg+xml" ? "svg" : ext}`;
    const binary = atob(b64);
    const data = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) data[i] = binary.charCodeAt(i);
    images.push({ name, type, data });
    return `src="images/${name}"`;
  });
  return { html: out, images };
}

const page = (title: string, body: string, lang: string, bodyAttrs = "") => `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${lang}" lang="${lang}">
<head><meta charset="UTF-8"/><title>${escapeXml(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body${bodyAttrs}>
${body}
</body>
</html>`;

/** Gera todos os arquivos do EPUB, na ordem em que devem entrar no pacote. */
export function buildEpubFiles(input: { meta: EpubMeta; chapters: Chapter[]; template: EpubTemplate; images?: EpubImage[]; cover?: EpubImage | null }): EpubFile[] {
  const { meta, chapters, template } = input;
  const images = input.images ?? [];
  const cover = input.cover ?? null;
  const lang = meta.language || "pt-BR";
  const chapterFile = (i: number) => `chapter-${String(i + 1).padStart(3, "0")}.xhtml`;
  const tocItems = chapters.map((c, i) => `<li><a href="${chapterFile(i)}">${escapeXml(c.title)}</a>${c.sections.length ? `<ol>${c.sections.map((s) => `<li><a href="${chapterFile(i)}#${s.anchor}">${escapeXml(s.title)}</a></li>`).join("")}</ol>` : ""}</li>`).join("\n");
  const nav = page("Sumário", `<nav epub:type="toc" id="toc"><h1>Sumário</h1><ol>\n${tocItems}\n</ol></nav>`, lang);
  let order = 0;
  const navPoints = chapters.map((c, i) => {
    order += 1;
    const subs = c.sections.map((s) => { order += 1; return `<navPoint id="n${order}" playOrder="${order}"><navLabel><text>${escapeXml(s.title)}</text></navLabel><content src="${chapterFile(i)}#${s.anchor}"/></navPoint>`; }).join("");
    return `<navPoint id="ch${i + 1}" playOrder="${order - c.sections.length}"><navLabel><text>${escapeXml(c.title)}</text></navLabel><content src="${chapterFile(i)}"/>${subs}</navPoint>`;
  }).join("\n");
  const ncx = `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${escapeXml(meta.identifier)}"/></head>
<docTitle><text>${escapeXml(meta.title)}</text></docTitle><navMap>
${navPoints}
</navMap></ncx>`;
  const coverName = cover ? `cover.${cover.type === "image/png" ? "png" : "jpg"}` : "";
  const manifest = [
    `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
    `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
    `<item id="css" href="style.css" media-type="text/css"/>`,
    `<item id="titlepage" href="title.xhtml" media-type="application/xhtml+xml"/>`,
    ...(cover ? [`<item id="cover-image" href="images/${coverName}" media-type="${cover.type}" properties="cover-image"/>`, `<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>`] : []),
    ...chapters.map((_, i) => `<item id="c${i + 1}" href="${chapterFile(i)}" media-type="application/xhtml+xml"/>`),
    ...images.map((img, i) => `<item id="img${i + 1}" href="images/${img.name}" media-type="${img.type}"/>`),
  ].join("\n    ");
  const spine = [...(cover ? [`<itemref idref="cover"/>`] : []), `<itemref idref="titlepage"/>`, `<itemref idref="nav"/>`, ...chapters.map((_, i) => `<itemref idref="c${i + 1}"/>`)].join("");
  const opf = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="${lang}">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">${escapeXml(meta.identifier)}</dc:identifier>
    <dc:title>${escapeXml(meta.title)}</dc:title>
    <dc:language>${escapeXml(lang)}</dc:language>
    ${meta.author ? `<dc:creator>${escapeXml(meta.author)}</dc:creator>` : ""}
    ${meta.publisher ? `<dc:publisher>${escapeXml(meta.publisher)}</dc:publisher>` : ""}
    ${meta.description ? `<dc:description>${escapeXml(meta.description)}</dc:description>` : ""}
    <meta property="dcterms:modified">${escapeXml(meta.modified)}</meta>
    ${cover ? `<meta name="cover" content="cover-image"/>` : ""}
  </metadata>
  <manifest>
    ${manifest}
  </manifest>
  <spine toc="ncx">${spine}</spine>
</package>`;
  const files: EpubFile[] = [
    { path: "mimetype", content: "application/epub+zip" },
    { path: "META-INF/container.xml", content: `<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>` },
    { path: "OEBPS/content.opf", content: opf },
    { path: "OEBPS/toc.ncx", content: ncx },
    { path: "OEBPS/nav.xhtml", content: nav },
    { path: "OEBPS/style.css", content: `${epubTemplates[template].css}\n${sharedCss}` },
    { path: "OEBPS/title.xhtml", content: page(meta.title, `<section class="title-page"><h1>${escapeXml(meta.title)}</h1>${meta.author ? `<p>${escapeXml(meta.author)}</p>` : ""}${meta.publisher ? `<p>${escapeXml(meta.publisher)}</p>` : ""}</section>`, lang) },
  ];
  if (cover) {
    files.push({ path: `OEBPS/images/${coverName}`, content: cover.data });
    files.push({ path: "OEBPS/cover.xhtml", content: page("Capa", `<section class="cover" epub:type="cover"><img src="images/${coverName}" alt="Capa de ${escapeXml(meta.title)}"/></section>`, lang) });
  }
  chapters.forEach((c, i) => {
    const body = /^<h1\b/i.test(c.html) ? c.html.replace(/^<h1\b[^>]*>[\s\S]*?<\/h1>/i, `<h1>${escapeXml(c.title)}</h1>`) : c.html;
    files.push({ path: `OEBPS/${chapterFile(i)}`, content: page(c.title, `<section epub:type="chapter">\n${toXhtml(body)}\n</section>`, lang) });
  });
  images.forEach((img) => files.push({ path: `OEBPS/images/${img.name}`, content: img.data }));
  return files;
}

/** Limita o conteúdo do Word à diagramação e às imagens internas do livro. */
export function sanitizeEpubHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, "h1", "h2", "img"],
    allowedAttributes: { a: ["href", "id"], img: ["src", "alt"], "*": ["id"] },
    allowedSchemes: ["https", "mailto"],
    allowProtocolRelative: false,
    exclusiveFilter: (frame) => frame.tag === "img" && !/^images\/img-\d+\.(png|jpg|gif|webp|svg)$/.test(frame.attribs["src"] ?? ""),
  });
}
