import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { education, personalInfo, socialLinks } from '../data/portfolioData';
import { SocialIcon } from './BrandIcons';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="hero-subtle-grid pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]"
              />
              <span>
                B.Tech CSE · {education.institution} · 3rd Year
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              {personalInfo.name}
            </h1>

            <p className="mt-3 text-lg font-medium text-[var(--accent)] sm:text-xl">
              {personalInfo.role}
            </p>

            <ul
              aria-label="Technical roles"
              className="mt-5 flex flex-wrap gap-2"
            >
              {personalInfo.roleBadges.map((badge) => (
                <li
                  key={badge}
                  className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                >
                  {badge}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]">
              {personalInfo.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)] hover:bg-[var(--bg-surface-elevated)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="mt-9 border-t border-[var(--border-subtle)] pt-6">
              <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Developer Profiles
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4 text-[var(--accent)]" />
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:ml-auto lg:mr-0">
            <figure className="surface-card overflow-hidden rounded-2xl p-2.5">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-[var(--bg-surface-elevated)]">
                {!imageError ? (
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.profileImageAlt}
                    width={480}
                    height={516}
                    fetchPriority="high"
                    decoding="sync"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-[56%_22%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="font-mono-tech flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-2xl font-bold text-[var(--accent)]">
                      {personalInfo.initials}
                    </span>
                    <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
                      {personalInfo.name}
                    </p>
                    <p className="font-mono-tech mt-1 text-xs text-[var(--text-muted)]">
                      Add photo at public/images/profile.jpg
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="flex items-center justify-between gap-3 px-2.5 pb-1.5 pt-3.5">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {personalInfo.name}
                  </p>
                  <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                    Full-Stack · MERN · DSA
                  </p>
                </div>
                <span className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]">
                  5th Sem CSE
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
