import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

function InlineCodeText({ text }) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={index}
          className="font-mono-tech rounded bg-[var(--bg-surface-elevated)] px-1.5 py-0.5 text-[0.82em] text-[var(--accent)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Projects"
            title="Real-World Applications & Backend Systems"
            description="Each project below reflects its actual architecture, stack, and engineering decisions inspected directly from the repository."
          />

          <div className="mt-12 space-y-8">
            {projects.map((project, index) => {
              const hasLiveUrl =
                typeof project.liveUrl === 'string' &&
                project.liveUrl.trim().length > 0;
              const numberLabel = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={project.id}
                  className="surface-card surface-card-interactive overflow-hidden rounded-2xl p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-tech rounded-md border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--accent)]">
                          {numberLabel}
                        </span>
                        <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {project.name}
                      </h3>

                      <p className="mt-2.5 text-[0.96rem] leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
                      <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>{project.repoName}</span>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-3.5">
                    <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <Layers
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[var(--text-primary)]">
                          Architecture:{' '}
                        </strong>
                        <InlineCodeText text={project.architecture} />
                      </span>
                    </p>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    <div>
                      <h4 className="font-mono-tech flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[var(--accent-secondary)]"
                          aria-hidden="true"
                        />
                        <span>Key Features</span>
                      </h4>
                      <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]"
                            />
                            <span>
                              <InlineCodeText text={feature} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-mono-tech flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                        <Cpu
                          className="h-3.5 w-3.5 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>Engineering Decisions</span>
                      </h4>
                      <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.engineeringDecisions.map((decision, decisionIndex) => (
                          <li key={decisionIndex} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            />
                            <span>
                              <InlineCodeText text={decision} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                      <ul
                        aria-label={`${project.name} technologies`}
                        className="flex flex-wrap gap-2"
                      >
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-chip)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub Repository for ${project.name}`}
                          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>GitHub Repository</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        {hasLiveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live Project for ${project.name}`}
                            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
                          >
                            <ExternalLink className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                            <span>Live Project</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            aria-label={`Live Project for ${project.name} not deployed yet`}
                            title="Live deployment URL will be added soon"
                            className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] opacity-80"
                          >
                            <Clock className="h-4 w-4" aria-hidden="true" />
                            <span>Live Project · Coming Soon</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
