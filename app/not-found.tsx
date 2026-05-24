import Link from 'next/link';
import { defaultLocale } from '@/i18n';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-foreground">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
          404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          The page you’re looking for doesn’t exist.
        </p>
        <Link
          href={`/${defaultLocale}/`}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-brand-primary px-5 text-sm font-semibold text-white shadow-soft-md transition-all hover:shadow-glow"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
