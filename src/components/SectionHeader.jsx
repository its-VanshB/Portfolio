export function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignmentClass}`}>
      {eyebrow && (
        <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      )}
    </div>
  );
}
