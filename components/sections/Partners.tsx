'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ExternalLink, MapPin, Award } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { cn } from '@/lib/utils';

const partners = [
  {
    key: 'mantech',
    url: 'https://www.mantech-inc.com',
    featured: true,
  },
  {
    key: 'qatana',
    url: 'https://www.qatana-sci.com',
    featured: false,
  },
] as const;

export function Partners() {
  const t = useTranslations('home.partners');

  return (
    <section className="bg-surface/50 py-20 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={t('eyebrow')}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {partners.map((p, i) => (
            <motion.a
              key={p.key}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={cn(
                'group relative flex flex-col overflow-hidden rounded-lg border border-border bg-background p-8 transition-all hover:-translate-y-1 hover:shadow-soft-lg',
                p.featured && 'lg:scale-[1.02]',
              )}
            >
              {p.featured && (
                <div className="absolute top-4 end-4 inline-flex items-center gap-1 rounded-full bg-brand-accent/15 px-2.5 py-1 text-xs font-semibold text-brand-accent">
                  <Award className="h-3 w-3" />
                  <span>{t(`${p.key}.tagline`)}</span>
                </div>
              )}

              <div
                className={cn(
                  'mb-4 inline-flex h-14 w-14 items-center justify-center rounded-md bg-gradient-to-br text-white shadow-soft-md',
                  p.featured
                    ? 'from-brand-primary to-brand-secondary'
                    : 'from-slate-700 to-slate-900',
                )}
              >
                <span className="text-xl font-bold">
                  {t(`${p.key}.name`).charAt(0)}
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {t(`${p.key}.name`)}
              </h3>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t(`${p.key}.country`)}</span>
                {!p.featured && (
                  <>
                    <span className="text-border">•</span>
                    <span>{t(`${p.key}.tagline`)}</span>
                  </>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t(`${p.key}.description`)}
              </p>

              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary">
                <span>{t(`${p.key}.cta`)}</span>
                <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
