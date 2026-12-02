import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Education"
            title="Academic Background"
            description="Formal computer science education supporting practical full-stack software development."
          />

          <div className="mt-12 relative pl-7 sm:pl-9">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--border-strong)]"
            />
            <span
              aria-hidden="true"
              className="absolute left-0 top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-canvas)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>

            <article className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  >
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {education.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[var(--accent)]">
                      {education.institution}
                    </p>
                  </div>
                </div>

                <span className="font-mono-tech inline-flex w-fit items-center rounded-full border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-secondary)]">
                  {education.status}
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {education.summary}
              </p>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="font-mono-tech mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Core Computer Science Focus
                </p>
                <ul className="flex flex-wrap gap-2">
                  {education.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
