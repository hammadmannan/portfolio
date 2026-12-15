import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

interface HeroProps {
  onOpenAi: () => void;
}

export function Hero({ onOpenAi }: HeroProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium sm:text-sm"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
                aria-hidden="true"
              />
              <span>{IDENTITY.availability}</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: 'var(--text-primary)', lineHeight: 1.08 }}
            >
              {IDENTITY.fullName}
              <span
                className="mt-2 block text-2xl font-semibold sm:text-3xl lg:text-4xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {IDENTITY.role}
              </span>
            </h1>

            <p
              className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {IDENTITY.bio}
            </p>

            <div
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Based in {IDENTITY.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-150 active:scale-95"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <span>View Featured Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenAi}
                className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Sparkles className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span>Ask AI About Hammad</span>
              </button>
            </div>

            {/* High-visibility social bar in Hero */}
            <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <p
                className="mb-3 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Connect &amp; Verify Profiles
              </p>
              <SocialLinks variant="pill" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-4"
          >
            <div className="surface-card rounded-3xl p-6">
              <div className="flex items-center gap-4">
                <img
                  src="/images/profile.jpg"
                  alt="Portrait of Hammad Mannan, Front-End Web Developer in Karachi"
                  width={72}
                  height={72}
                  className="h-18 w-18 rounded-2xl object-cover"
                  style={{ border: '1px solid var(--border-subtle)' }}
                />
                <div className="min-w-0">
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {IDENTITY.fullName}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    SaaS UI &amp; Front-End
                  </p>
                  <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--accent)' }}>
                    Dotgix Technologies
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-3 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                {IDENTITY.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {stat.label}
                    </dt>
                    <dd
                      className="mt-1 text-xl font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
