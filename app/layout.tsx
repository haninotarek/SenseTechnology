import type { Metadata } from 'next';
import { Inter, Cairo } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { Toaster } from '@/components/providers/Toaster';
import { defaultLocale } from '@/i18n';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sense-technology.vercel.app',
  ),
  title: {
    default: 'Sense Technology | سينس تكنولوجي',
    template: '%s | Sense Technology',
  },
  description:
    'Sense Technology — authorized distributor of Mantech (Canada) and Quality & Innovation Technologies (Jordan).',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dir = defaultLocale === 'ar' ? 'rtl' : 'ltr';
  const fontClass = defaultLocale === 'ar' ? 'font-arabic' : 'font-sans';

  return (
    <html
      lang={defaultLocale}
      dir={dir}
      suppressHydrationWarning
      className={`${inter.variable} ${cairo.variable}`}
    >
      <body className={fontClass}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
