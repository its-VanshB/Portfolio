import { navigationLinks, personalInfo, socialLinks } from '../data/portfolioData';
import { SocialIcon } from './BrandIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-sm font-bold text-[var(--text-primary)]"
            >
              <span
                aria-hidden="true"
                className="font-mono-tech inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[11px] font-semibold text-[var(--accent)]"
              >
                {personalInfo.initials}
              </span>
              <span>{personalInfo.name}</span>
            </a>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {personalInfo.identityLine}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {navigationLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${personalInfo.name} on ${social.label}`}
                title={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
              >
                <SocialIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono-tech">Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
