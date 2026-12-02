import {
  BookOpen,
  Code2,
  Compass,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import {
  professionalSkills,
  technicalSkillCategories,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const categoryIconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  BookOpen,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Skills & Foundations"
            title="Technical Stack & Engineering Abilities"
            description="Organized cleanly across core technologies, computer science fundamentals, and the engineering habits I bring to problem solving and collaboration."
          />

          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Technical Technologies & Computer Science
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {technicalSkillCategories.map((category) => {
                const Icon = categoryIconMap[category.icon] || Code2;
                return (
                  <article
                    key={category.id}
                    className="surface-card surface-card-interactive flex flex-col rounded-xl p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h4 className="text-[0.98rem] font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h4>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:bg-[var(--bg-chip-hover)] hover:text-[var(--text-primary)]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-10">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]"
                  >
                    <Compass className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                      Professional Abilities
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                      Problem-Solving & Collaboration Mindset
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">
                      Core non-framework capabilities that guide how I debug systems, reason through trade-offs, learn new tools, and collaborate on software teams.
                    </p>
                  </div>
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2.5">
                {professionalSkills.map((ability) => (
                  <li
                    key={ability}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {ability}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
