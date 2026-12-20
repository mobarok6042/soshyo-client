type Section = { title: string; body: string[] };

export function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: Section[] }) {
  return (
    <article className="section max-w-3xl">
      <h1 className="section-title">{title}</h1>
      <p className="mt-2 text-sm">Last updated: {updated}</p>
      <p className="mt-5 text-lg">{intro}</p>
      {sections.map((section) => (
        <section key={section.title} className="mt-9">
          <h2 className="text-2xl font-semibold">{section.title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {section.body.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
