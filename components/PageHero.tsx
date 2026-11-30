export default function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-[var(--muted)]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[var(--ink)] md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">{intro}</p>
      </div>
    </section>
  );
}
