'use client';

import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { Phone, Mail, MapPin, Clock, Facebook, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '@/lib/config';

interface InfoLabels {
  title: string;
  phoneLabel: string;
  emailLabel: string;
  addressLabel: string;
  hoursLabel: string;
  hoursValue: string;
}

export function ContactInfo({ labels }: { labels: InfoLabels }) {
  const locale = useLocale() as 'ar' | 'en';
  const tc = useTranslations('common');

  const items = [
    {
      icon: Phone,
      label: labels.phoneLabel,
      value: siteConfig.phoneDisplay,
      href: `tel:${siteConfig.phoneTel}`,
      ltr: true,
      accent: 'text-brand-primary',
    },
    {
      icon: Mail,
      label: labels.emailLabel,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      ltr: true,
      accent: 'text-brand-primary',
    },
    {
      icon: MapPin,
      label: labels.addressLabel,
      value: siteConfig.address[locale],
      href: null as string | null,
      ltr: false,
      accent: 'text-brand-primary',
    },
    {
      icon: Clock,
      label: labels.hoursLabel,
      value: labels.hoursValue,
      href: null as string | null,
      ltr: false,
      accent: 'text-brand-primary',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-lg border border-border bg-surface p-6 sm:p-8"
    >
      <h2 className="text-lg font-bold text-foreground">{labels.title}</h2>

      <ul className="mt-6 space-y-5">
        {items.map((item, i) => {
          const Icon = item.icon;
          const valueElement = (
            <span
              className="text-sm text-foreground transition-colors group-hover:text-brand-primary"
              dir={item.ltr ? 'ltr' : undefined}
            >
              {item.value}
            </span>
          );
          return (
            <li key={i} className="flex items-start gap-3.5">
              <span
                className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-primary/10 ${item.accent}`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <div className="mt-0.5 break-words">
                  {item.href ? (
                    <a href={item.href} className="group">
                      {valueElement}
                    </a>
                  ) : (
                    valueElement
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-7 border-t border-border pt-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {tc('followUs')}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={tc('whatsapp')}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-950 dark:hover:text-green-400"
          >
            <MessageCircle className="h-4 w-4 text-green-600" />
            <span>WhatsApp</span>
          </a>
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-400"
          >
            <Facebook className="h-4 w-4 text-blue-600" />
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
