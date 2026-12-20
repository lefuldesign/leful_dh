// Axonometria editorial decorativa. Não representa a marca nem uma obra do portfólio.
const ribs = Array.from({ length: 17 }, (_, i) => i * 12);
function Deck({ y, top, left, right }: { y: number; top: string; left: string; right: string }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path fill={left} d="M88 120 280 216V232L88 136Z" />
      <path fill={right} d="M280 216 472 120V136L280 232Z" />
      <path fill={top} d="M88 120 280 24 472 120 280 216Z" />
      {ribs.map((x) => (
        <path
          key={x}
          stroke="#fff"
          strokeWidth=".7"
          opacity=".45"
          d={`M${88 + x} ${120 - x / 2}l192 96 M${88 + x} ${120 + x / 2}l192 -96`}
        />
      ))}
    </g>
  );
}
export function Structure() {
  return (
    <svg className="p-structure" aria-hidden="true" viewBox="0 0 560 540" fill="none">
      <defs>
        <pattern id="p-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".85" fill="#98afbb" />
        </pattern>
        <linearGradient id="p-glass" x2="1" y2=".4">
          <stop stopColor="#87e2ff" />
          <stop offset="1" stopColor="#009fe3" />
        </linearGradient>
        <linearGradient id="p-floor">
          <stop stopColor="#f8b696" />
          <stop offset="1" stopColor="#ff6c2c" />
        </linearGradient>
      </defs>
      <path fill="url(#p-dots)" opacity=".65" d="M0 0H560V540H0Z" />
      <g stroke="#8396a0" strokeWidth=".8">
        <path
          d="M10 280 512 531M48 530 550 279M40 96 510 331M50 332 520 97M280 0V534M88 46V416M472 46V416"
          strokeDasharray="4 5"
        />
        <path d="M17 384 278 515 544 382M16 336 280 468 542 337M22 316 280 187 538 316" />
      </g>
      <path d="M72 389 276 285 491 390 286 495Z" fill="#172839" opacity=".11" />
      <Deck y={245} top="#455463" left="#263441" right="#131d29" />
      <g transform="translate(280 364) skewY(-26.565)">
        {ribs.map((x) => (
          <path key={x} d={`M${x} -72v78h-4v-78Z`} fill="#18242e" stroke="#536775" />
        ))}
      </g>
      <g transform="translate(88 267) skewY(26.565)">
        <path fill="#0b76a9" d="M0 -66H192V0H0Z" />
        {ribs.map((x) => (
          <path key={x} d={`M${x} 0v-64`} stroke="#2ac1f3" strokeWidth="2" />
        ))}
        <path fill="#142736" d="M36 -54H90V0H36Z" />
      </g>
      <Deck y={161} top="url(#p-floor)" left="#eb5f2c" right="#b7431a" />
      <path fill="#fff" stroke="#536777" d="M150 281 281 215 408 278 278 346Z" />
      <path fill="#e2edf0" d="M150 281V210L280 145V216Z" />
      <path fill="#263744" d="M280 145 408 209V279L280 216Z" />
      <path fill="#ff702c" d="M280 304V222L344 190V272Z" />
      <path fill="#bd4317" d="M280 304V222L244 204V286Z" />
      <path fill="#ffaf73" d="M244 204 308 172 344 190 280 222Z" />
      <g stroke="#18232e" strokeWidth="3">
        <path d="M101 276V161M459 276V161M280 369V253M182 326V204M378 326V204" />
      </g>
      <g transform="translate(472 282) skewY(-26.565)">
        {ribs.slice(0, 8).map((x) => (
          <path key={x} d={`M${-x} 0v-98`} stroke="#293a46" strokeWidth="4" />
        ))}
      </g>
      <g transform="translate(88 281) skewY(26.565)">
        {ribs.slice(0, 8).map((x) => (
          <path key={x} d={`M${x} 0v-98`} stroke="#293a46" strokeWidth="3" />
        ))}
      </g>
      <Deck y={50} top="url(#p-glass)" left="#009fde" right="#006894" />
      <path fill="#009fe3" opacity=".45" d="M88 170V112L280 16 472 112V170L280 266Z" />
      <path fill="#9ce4ff" opacity=".85" stroke="#007cb6" d="M88 112 280 16 472 112 280 208Z" />
      <path fill="#008fd0" opacity=".6" d="M280 208V266L472 170V112Z" />
      {ribs.map((x) => (
        <path
          key={x}
          stroke="#0079ad"
          strokeWidth=".9"
          d={`M${88 + x} ${112 + x / 2}v58M${88 + x} ${112 + x / 2}l192 -96M${88 + x} ${112 - x / 2}l192 96v58`}
        />
      ))}
      <path stroke="white" strokeWidth="2" d="M88 112 280 208 472 112M280 208V266" />
      <g stroke="#334856">
        <path d="M381 120H512V93M143 262H38V240M382 394H512V419" />
      </g>
      {[
        [381, 120],
        [143, 262],
        [382, 394],
      ].map(([cx, cy]) => (
        <circle key={cy} cx={cx} cy={cy} r="4" fill="#1e2229" stroke="white" />
      ))}
      <g fontFamily="monospace" fontSize="14" fill="#1e2229">
        <text x="504" y="84">
          01
        </text>
        <text x="30" y="231">
          02
        </text>
        <text x="504" y="437">
          03
        </text>
      </g>
    </svg>
  );
}
