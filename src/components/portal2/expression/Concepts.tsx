import type { ReactNode } from "react";
import "./concepts.css";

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
      <g opacity=".58" stroke="white" fill="none">
        <path d="M507 33 63 282 507 524Z" strokeWidth="2" />
        <circle cx="500" cy="385" r="116" />
        <path opacity=".38" d="M18 437H640M210 37V475M534 25V437M0 231H602" />
      </g>
      <g className="vx-relief">
        <path d="M42 436 242 85 446 436Z" fill="#92999a" transform="translate(0 10)" />
        <path d="M42 436 242 85 446 436Z" fill="url(#ess-paper)" />
        <path d="M242 85 446 436H345Z" fill="#b7b9b5" />
        <path d="M286 213H594L440 475Z" fill="#0e6278" transform="translate(0 9)" />
        <path d="M286 213H594L440 475Z" fill="url(#ess-blue)" />
        <circle cx="435" cy="156" r="39" fill="#232930" />
      </g>
    </svg>
  );
}
export function EssenceHero({ children }: { children: ReactNode }) {
  return (
    <header className="vx vx-stage">
      <div className="p-wrap vx-layout">
        <div className="vx-copy">{children}</div>
        <div className="vx-art">
          <Essence />
        </div>
      </div>
    </header>
  );
}
