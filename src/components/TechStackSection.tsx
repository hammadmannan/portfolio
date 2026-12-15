import { Code2 } from 'lucide-react';
import { TECH_STACK } from '../data/portfolio';

export function TechStackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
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
            Core Capabilities
          </p>
          <h2
            id="stack-heading"
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Core Tech Stack
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Production technologies used daily to craft resilient, accessible SaaS platforms.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((item) => (
            <li
              key={item.name}
              className="surface-card flex items-center gap-3.5 rounded-2xl p-4"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {item.name}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {item.category}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
