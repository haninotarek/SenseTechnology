'use client';

import { useEffect } from 'react';

/**
 * Syncs <html lang> and <html dir> with the current locale on the client.
 * Necessary because the root layout (app/layout.tsx) can't read the
 * [locale] segment, so it ships a default lang/dir that we adjust here.
 */
export function LocaleSync({ locale }: { locale: string }) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
    if (locale === 'ar') {
      document.body.classList.add('font-arabic');
      document.body.classList.remove('font-sans');
    } else {
      document.body.classList.add('font-sans');
      document.body.classList.remove('font-arabic');
    }
  }, [locale]);

  return null;
}
