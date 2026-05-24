'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { GraduationCap, ShieldCheck, Headphones, Settings2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/shared/SectionTitle';

const items = [
  { key: 'expertise', icon: GraduationCap },
  { key: 'quality', icon: ShieldCheck },
  { key: 'support', icon: Headphones },
  { key: 'tailored', icon: Settings2 },
] as const;

export function WhyUs() {
  const t = useTranslations('home.whyUs');

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionTitle eyebrow={t('eyebrow')} title={t('title')} />

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-start"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-brand-secondary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {t(`items.${item.key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(`items.${item.key}.description`)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
