'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/shared/Logo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'home', path: '' },
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'products', path: '/products' },
  { key: 'partners', path: '/partners' },
  { key: 'contact', path: '/contact' },
] as const;

export function Navbar() {
  const t = useTranslations('nav');
  const tc = useTranslations('common');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (path: string) => {
    const full = `/${locale}${path}`;
    if (path === '') return pathname === full || pathname === `${full}/`;
    return pathname === full || pathname === `${full}/`;
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all',
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-lg'
          : 'bg-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={`/${locale}${item.path}`}
              className={cn(
                'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive(item.path)
                  ? 'text-brand-primary'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {t(item.key)}
              {isActive(item.path) && (
                <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-primary" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link href={`/${locale}/contact`}>
            <Button size="sm">{tc('getInTouch')}</Button>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? t('closeMenu') : t('openMenu')}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={`/${locale}${item.path}`}
                className={cn(
                  'rounded-md px-3 py-2.5 text-base font-medium transition-colors',
                  isActive(item.path)
                    ? 'bg-brand-primary/10 text-brand-primary'
                    : 'text-foreground hover:bg-muted',
                )}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link href={`/${locale}/contact`} className="mt-2">
              <Button className="w-full">{tc('getInTouch')}</Button>
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
