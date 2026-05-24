'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Languages } from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('common');

  const otherLocale = locale === 'ar' ? 'en' : 'ar';
  const label = locale === 'ar' ? 'EN' : 'ع';

  const switchTo = () => {
    const segments = pathname.split('/');
    if (segments[1] === 'ar' || segments[1] === 'en') {
      segments[1] = otherLocale;
    } else {
      segments.splice(1, 0, otherLocale);
    }
    router.push(segments.join('/') || `/${otherLocale}`);
  };

  return (
    <button
      type="button"
      onClick={switchTo}
      aria-label={t('switchLanguage')}
      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
    >
      <Languages className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
