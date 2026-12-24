import { PageHero } from "./PageTemplate";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { heading: string; body: string[] }[] }) {
  return (
    <>
      <PageHero kicker="Legal" title={title} intro={`Last updated ${updated}.`} />
      <section className="d2-sec page-body">
        <div className="d2-wrap legal">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((b, i) => (
                <p key={i}>{b}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
