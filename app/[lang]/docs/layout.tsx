import type { ReactNode } from 'react';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { ProgressBar } from '@/components/ui/progress-bar';

// Normalize tree URLs to match app routes /{lang}/docs/...
function fixTreeUrls(nodes: any[], lang: string): any[] {
    if (!nodes || !Array.isArray(nodes)) return [];

    return nodes.map((node) => {
        const newNode = { ...node };

        const normalizeUrl = (u: string) => {
            if (!u) return u;
            let fixed = u;
            fixed = fixed.replace(/^\/docs\/([a-z]{2})/, '/$1/docs');
            fixed = fixed.replace(new RegExp(`^/${lang}/docs/${lang}/`), `/${lang}/docs/`);
            return fixed;
        };

        if (newNode.url) newNode.url = normalizeUrl(newNode.url);
        if (newNode.type === 'folder' && newNode.index?.url) {
            newNode.index = { ...newNode.index, url: normalizeUrl(newNode.index.url) };
        }
        if (newNode.children?.length) {
            newNode.children = fixTreeUrls(newNode.children, lang);
        }
        return newNode;
    });
}

export default async function Layout({
    params,
    children,
}: {
    params: Promise<{ lang: string }>;
    children: ReactNode;
}) {
    const { lang } = await params;

    const rawTree = source.getPageTree(lang) ?? source.pageTree;
    const tree = rawTree ?? { name: 'Documentation', children: [] };

    const localizedTree = {
        name: tree.name || 'Documentation',
        children: fixTreeUrls(tree.children ?? [], lang),
    };

    return (
        <DocsLayout {...baseOptions(lang)} tree={localizedTree}>
            <ProgressBar />
            {children}
        </DocsLayout>
    );
}
