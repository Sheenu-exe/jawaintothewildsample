type SectionTitleProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  centered?: boolean;
};

export function SectionTitle({ eyebrow, title, intro, centered = false }: SectionTitleProps) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-300">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl leading-tight text-sand-50 sm:text-5xl">{title}</h2>
      {intro ? <p className="mt-5 text-base leading-8 text-sand-100/70">{intro}</p> : null}
    </div>
  );
}
