import { editorialValues } from "@/lib/editorial";
import { EssenceHero } from "./expression/Concepts";
import { Link } from "@/lib/legacy-router";

import { Action, Contact, Row } from "./Elements";

export default function Home({ pageText }: { pageText: Record<string, string> }) {
  const t = editorialValues("home", pageText);
  const heading = t.copy1;
  const services = t.url58;
  const projects = t.url23;
  const message = (
    <>
      {" "}
      <p className="p-tag">{t.tag0}</p>
      <h1>
        {heading}
        {!/[.!?]$/.test(heading) && <span>.</span>}
      </h1>
      <p className="p-lead">{t.copy5}</p>
      <div className="p-actions">
        <Action to={services}>{t.copy59}</Action>
        <Action secondary to={projects}>
          {t.copy24}
        </Action>
      </div>
    </>
  );
  return (
    <main className="p2 p-home">
      <EssenceHero>{message}</EssenceHero>
      <section className="p-dark">
        <div className="p-wrap p-section">
          <p className="p-tag">{t.copy39}</p>
          <h2>{t.copy45}</h2>
          <div className="p-pillars">
            {[
              [t.pillar00, t.pillar01, t.pillar02],
              [t.pillar10, t.pillar11, t.pillar12],
              [t.pillar20, t.pillar21, t.pillar22],
            ].map(([name, q, text], i) => (
              <div key={i}>
                <span>
                  0{i + 1} / {q}
                </span>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p>{t.copy40}</p>
          <Link to={t.url12}>{t.copy13} ↗</Link>
        </div>
      </section>
      {t.show2 === "sim" && (
        <section className="p-wrap p-section p-pair">
          <div>
            <p className="p-tag">{t.tag1}</p>
            <h2>{t.copy47}</h2>
          </div>
          <div>
            {[t.need0, t.need1, t.need2, t.need3].map((label, i) => (
              <Row key={i} label={label} to={services} />
            ))}
            <Link className="p-note" to={t.url60}>
              {t.copy61}
            </Link>
          </div>
        </section>
      )}
      {t.show3 === "sim" && (
        <section className="p-tint">
          <div className="p-wrap p-section p-pair">
            <div>
              <p className="p-tag">{t.tag2}</p>
              <h2>{t.copy14}</h2>
            </div>
            <div>
              <p>{t.copy15}</p>
              <Action to={projects}>{t.tag4}</Action>
            </div>
          </div>
        </section>
      )}
      {t.show4 === "sim" && (
        <section className="p-wrap p-section p-pair">
          <div>
            <p className="p-tag">{t.tag3}</p>
            <h2>{t.copy25}</h2>
            <p>{t.copy26}</p>
            <Action secondary to={t.url37}>
              {t.copy38}
            </Action>
          </div>
          <div>
            <Row to={t.row00} label={t.row01} description={t.row02} />
            <Row to={t.row10} label={t.row11} description={t.row12} />
            <Row to={t.row20} label={t.row21} description={t.row22} />
          </div>
        </section>
      )}
      <Contact title={t.copy62} body={t.copy65} to={t.url66} label={t.copy67} />
    </main>
  );
}
