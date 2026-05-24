import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { FlaskConical, Wrench, Wind, Lightbulb, Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/shared/PageHero';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { ServicesDetail } from '@/components/sections/ServicesDetail';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { CallToAction } from '@/components/sections/CallToAction';

export default async function ServicesPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('services');

  const items = [
    {
      key: 'supply',
      icon: 'FlaskConical' as const,
      title: t('items.supply.title'),
      description: t('items.supply.description'),
      features: [
        t('items.supply.features.0'),
        t('items.supply.features.1'),
        t('items.supply.features.2'),
        t('items.supply.features.3'),
      ],
    },
    {
      key: 'support',
      icon: 'Wrench' as const,
      title: t('items.support.title'),
      description: t('items.support.description'),
      features: [
        t('items.support.features.0'),
        t('items.support.features.1'),
        t('items.support.features.2'),
        t('items.support.features.3'),
      ],
    },
    {
      key: 'gas',
      icon: 'Wind' as const,
      title: t('items.gas.title'),
      description: t('items.gas.description'),
      features: [
        t('items.gas.features.0'),
        t('items.gas.features.1'),
        t('items.gas.features.2'),
        t('items.gas.features.3'),
      ],
    },
    {
      key: 'consult',
      icon: 'Lightbulb' as const,
      title: t('items.consult.title'),
      description: t('items.consult.description'),
      features: [
        t('items.consult.features.0'),
        t('items.consult.features.1'),
        t('items.consult.features.2'),
        t('items.consult.features.3'),
      ],
    },
  ];

  const steps = [
    {
      title: t('process.steps.step1.title'),
      description: t('process.steps.step1.description'),
    },
    {
      title: t('process.steps.step2.title'),
      description: t('process.steps.step2.description'),
    },
    {
      title: t('process.steps.step3.title'),
      description: t('process.steps.step3.description'),
    },
    {
      title: t('process.steps.step4.title'),
      description: t('process.steps.step4.description'),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
      />

      <ServicesDetail items={items} />

      <section className="bg-surface/50 py-20 sm:py-24">
        <Container>
          <SectionTitle
            eyebrow={t('process.eyebrow')}
            title={t('process.title')}
          />
          <ProcessSteps steps={steps} />
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
