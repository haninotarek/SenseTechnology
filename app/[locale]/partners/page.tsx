import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { PageHero } from '@/components/shared/PageHero';
import { Partners } from '@/components/sections/Partners';
import { CallToAction } from '@/components/sections/CallToAction';

export default async function PartnersPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('partners.hero');

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
      />
      <Partners />
      <CallToAction />
    </>
  );
}
