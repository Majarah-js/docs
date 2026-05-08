import type { ReactNode } from 'react';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default async function Layout({
    params,
    children,
}: {
    params: Promise<{ lang: string }>;
    children: ReactNode;
}) {
    const { lang } = await params;

    return (
        <DocsLayout {...baseOptions(lang)} tree={source.getPageTree(lang)}>
            <div className="fixed inset-0 z-[-1] bg-[radial-gradient(circle_at_0%_0%,rgba(59,130,246,0.03)_0%,transparent_50%),radial-gradient(circle_at_100%_100%,rgba(6,182,212,0.03)_0%,transparent_50%)] pointer-events-none" />
            {children}
        </DocsLayout>
    );
}
