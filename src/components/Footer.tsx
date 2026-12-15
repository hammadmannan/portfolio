import { IDENTITY } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer
      className="border-t py-10"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {IDENTITY.fullName}
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} {IDENTITY.fullName} · {IDENTITY.location} ·{' '}
            <a
              href="/llms.txt"
              className="underline decoration-dotted underline-offset-4 hover:opacity-80"
              style={{ color: 'var(--text-secondary)' }}
            >
              llms.txt
            </a>
          </p>
        </div>

        <SocialLinks variant="minimal" />
      </div>
    </footer>
  );
}
