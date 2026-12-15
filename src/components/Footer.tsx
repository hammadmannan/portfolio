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
        </div>

        <SocialLinks variant="minimal" />
      </div>
    </footer>
  );
}
