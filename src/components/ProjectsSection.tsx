import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, MailCheck } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t py-20 sm:py-24"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--accent)' }}
          >
            Selected Case Studies
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            SaaS &amp; Front-End Engineering Work
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Structured around real product problems, scalable UI architecture, and measurable
            outcomes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
              className="surface-card flex flex-col overflow-hidden rounded-3xl transition-transform duration-200 hover:-translate-y-1"
            >
              {project.image ? (
                <div
                  className="aspect-[16/10] w-full overflow-hidden border-b"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div
                  className="flex aspect-[16/10] w-full flex-col justify-between border-b p-6 sm:p-8"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      <MailCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GrapesJS + React Studio</span>
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      Automation &amp; Outreach Platform
                    </p>
                    <p className="mt-1 text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                      {project.title}
                    </p>
                    <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Visual drag-and-drop template builder, sequence scheduling, and analytics.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {project.badge}
                  </span>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-75"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <h3
                  className="mt-3 text-xl font-bold tracking-tight sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                  {project.subtitle}
                </p>

                {/* Extractable Problem -> Architecture/Stack -> Outcome structure */}
                <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Problem
                    </dt>
                    <dd className="mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {project.problem}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Architecture &amp; Stack
                    </dt>
                    <dd className="mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {project.architecture}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Outcome
                    </dt>
                    <dd className="mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {project.outcome}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full px-3 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
