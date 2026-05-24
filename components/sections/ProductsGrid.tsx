'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, Droplets, FlaskRound, Activity, TestTube, Microscope, Package, Beaker } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';

interface Product {
  id: string;
  partner: 'mantech' | 'qatana';
  title: string;
  category: string;
  description: string;
}

interface Labels {
  filterAll: string;
  filterMantech: string;
  filterQatana: string;
  mantechTitle: string;
  mantechSubtitle: string;
  qatanaTitle: string;
  qatanaSubtitle: string;
  viewDetails: string;
}

const iconForId: Record<string, typeof Droplets> = {
  'mantech-water': Droplets,
  'mantech-titration': FlaskRound,
  'mantech-multi': Activity,
  'mantech-bod': TestTube,
  'qatana-lab': Beaker,
  'qatana-research': Microscope,
  'qatana-consumables': Package,
};

type FilterKey = 'all' | 'mantech' | 'qatana';

export function ProductsGrid({
  mantech,
  qatana,
  labels,
}: {
  mantech: Product[];
  qatana: Product[];
  labels: Labels;
}) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const locale = useLocale();

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: labels.filterAll },
    { key: 'mantech', label: labels.filterMantech },
    { key: 'qatana', label: labels.filterQatana },
  ];

  const showMantech = filter === 'all' || filter === 'mantech';
  const showQatana = filter === 'all' || filter === 'qatana';

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                'inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold transition-all',
                filter === f.key
                  ? 'bg-brand-primary text-white shadow-soft-md'
                  : 'border border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="space-y-16"
          >
            {showMantech && (
              <PartnerBlock
                partnerKey="mantech"
                title={labels.mantechTitle}
                subtitle={labels.mantechSubtitle}
                items={mantech}
                viewDetailsLabel={labels.viewDetails}
                locale={locale}
              />
            )}

            {showQatana && (
              <PartnerBlock
                partnerKey="qatana"
                title={labels.qatanaTitle}
                subtitle={labels.qatanaSubtitle}
                items={qatana}
                viewDetailsLabel={labels.viewDetails}
                locale={locale}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}

function PartnerBlock({
  partnerKey,
  title,
  subtitle,
  items,
  viewDetailsLabel,
  locale,
}: {
  partnerKey: 'mantech' | 'qatana';
  title: string;
  subtitle: string;
  items: Product[];
  viewDetailsLabel: string;
  locale: string;
}) {
  const accent =
    partnerKey === 'mantech'
      ? 'from-brand-primary to-brand-secondary'
      : 'from-slate-700 to-slate-900';

  return (
    <div>
      <div className="mb-8 flex items-start gap-4">
        <span
          className={cn(
            'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br text-base font-bold text-white shadow-soft-md',
            accent,
          )}
        >
          {title.charAt(0)}
        </span>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          const Icon = iconForId[item.id] ?? Beaker;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:shadow-soft-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {item.category}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>

              <Link
                href={`/${locale}/contact`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-secondary"
              >
                <span>{viewDetailsLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
