import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { SOCIAL_LINKS, type SocialProfile } from '../data/portfolio';

interface SocialLinksProps {
  variant?: 'pill' | 'card' | 'minimal';
  className?: string;
}

function getIcon(id: SocialProfile['id']) {
  switch (id) {
    case 'github':
      return Github;
    case 'linkedin':
      return Linkedin;
    case 'instagram':
      return Instagram;
    case 'email':
      return Mail;
  }
}

export function SocialLinks({ variant = 'pill', className = '' }: SocialLinksProps) {
  if (variant === 'card') {
    return (
      <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${className}`}>
        {SOCIAL_LINKS.map((item) => {
          const Icon = getIcon(item.id);
          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'me noopener noreferrer' : undefined}
              aria-label={item.ariaLabel}
              className="surface-card group flex items-center justify-between rounded-2xl px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span
                    className="block text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="block truncate text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.handle}
                  </span>
                </span>
              </span>
              <span
                className="text-xs font-medium transition-transform duration-200 group-hover:translate-x-0.5"
                style={{ color: 'var(--accent)' }}
                aria-hidden="true"
              >
                →
              </span>
            </a>
          );
        })}
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <nav aria-label="Social profiles" className={`flex flex-wrap items-center gap-2 ${className}`}>
        {SOCIAL_LINKS.map((item) => {
          const Icon = getIcon(item.id);
          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'me noopener noreferrer' : undefined}
              aria-label={item.ariaLabel}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Social profiles" className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_LINKS.map((item) => {
        const Icon = getIcon(item.id);
        return (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'me noopener noreferrer' : undefined}
            aria-label={item.ariaLabel}
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <Icon className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
