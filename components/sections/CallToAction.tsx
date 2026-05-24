'use client';

import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function CallToAction() {
  const t = useTranslations('home.cta');
  const locale = useLocale();

  return (
    <section className="pb-20 sm:pb-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-lg bg-gradient-to-br from-brand-primary via-brand-primary to-brand-secondary p-10 text-center text-white shadow-soft-lg sm:p-14"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
          <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -start-20 -bottom-20 h-64 w-64 rounded-full bg-brand-accent/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              {t('title')}
            </h2>
            <p className="mt-4 text-balance text-base text-white/85 sm:text-lg">
              {t('subtitle')}
            </p>
            <div className="mt-8 flex justify-center">
              <Link href={`/${locale}/contact`}>
                <Button
                  size="lg"
                  className="group bg-white text-brand-primary hover:bg-white/90"
                >
                  <span>{t('button')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-180" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
