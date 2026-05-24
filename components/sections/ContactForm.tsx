'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Send, Loader2, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/lib/config';
import {
  createContactSchema,
  type ContactFormData,
  type ContactFormMessages,
} from '@/lib/validations';
import { cn } from '@/lib/utils';

interface FormLabels {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  subject: string;
  subjectPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  success: string;
  errorGeneric: string;
  fallbackNotice: string;
  validation: ContactFormMessages;
}

export function ContactForm({ labels }: { labels: FormLabels }) {
  const schema = createContactSchema(labels.validation);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(schema),
  });

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  const isConfigured = Boolean(accessKey && accessKey !== 'your_access_key_here');

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    if (isConfigured) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            from_name: data.name,
            name: data.name,
            email: data.email,
            phone: data.phone,
            message: data.message,
            subject: `[Sense Technology] ${data.subject}`,
          }),
        });
        const json = await res.json();
        if (json.success) {
          toast.success(labels.success);
          reset();
        } else {
          throw new Error(json.message ?? 'Web3Forms error');
        }
      } catch (err) {
        toast.error(labels.errorGeneric);
      }
    } else {
      // Fallback: open user's email client pre-filled
      const body = encodeURIComponent(
        `${labels.name}: ${data.name}\n${labels.email}: ${data.email}\n${labels.phone}: ${data.phone}\n\n${data.message}`,
      );
      const subject = encodeURIComponent(`[Sense Technology] ${data.subject}`);
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      toast.success(labels.success);
      reset();
    }

    setIsSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {!isConfigured && (
        <div className="mb-6 flex items-start gap-2.5 rounded-md border border-brand-accent/30 bg-brand-accent/10 p-3.5 text-sm text-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
          <span className="leading-relaxed">{labels.fallbackNotice}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field
            label={labels.name}
            error={errors.name?.message}
            input={
              <input
                {...register('name')}
                placeholder={labels.namePlaceholder}
                className={inputStyles}
                autoComplete="name"
              />
            }
          />

          <Field
            label={labels.email}
            error={errors.email?.message}
            input={
              <input
                {...register('email')}
                type="email"
                placeholder={labels.emailPlaceholder}
                className={inputStyles}
                autoComplete="email"
                dir="ltr"
              />
            }
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field
            label={labels.phone}
            error={errors.phone?.message}
            input={
              <input
                {...register('phone')}
                type="tel"
                placeholder={labels.phonePlaceholder}
                className={inputStyles}
                autoComplete="tel"
                dir="ltr"
              />
            }
          />

          <Field
            label={labels.subject}
            error={errors.subject?.message}
            input={
              <input
                {...register('subject')}
                placeholder={labels.subjectPlaceholder}
                className={inputStyles}
              />
            }
          />
        </div>

        <Field
          label={labels.message}
          error={errors.message?.message}
          input={
            <textarea
              {...register('message')}
              rows={6}
              placeholder={labels.messagePlaceholder}
              className={cn(inputStyles, 'min-h-[140px] resize-y py-3')}
            />
          }
        />

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{labels.submitting}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4 rtl:rotate-180" />
              <span>{labels.submit}</span>
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
}

const inputStyles =
  'block w-full rounded-md border border-border bg-background px-3.5 h-11 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20';

function Field({
  label,
  error,
  input,
}: {
  label: string;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </span>
      {input}
      {error && (
        <span className="mt-1.5 block text-xs text-red-500">{error}</span>
      )}
    </label>
  );
}
