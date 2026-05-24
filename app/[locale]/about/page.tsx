import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { Beaker, Target, Eye, Heart, Award, Users, Globe } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';
import { PageHero } from '@/components/shared/PageHero';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { CallToAction } from '@/components/sections/CallToAction';
import { AboutAnimated } from '@/components/sections/AboutAnimated';

export default async function AboutPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('about');

  return (
    <>
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
      />

      <AboutAnimated
        labels={{
          storyEyebrow: t('story.eyebrow'),
          storyTitle: t('story.title'),
          storyP1: t('story.p1'),
          storyP2: t('story.p2'),
          ownerEyebrow: t('owner.eyebrow'),
          ownerName: t('owner.name'),
          ownerRole: t('owner.role'),
          ownerBio: t('owner.bio'),
          ownerTag1: t('owner.tag1'),
          ownerTag2: t('owner.tag2'),
          ownerTag3: t('owner.tag3'),
        }}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionTitle
            eyebrow={t('values.eyebrow')}
            title={t('values.title')}
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { key: 'vision', icon: Eye },
              { key: 'mission', icon: Target },
              { key: 'values', icon: Heart },
            ].map(({ key, icon: Icon }) => (
              <Card key={key} className="h-full">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle>{t(`values.${key}.title`)}</CardTitle>
                <CardDescription>
                  {t(`values.${key}.description`)}
                </CardDescription>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
