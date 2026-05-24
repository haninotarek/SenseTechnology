'use client';

import { useEffect } from 'react';
import { defaultLocale } from '@/i18n';

/**
 * Root redirect. With `output: 'export'` we can't use middleware,
 * so this page does a client-side redirect to the default locale.
 * The meta-refresh ensures the redirect also fires when JS is disabled
 * and when the static file is opened directly.
 */
export default function RootPage() {
  useEffect(() => {
    window.location.replace(`/${defaultLocale}/`);
  }, []);

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
          color: '#64748B',
        }}
      >
        <a href={`/${defaultLocale}/`} style={{ color: '#0A4D8C' }}>
          Continue to Sense Technology →
        </a>
      </div>
    </>
  );
}
