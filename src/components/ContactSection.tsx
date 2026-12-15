import { Mail, MapPin } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t py-20 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--accent)' }}
              >
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                Let&apos;s build something clear, fast, and scalable.
              </h2>
              <p
                className="mt-4 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Have a SaaS product, multi-tenant web portal, or front-end engineering role in mind?
                Reach out directly via email or connect on any profile below.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-150 active:scale-95"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{IDENTITY.email}</span>
                </a>
                <span
                  className="inline-flex items-center gap-1.5 text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{IDENTITY.location}</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SocialLinks variant="card" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
