'use client';

import { useEffect, useState } from 'react';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { ComponentProps } from 'react';

/**
 * Client wrapper for HomeLayout to avoid hydration mismatch.
 * Radix components in fumadocs-ui (Popover, NavigationMenu) generate dynamic IDs
 * that differ between server and client; full layout is rendered only after client mount.
 */
export function ClientHomeLayout(props: ComponentProps<typeof HomeLayout>) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col overflow-x-clip w-full min-w-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950/95 text-slate-50">
        <header className="h-14 shrink-0 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur" />
        <main className="flex-1 min-w-0 overflow-x-clip flex items-stretch justify-center">
          <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-8">
            {props.children}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="overflow-x-clip w-full min-w-0 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950/95 text-slate-50">
      <HomeLayout {...props} />
    </div>
  );
}
