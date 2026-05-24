'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Beaker, Award, Users } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface AboutAnimatedProps {
  labels: {
    storyEyebrow: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    ownerEyebrow: string;
    ownerName: string;
    ownerRole: string;
    ownerBio: string;
    ownerTag1: string;
    ownerTag2: string;
    ownerTag3: string;
  };
}

export function AboutAnimated({ labels }: AboutAnimatedProps) {
  return (
    <>
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wider text-brand-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-secondary" />
                {labels.storyEyebrow}
              </div>
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                {labels.storyTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                {labels.storyP1}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {labels.storyP2}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-lg border border-border bg-gradient-to-br from-brand-primary via-brand-primary to-brand-secondary p-8 text-white shadow-soft-lg">
                <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
                <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

                <div className="relative space-y-6">
                  {[
                    { icon: Beaker, value: '+15', label: labels.ownerTag1 },
                    { icon: Award, value: '2', label: labels.ownerTag2 },
                    { icon: Users, value: '+200', label: labels.ownerTag3 },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-4 border-b border-white/15 pb-5 last:border-0 last:pb-0"
                      >
                        <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/15 backdrop-blur-sm">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{item.value}</div>
                          <div className="text-sm text-white/85">{item.label}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="bg-surface/50 py-20 sm:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-4xl rounded-lg border border-border bg-background p-8 shadow-soft-md sm:p-12"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-secondary" />
              {labels.ownerEyebrow}
            </div>

            <div className="mt-4 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
              <div className="relative shrink-0">
                <span
                  aria-hidden
                  className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary opacity-90 blur-[2px]"
                />
                <span className="relative block h-24 w-24 overflow-hidden rounded-full ring-4 ring-background shadow-soft-lg sm:h-32 sm:w-32">
                  <Image
                    src="/wael-400.jpg"
                    alt={labels.ownerName}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                    sizes="(min-width: 640px) 128px, 96px"
                  />
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  {labels.ownerName}
                </h3>
                <p className="mt-1 text-sm font-medium text-brand-primary">
                  {labels.ownerRole}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {labels.ownerBio}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[labels.ownerTag1, labels.ownerTag2, labels.ownerTag3].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
