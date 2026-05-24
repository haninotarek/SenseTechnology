'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  /** Show the wordmark text next to the icon. Defaults to true. */
  withWordmark?: boolean;
  /** Size variant. */
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: { box: 'h-9 w-9', img: 36 },
  md: { box: 'h-10 w-10', img: 40 },
  lg: { box: 'h-14 w-14', img: 56 },
} as const;

export function Logo({
  className,
  withWordmark = true,
  size = 'md',
}: LogoProps) {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const dims = sizeMap[size];

  return (
    <Link
      href={`/${locale}/`}
      aria-label={isAr ? 'سينس تكنولوجي' : 'Sense Technology'}
      className={cn(
        'group inline-flex items-center gap-2.5 transition-opacity hover:opacity-90',
        className,
      )}
    >
      <span
        className={cn(
          'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-white shadow-soft-sm ring-1 ring-border',
          dims.box,
        )}
      >
        <Image
          src="/logo.png"
          alt=""
          width={dims.img}
          height={dims.img}
          priority
          className="h-full w-full object-contain"
        />
      </span>

      {withWordmark && (
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold tracking-tight text-foreground">
            {isAr ? 'سينس تكنولوجي' : 'Sense Technology'}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {isAr ? 'حلول علمية ومعملية' : 'Scientific Solutions'}
          </span>
        </span>
      )}
    </Link>
  );
}
