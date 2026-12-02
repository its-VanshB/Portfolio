import { Cpu, Layers, Server, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  Server,
  Layers,
  Cpu,
  Terminal,
};

export function About() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="About Me"
            title="Engineering with clarity, curiosity, and practical intent."
            description="A look at my Computer Science journey, how I approach full-stack engineering, and what keeps me learning."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
            <div className="space-y-5 text-[0.98rem] leading-7 text-[var(--text-secondary)]">
              {personalInfo.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {personalInfo.engineeringFocus.map((item) => {
                const Icon = iconMap[item.icon] || Terminal;
                return (
                  <article
                    key={item.title}
                    className="surface-card rounded-xl p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
