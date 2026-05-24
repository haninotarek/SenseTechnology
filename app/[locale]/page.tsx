import { unstable_setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Partners } from '@/components/sections/Partners';
import { WhyUs } from '@/components/sections/WhyUs';
import { CallToAction } from '@/components/sections/CallToAction';

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Services />
      <Partners />
      <WhyUs />
      <CallToAction />
    </>
  );
}
