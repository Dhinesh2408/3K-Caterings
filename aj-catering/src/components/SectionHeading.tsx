export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs tracking-[0.28em] uppercase text-[--gold]/90">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight">
        <span className="text-white">{title}</span>{" "}
        <span className="text-[--fire-red]">•</span>
      </h2>
      <p className="mt-3 text-zinc-300 leading-relaxed">{subtitle}</p>
    </div>
  );
}

