'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { FlaskConical, Wrench, Wind, Lightbulb } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { SectionTitle } from '@/components/shared/SectionTitle';

const items = [
  { key: 'supply', icon: FlaskConical },
  { key: 'support', icon: Wrench },
  { key: 'gas', icon: Wind },
  { key: 'consult', icon: Lightbulb },
] as const;

export function Services() {
  const t = useTranslations('home.services');

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionTitle
          eyebrow={t('eyebrow')}
          title={t('title')}
          subtitle={t('subtitle')}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card className="group h-full">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary transition-all group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{t(`items.${item.key}.title`)}</CardTitle>
                  <CardDescription>
                    {t(`items.${item.key}.description`)}
                  </CardDescription>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
