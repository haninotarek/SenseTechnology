import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { PageHero } from '@/components/shared/PageHero';
import { ProductsGrid } from '@/components/sections/ProductsGrid';
import { CallToAction } from '@/components/sections/CallToAction';

export default async function ProductsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('products');

  const mantechItems = (['water', 'titration', 'multi', 'bod'] as const).map(
    (key) => ({
      id: `mantech-${key}`,
      partner: 'mantech' as const,
      title: t(`mantech.items.${key}.title`),
      category: t(`mantech.items.${key}.category`),
      description: t(`mantech.items.${key}.description`),
    }),
  );

  const qatanaItems = (['lab', 'research', 'consumables'] as const).map(
    (key) => ({
      id: `qatana-${key}`,
      partner: 'qatana' as const,
      title: t(`qatana.items.${key}.title`),
      category: t(`qatana.items.${key}.category`),
      description: t(`qatana.items.${key}.description`),
    }),
  );

  return (
    <>
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
      />

      <ProductsGrid
        mantech={mantechItems}
        qatana={qatanaItems}
        labels={{
          filterAll: t('filters.all'),
          filterMantech: t('filters.mantech'),
          filterQatana: t('filters.qatana'),
          mantechTitle: t('mantech.title'),
          mantechSubtitle: t('mantech.subtitle'),
          qatanaTitle: t('qatana.title'),
          qatanaSubtitle: t('qatana.subtitle'),
          viewDetails: t('viewDetails'),
        }}
      />

      <CallToAction />
    </>
  );
}
