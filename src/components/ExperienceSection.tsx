import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t py-20 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Career Path
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Experience &amp; Engineering Background
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Frontend and SaaS UI engineering across Dotgix Technologies and Career Map initiatives.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="surface-card rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                    <span className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                      {item.company}
                    </span>
                  </div>
                  <h3
                    className="mt-1.5 text-xl font-bold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.role}
                  </h3>
                </div>

                <div className="text-sm sm:text-right">
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {item.period}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {item.location}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                {item.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
