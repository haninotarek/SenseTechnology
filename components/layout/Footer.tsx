import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Mail, Phone, MapPin, ExternalLink, Facebook, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/shared/Logo';
import { siteConfig, buildWhatsAppUrl } from '@/lib/config';

const navKeys = ['home', 'about', 'services', 'products', 'partners', 'contact'] as const;
const navPaths: Record<(typeof navKeys)[number], string> = {
  home: '',
  about: '/about',
  services: '/services',
  products: '/products',
  partners: '/partners',
  contact: '/contact',
};

export function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const tp = useTranslations('home.partners');
  const tc = useTranslations('common');
  const locale = useLocale() as 'ar' | 'en';
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t('tagline')}
            </p>
            <p className="mt-3 text-sm font-medium text-foreground">
              {t('owner')}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={buildWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tc('whatsapp')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-green-600 transition-colors hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-950"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {t('quickLinks')}
            </h3>
            <ul className="mt-4 space-y-2">
              {navKeys.map((key) => (
                <li key={key}>
                  <Link
                    href={`/${locale}${navPaths[key]}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand-primary"
                  >
                    {tn(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {t('partners')}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={siteConfig.partners.mantech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand-primary"
                >
                  <span>{tp('mantech.name')}</span>
                  <ExternalLink className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100" />
                </a>
                <p className="mt-0.5 text-xs text-muted-foreground/80">
                  {tp('mantech.country')}
                </p>
              </li>
              <li>
                <a
                  href={siteConfig.partners.qatana.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand-primary"
                >
                  <span>{tp('qatana.name')}</span>
                  <ExternalLink className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100" />
                </a>
                <p className="mt-0.5 text-xs text-muted-foreground/80">
                  {tp('qatana.country')}
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              {t('contact')}
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="hover:text-brand-primary"
                  dir="ltr"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-brand-primary"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <span>{siteConfig.address[locale]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {year} Sense Technology. {t('rights')}.
          </p>
          <p className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            {locale === 'ar' ? 'مصر • الشرق الأوسط' : 'Egypt • MENA'}
          </p>
        </div>
      </Container>
    </footer>
  );
}
