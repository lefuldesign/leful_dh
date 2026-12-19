import { UserRound, MapPin } from "lucide-react";
import { axes, type Indicators, type PublicState } from "@/lib/jornadaExperiencia";
import { symbols } from "./presentation";

function point(i: number, r: number): [number, number] {
  const angle = (i * 2 * Math.PI) / 5;
  return [Number((Math.sin(angle) * r).toFixed(4)), Number((-Math.cos(angle) * r).toFixed(4))];
}
function outline(radius: number, values?: Indicators) {
  return axes.map((k, i) => point(i, radius * (values ? values[k] / 100 : 1)).join(",")).join(" ");
}
function Emblem() {
  return (
    <svg
      viewBox="-270 -215 540 430"
      role="img"
      aria-label="Pentágono da Experiência · símbolo provisório. Cinco dimensões em torno da pessoa."
    >
      <defs>
        <radialGradient id="je-light">
          <stop stopColor="#009fe3" stopOpacity=".55" />
          <stop offset="1" stopColor="#009fe3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="je-glass" x2="1" y2="1">
          <stop stopColor="#57dfff" stopOpacity=".45" />
          <stop offset=".55" stopColor="#05426b" stopOpacity=".75" />
          <stop offset="1" stopColor="#009fe3" stopOpacity=".25" />
        </linearGradient>
      </defs>
      <circle r="215" fill="url(#je-light)" />
      <g fill="none" stroke="#60cfff">
        <circle r="201" strokeDasharray="1 6" strokeWidth="3" />
        <circle r="189" strokeOpacity=".4" />
        {[18, 12, 6, 0].map((y) => (
          <polygon
            key={y}
            transform={"translate(0 " + y + ")"}
            points={outline(158)}
            fill={y ? "#152939" : "url(#je-glass)"}
            strokeOpacity={y ? 0.5 : 1}
          />
        ))}
        {[119, 107, 75].map((r) => (
          <polygon key={r} points={outline(r)} strokeOpacity=".65" />
        ))}
        {axes.map((k, i) => {
          const Icon = symbols[k],
            [x, y] = point(i, 158);
          return (
            <g key={k}>
              <path d={`M0 0L${x} ${y}`} strokeDasharray="3 4" />
              <g transform={`translate(${x} ${y})`}>
                <circle r="32" fill="#162735" />
                <circle r="26" strokeWidth="2" fill="#214059" />
                <Icon x="-14" y="-14" size={28} color="#f4f6f8" />
              </g>
            </g>
          );
        })}
      </g>
      <polygon points={outline(58)} fill="#f57c00" stroke="#ffcf8b" strokeWidth="2" />
      <UserRound x="-23" y="-24" size={46} color="#1e2229" />
    </svg>
  );
}
export function Radar({
  values,
  initial,
  person,
}: {
  values: Indicators;
  initial?: Indicators | undefined;
  person?: string;
}) {
  return (
    <svg className="je-radar" viewBox="-162 -148 324 290" aria-hidden="true">
      {[100, 80, 60, 40, 20].map((r) => (
        <polygon key={r} points={outline(r)} stroke="currentColor" opacity=".66" fill="none" />
      ))}
      {axes.map((k, i) => {
        const [x, y] = point(i, 100),
          [a, b] = point(i, 126);
        return (
          <g key={k} data-axis={k}>
            <line x2={x} y2={y} stroke="currentColor" strokeDasharray="2 3" />
            <text x={a} y={b} fill="currentColor" textAnchor="middle" fontWeight="bold">
              {k}
            </text>
            <text x={a} y={b + 18} fill="currentColor" textAnchor="middle">
              {values[k]}
            </text>
          </g>
        );
      })}
      <polygon
        className="je-shape"
        points={outline(100, values)}
        stroke="var(--sky)"
        strokeWidth="3"
        fill="#009fe3"
        fillOpacity=".32"
      />
      {initial && (
        <polygon
          points={outline(100, initial)}
          stroke="var(--focus)"
          strokeWidth="3"
          strokeDasharray="6 4"
          fill="none"
        />
      )}
      {axes.map((k, i) => {
        const [x, y] = point(i, values[k]);
        return <circle key={k} cx={x} cy={y} r="4" fill="currentColor" />;
      })}
      {person && (
        <text
          x="0"
          y="5"
          fontSize="14"
          textAnchor="middle"
          fontWeight="bold"
          stroke="#1e2229"
          strokeWidth="4"
          paintOrder="stroke"
          fill="white"
        >
          {person}
        </text>
      )}
    </svg>
  );
}
export function Board({ game: g }: { game?: PublicState }) {
  if (!g)
    return (
      <div className="je-art">
        <Emblem />
      </div>
    );
  return (
    <div className="je-orbit" aria-hidden="true">
      <Radar key={g.history.length} values={g.indicators} person={g.persona.name} />
      {g.territories.map((t, i) => {
        const theta = (i * Math.PI) / 3;
        return (
          <div
            key={t.id}
            className={"je-node" + (t.current ? " je-current" : "")}
            style={{ left: 50 + 42 * Math.sin(theta) + "%", top: 50 - 42 * Math.cos(theta) + "%" }}
          >
            <b>
              {t.current && <MapPin size={17} fill="#f57c00" color="#151a20" />}
              {i + 1}
              <span> {t.name}</span>
            </b>
            <div>
              {t.current ? "Atual" : t.visits ? "✓" : "○"}
              {t.critical ? " !" : ""}
              {t.revisit ? " ↺" : ""}
            </div>
          </div>
        );
      })}
    </div>
  );
}
