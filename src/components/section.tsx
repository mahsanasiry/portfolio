type SectionProps = { id: string; title: string; centered?: boolean; children: React.ReactNode };

export function Section({ id, title, centered = false, children }: SectionProps) {
  const layout = centered ? "text-center" : "lg:grid-cols-[16rem_minmax(0,1fr)]";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-page">
      <div className={`grid gap-8 border-t border-rule py-16 sm:py-24 ${layout}`}>
        <h2 id={`${id}-title`} className="text-4xl">{title}</h2>
        <div className="text-left">{children}</div>
      </div>
    </section>
  );
}
