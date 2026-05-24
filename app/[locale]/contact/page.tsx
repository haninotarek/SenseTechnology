import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { PageHero } from '@/components/shared/PageHero';
import { ContactForm } from '@/components/sections/ContactForm';
import { ContactInfo } from '@/components/sections/ContactInfo';
import { Container } from '@/components/ui/Container';

export default async function ContactPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('contact');

  return (
    <>
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-3">
              <ContactForm
                labels={{
                  name: t('form.name'),
                  namePlaceholder: t('form.namePlaceholder'),
                  email: t('form.email'),
                  emailPlaceholder: t('form.emailPlaceholder'),
                  phone: t('form.phone'),
                  phonePlaceholder: t('form.phonePlaceholder'),
                  subject: t('form.subject'),
                  subjectPlaceholder: t('form.subjectPlaceholder'),
                  message: t('form.message'),
                  messagePlaceholder: t('form.messagePlaceholder'),
                  submit: t('form.submit'),
                  submitting: t('form.submitting'),
                  success: t('form.success'),
                  errorGeneric: t('form.errorGeneric'),
                  fallbackNotice: t('form.fallbackNotice'),
                  validation: {
                    nameMin: t('form.validation.nameMin'),
                    emailInvalid: t('form.validation.emailInvalid'),
                    phoneMin: t('form.validation.phoneMin'),
                    subjectMin: t('form.validation.subjectMin'),
                    messageMin: t('form.validation.messageMin'),
                  },
                }}
              />
            </div>

            <div className="lg:col-span-2">
              <ContactInfo
                labels={{
                  title: t('info.title'),
                  phoneLabel: t('info.phoneLabel'),
                  emailLabel: t('info.emailLabel'),
                  addressLabel: t('info.addressLabel'),
                  hoursLabel: t('info.hoursLabel'),
                  hoursValue: t('info.hoursValue'),
                }}
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
