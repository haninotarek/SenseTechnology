'use client';

import { Toaster as HotToaster } from 'react-hot-toast';

export function Toaster() {
  return (
    <HotToaster
      position="top-center"
      toastOptions={{
        className: '!bg-surface !text-foreground !border !border-border',
        duration: 4000,
      }}
    />
  );
}
