import { useEffect, useState, type ReactNode } from "react";
import { Traces } from "./Graphics";
import "./concepts.css";

const titles = { a: "Essência LeFul", b: "LeFul em construção", c: "LeFul conectada" };
type Concept = keyof typeof titles;
function Essence() {
  return (
    <svg viewBox="0 0 640 540" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ess-paper" x2=".8" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#d1d3ce" />
        </linearGradient>
        <linearGradient id="ess-blue" x2="1" y2=".4">
          <stop stopColor="#10758b" />
          <stop offset="1" stopColor="#4adee2" />
        </linearGradient>
      </defs>
      <g stroke="white" fill="none">
        <path d="M507 33 63 282 507 524Z" strokeWidth="2" />
        <circle cx="500" cy="385" r="116" />
        <path opacity=".65" d="M18 437H640M210 37V475M534 25V437M0 231H602" />
      </g>
      <g className="vx-relief">
        <path d="M42 436 242 85 446 436Z" fill="#92999a" transform="translate(0 10)" />
        <path d="M42 436 242 85 446 436Z" fill="url(#ess-paper)" />
        <path d="M242 85 446 436H345Z" fill="#b7b9b5" />
        <path d="M313 233H557L435 441Z" fill="#0e6278" transform="translate(0 9)" />
        <path d="M313 233H557L435 441Z" fill="url(#ess-blue)" />
        <circle cx="435" cy="156" r="39" fill="#232930" />
      </g>
    </svg>
  );
}
function Construction() {
  return (
    <svg viewBox="0 0 640 540" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="b-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle r="1.3" cx="4" cy="4" fill="#748381" opacity=".48" />
        </pattern>
        <linearGradient id="b-top">
          <stop stopColor="#aceeed" />
          <stop offset="1" stopColor="#1da8b6" />
        </linearGradient>
      </defs>
      <path d="M0 0H640V540H0Z" fill="url(#b-dots)" />
      <g stroke="#738280" fill="none">
        <path d="M8 436 580 149M120 481 631 225M109 82 636 345M0 333 406 536M22 270 533 525" />
        <path strokeDasharray="4 5" d="M109 20V420M513 8V440M311 90V515" />
      </g>
      <g className="vx-relief">
        <path d="M73 370 314 249 555 370 314 491Z" fill="#273037" />
        <path d="M73 370 314 491 555 370V386L314 507 73 386Z" fill="#13191e" />
        <path d="M109 195V353L311 454V296Z" fill="#b7c3c3" />
        <path d="M311 296V454L513 353V195Z" fill="#fafaf6" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={`M${325 + i * 15} ${301 - i * 7.5}v134`}
            stroke="#818989"
            strokeWidth="3"
          />
        ))}
        <path d="M109 195 311 94 513 195 311 296Z" fill="white" />
        <path d="M109 195 311 94 311 296Z" fill="#ff7441" />
        <path d="M109 102 513 102 311 203Z" fill="#108192" transform="translate(0 11)" />
        <path d="M109 102 513 102 311 203Z" fill="url(#b-top)" />
        <path d="M109 102 311 1 513 102Z" fill="none" stroke="#21353a" strokeWidth="2" />
        <circle cx="449" cy="47" r="24" fill="#ed6735" />
      </g>
    </svg>
  );
}
function Connected() {
  return (
    <svg viewBox="0 0 640 540" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="c-glass" x2="1" y2="1">
          <stop stopColor="#77ffff" />
          <stop offset="1" stopColor="#167d91" stopOpacity=".16" />
        </linearGradient>
      </defs>
      <g color="#60d9e7">
        <g transform="translate(-37 253)">
          <Traces />
        </g>
        <g transform="translate(667 322) rotate(180)">
          <Traces />
        </g>
      </g>
      <g fill="none" stroke="#75e8eb">
        <circle cx="310" cy="270" r="212" opacity=".25" />
        <circle cx="310" cy="270" r="173" strokeDasharray="2 7" />
        <path d="M310 0V540M0 270H640" opacity=".35" />
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            d="M143 376 310 79 477 376Z"
            transform={`rotate(${i * 4} 310 270)`}
            opacity={1 - i * 0.08}
          />
        ))}
      </g>
      <path d="M146 207H474L310 482Z" fill="url(#c-glass)" stroke="#84ffff" strokeWidth="2" />
      <circle cx="310" cy="271" r="54" fill="#ff7742" />
      <circle cx="310" cy="271" r="68" fill="none" stroke="#ff7742" />
    </svg>
  );
}
export function ConceptHero({ variant, children }: { variant: Concept; children: ReactNode }) {
  return (
    <div className={`vx vx-${variant}`}>
      <header className="vx-stage">
        <div className="p-wrap vx-layout">
          <div className="vx-copy">{children}</div>
          <div className="vx-art">
            {variant === "a" ? <Essence /> : variant === "b" ? <Construction /> : <Connected />}
          </div>
        </div>
      </header>
      <nav className="vx-switch p-wrap" aria-label="Comparar propostas da Home">
        <strong>Estudo local</strong>
        {Object.entries(titles).map(([id, title]) => (
          <a
            key={id}
            href={`/?composicao=${id}`}
            aria-current={variant === id ? "page" : undefined}
          >
            {id.toUpperCase()} · {title}
          </a>
        ))}
        <a href="/">Base 2.0</a>
      </nav>
    </div>
  );
}
export function LocalStudy({ children, original }: { children: ReactNode; original: ReactNode }) {
  const [variant, setVariant] = useState<Concept>();
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("composicao");
    if (
      ["127.0.0.1", "localhost", "[::1]"].includes(window.location.hostname) &&
      (id === "a" || id === "b" || id === "c")
    )
      setVariant(id);
  }, []);
  return variant ? <ConceptHero variant={variant}>{children}</ConceptHero> : original;
}
