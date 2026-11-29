export function PageIntro({ eyebrow, title, lead, children }: { eyebrow?: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="container-page pt-14 pb-10 md:pt-20 md:pb-14">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="display mt-3 max-w-3xl text-4xl text-ink md:text-[3.4rem]">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{lead}</p>}
      {children}
    </section>
  );
}
