import { ArrowUpRight, Mail } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { SocialIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const hasEmail =
    typeof personalInfo.email === 'string' && personalInfo.email.trim().length > 0;

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Let’s Connect"
            description="Open to software engineering internships, full-stack development opportunities, and technical discussions. Reach out directly through any of my active profiles below."
          />

          <div
            className={`mt-12 grid gap-5 sm:grid-cols-2 ${
              hasEmail ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            }`}
          >
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card surface-card-interactive group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    >
                      <SocialIcon id={social.id} className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-[var(--text-primary)]">
                    {social.label}
                  </h3>
                  <p className="font-mono-tech mt-1 text-xs text-[var(--accent)]">
                    {social.handle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {social.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  <span>Open {social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}

            {hasEmail && (
              <a
                href={`mailto:${personalInfo.email.trim()}`}
                className="surface-card surface-card-interactive group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    >
                      <Mail className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-[var(--text-primary)]">
                    Email
                  </h3>
                  <p className="font-mono-tech mt-1 break-all text-xs text-[var(--accent)]">
                    {personalInfo.email.trim()}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Direct email for recruiter inquiries and software engineering opportunities.
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  <span>Send Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
