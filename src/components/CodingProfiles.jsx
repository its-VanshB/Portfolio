import { ArrowUpRight, CheckCircle2, Code2 } from 'lucide-react';
import { codingProfile } from '../data/portfolioData';
import { CodolioIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function CodingProfiles() {
  return (
    <section
      id="coding"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Coding Profiles"
            title="Algorithmic Practice & Competitive Programming"
            description="Verified problem-solving activity and contest participation tracked through Codolio across linked online judges."
          />

          <div className="mt-12 surface-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-7 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                >
                  <CodolioIcon className="h-6 w-6" />
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {codingProfile.platformName}
                    </h3>
                    <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-secondary)]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Verified Public Profile</span>
                    </span>
                  </div>
                  <p className="font-mono-tech mt-1 text-xs text-[var(--text-muted)]">
                    @{codingProfile.handle}
                  </p>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {codingProfile.description}
                  </p>
                </div>
              </div>

              <a
                href={codingProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
              >
                <CodolioIcon className="h-4 w-4" />
                <span>View Codolio Profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {codingProfile.summaryStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5"
                >
                  <p className="font-mono-tech text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h4 className="font-mono-tech flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Connected Platforms on Codolio</span>
                </h4>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {codingProfile.platforms.map((platform) => (
                  <div
                    key={platform.name}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--border-accent)]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {platform.name}
                      </p>
                      {platform.solved !== null && (
                        <span className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                          {platform.solved} solved
                        </span>
                      )}
                    </div>
                    <p className="font-mono-tech mt-1 truncate text-[11px] text-[var(--text-muted)]">
                      {platform.handle}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {platform.metric}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
