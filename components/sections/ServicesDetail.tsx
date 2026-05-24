'use client';

import { motion } from 'framer-motion';
import { FlaskConical, Wrench, Wind, Lightbulb, Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';

const iconMap = {
  FlaskConical,
  Wrench,
  Wind,
  Lightbulb,
} as const;

type IconName = keyof typeof iconMap;

interface ServiceItem {
  key: string;
  icon: IconName;
  title: string;
  description: string;
  features: string[];
}

export function ServicesDetail({ items }: { items: ServiceItem[] }) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="space-y-12 lg:space-y-16">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon];
            const reversed = i % 2 === 1;
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55 }}
                className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-2 ${
                  reversed ? 'lg:[&>:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-md bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-soft-md">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-surface p-6 shadow-soft-sm sm:p-8">
                  <ul className="space-y-3">
                    {item.features.map((feature, fi) => (
                      <li
                        key={fi}
                        className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
