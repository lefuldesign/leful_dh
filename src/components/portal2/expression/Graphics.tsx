/** Formas editoriais. Não representam a assinatura institucional. */
export function Traces({ count = 8 }: { count?: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      {Array.from({ length: count }, (_, i) => {
        const y = i * 12;
        return (
          <g key={i} transform={`translate(0 ${y})`} opacity={i % 3 === 1 ? 1 : 0.55}>
            <path d={`M-60 0H${100 + i * 5}l84 -84h${86 + i * 6}`} />
            <circle cx={270 + i * 11} cy="-84" r="3" />
          </g>
        );
      })}
    </g>
  );
}
export function Fold({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg
      className="vx-fold"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 160 28"
      width="160"
      height="28"
    >
      <g transform={reverse ? "translate(160 0) scale(-1 1)" : undefined}>
        <path d="M0 26h160" stroke="currentColor" opacity=".45" />
        <path d="M0 26 15 1 30 26Z" fill="currentColor" />
        <path d="M28 13h15l-7.5 13Z" fill="var(--vx-water)" />
        <circle cx="36" cy="6" r="3" fill="var(--energy)" />
      </g>
    </svg>
  );
}
export function Flight() {
  return (
    <svg className="vx-flight" viewBox="0 0 600 460" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="flight-grid" patternUnits="userSpaceOnUse" width="19" height="19">
          <circle cx="2" cy="2" r="1" fill="#b1e7e9" opacity=".38" />
        </pattern>
        <linearGradient id="flight-edge" x2=".8" y2=".9">
          <stop stopColor="#a4fbf9" />
          <stop offset="1" stopColor="#21a5bd" />
        </linearGradient>
      </defs>
      <circle cx="309" cy="225" r="207" fill="url(#flight-grid)" />
      <g fill="none" stroke="#a4eeef">
        <circle cx="309" cy="225" r="207" opacity=".35" />
        <circle cx="309" cy="225" r="159" opacity=".23" />
        <path d="M73 225H550M309 0V450" opacity=".3" />
      </g>
      <circle cx="168" cy="115" r="63" fill="#ff7743" />
      <path
        d="M8 346 C148 195 302 434 143 398 C10 368 198 219 278 236"
        fill="none"
        stroke="#a4eeef"
        strokeWidth="2.5"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      <g transform="rotate(-11 330 200)">
        <path
          d="M114 146 538 88 298 326 249 199Z"
          fill="#072933"
          opacity=".6"
          transform="translate(0 16)"
        />
        <path d="M114 146 538 88 249 199Z" fill="#fffaf0" />
        <path d="M249 199 538 88 315 222 298 326Z" fill="#19839b" />
        <path d="M298 326 315 222 369 245Z" fill="#85d6df" />
        <path d="M286 210 538 88 413 299Z" fill="url(#flight-edge)" />
        <path d="M286 210 538 88 114 146" fill="none" stroke="white" strokeWidth="2" />
      </g>
      <g fill="#b8fbf5">
        <path d="M405 327q2 26 26 27-24 2-26 27-2-25-26-27 24-1 26-27M255 46q1 14 15 15-14 1-15 15-1-14-15-15 14-1 15-15" />
        <circle cx="102" cy="225" r="6" />
        <circle cx="516" cy="225" r="6" />
      </g>
      <circle cx="472" cy="353" r="10" fill="#ff7743" />
    </svg>
  );
}
