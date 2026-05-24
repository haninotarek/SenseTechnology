'use client';

import { useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function ComingSoon({ pageKey }: { pageKey: string }) {
  const locale = useLocale();
  const isAr = locale === 'ar';

  return (
    <section className="py-32">
      <Container className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {pageKey}
        </div>
        <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          {isAr ? 'قريباً' : 'Coming Soon'}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          {isAr
            ? 'بنشتغل على هذه الصفحة. تواصل معنا الآن لأي استفسار.'
            : "We're working on this page. Reach out anytime in the meantime."}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={`/${locale}`}>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              <span>{isAr ? 'الرئيسية' : 'Back home'}</span>
            </Button>
          </Link>
          <Link href={`/${locale}/contact`}>
            <Button>{isAr ? 'تواصل معنا' : 'Contact us'}</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
