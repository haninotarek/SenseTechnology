'use client';

import { motion } from 'framer-motion';

interface Step {
  title: string;
  description: string;
}

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="relative"
        >
          <div className="relative h-full rounded-lg border border-border bg-background p-6 transition-all hover:shadow-soft-md">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand-primary text-base font-bold text-white shadow-soft-sm">
              {i + 1}
            </div>
            <h3 className="text-base font-semibold text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </div>
          {i < steps.length - 1 && (
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 hidden -translate-y-1/2 lg:block end-[-12px]"
            >
              <span className="block h-px w-6 bg-border" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
