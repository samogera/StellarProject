
'use client';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="p-2 bg-transparent rounded-lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <>
            <img src={'/logo.png'} alt="App Logo" className="h-6 w-6 dark:hidden" />
            <img src={'/logo-dark.png'} alt="App Logo" className="h-6 w-6 hidden dark:block" />
        </>
      </div>
      <h1 className="text-xl font-bold text-foreground group-data-[collapsible=icon]:hidden">
        Stellar Ambassador
      </h1>
    </div>
  );
}
