import type { CSSProperties } from 'react';
import { Facebook, Github, Instagram, Link2, Linkedin, Mail, Youtube } from 'lucide-react';
import { SOCIAL_LINKS, type SocialProfile } from '../data/portfolio';

interface SocialLinksProps {
  variant?: 'pill' | 'card' | 'minimal';
  className?: string;
}

function XIcon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function renderIcon(id: SocialProfile['id'], className: string, style?: CSSProperties) {
  switch (id) {
    case 'instagram':
      return <Instagram className={className} style={style} aria-hidden="true" />;
    case 'github':
      return <Github className={className} style={style} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} style={style} aria-hidden="true" />;
    case 'x':
      return <XIcon className={className} style={style} />;
    case 'youtube':
      return <Youtube className={className} style={style} aria-hidden="true" />;
    case 'facebook':
      return <Facebook className={className} style={style} aria-hidden="true" />;
    case 'linktree':
      return <Link2 className={className} style={style} aria-hidden="true" />;
    case 'email':
      return <Mail className={className} style={style} aria-hidden="true" />;
  }
}

export function SocialLinks({ variant = 'pill', className = '' }: SocialLinksProps) {
  if (variant === 'card') {
    return (
      <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${className}`}>
        {SOCIAL_LINKS.map((item) => (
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
                {renderIcon(item.id, 'h-4 w-4')}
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
        ))}
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <nav aria-label="Social profiles" className={`flex flex-wrap items-center gap-1.5 ${className}`}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'me noopener noreferrer' : undefined}
            aria-label={item.ariaLabel}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            {renderIcon(item.id, 'h-4 w-4')}
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    );
  }

  return (
    <nav aria-label="Social profiles" className={`flex flex-wrap items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((item) => (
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
          {renderIcon(item.id, 'h-4 w-4 shrink-0', { color: 'var(--accent)' })}
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
