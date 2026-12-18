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
      className="relative overflow-hidden py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Primary identity column — profile image & Instagram-first socials immediately visible */}
          <div className="order-2 lg:order-1 lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium sm:text-sm"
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
              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium sm:text-sm"
                style={{ color: 'var(--text-muted)' }}
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{IDENTITY.location}</span>
              </span>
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
              className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {IDENTITY.bio}
            </p>

            {/* High-visibility social links right above the fold (Instagram first) */}
            <div className="mt-6">
              <p
                className="mb-2.5 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                Social Profiles
              </p>
              <SocialLinks variant="pill" />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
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
          </div>

          {/* Prominent Profile Image Card — appears first on mobile & right column on desktop */}
          <motion.div
            initial={{ opacity: 0.95, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="order-1 lg:order-2 lg:col-span-4"
          >
            <div className="surface-card overflow-hidden rounded-3xl p-5">
              <div
                className="aspect-square w-full overflow-hidden rounded-2xl border"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <img
                  src="/images/profile.png"
                  alt="Hammad Mannan — Front-End Web Developer & SaaS UI Engineer in Karachi"
                  width={1254}
                  height={1254}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {IDENTITY.fullName}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    SaaS UI &amp; Front-End · Dotgix Technologies
                  </p>
                </div>
              </div>

              <dl
                className="mt-4 grid grid-cols-3 gap-3 border-t pt-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {IDENTITY.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      {stat.label}
                    </dt>
                    <dd
                      className="mt-0.5 text-lg font-bold tracking-tight"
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
