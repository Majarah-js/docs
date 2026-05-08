import { getPageImage, source } from '@/lib/source';
import { i18n } from '@/lib/i18n';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/mdx-components';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { LLMCopyButton, ViewOptions } from '@/components/ai/page-actions';
import { siteConfig } from '@/lib/config';

export default async function Page({
    params,
}: {
    params: Promise<{ lang: string; slug?: string[] }>;
}) {
    const { slug, lang } = await params;
    const page = source.getPage(slug ?? [], lang);
    if (!page) notFound();

    const MDX = page.data.body;
    const { owner, repo, branch } = siteConfig.github;

    return (
        <DocsPage toc={page.data.toc} full={page.data.full}>
            <DocsTitle>{page.data.title}</DocsTitle>
            <DocsDescription>{page.data.description}</DocsDescription>

            <div className="flex flex-wrap gap-3 items-center mt-0 pt-4 mb-6 border-t border-white/5">
                <ViewOptions
                    markdownUrl={`/api/mdx/${lang}/${(page.slugs ?? []).join('/')}`}
                    githubUrl={`https://github.com/${owner}/${repo}/blob/${branch}/content/docs/${page.path}`}
                />
            </div>


            <DocsBody>
                <MDX
                    components={getMDXComponents({
                        a: createRelativeLink(source, page),
                    })}
                />
            </DocsBody>
        </DocsPage >
    );
}

export async function generateStaticParams() {
    const languages = i18n.languages;
    const params: { lang: string; slug?: string[] }[] = [];
    for (const lang of languages) {
        const pages = source.getPages(lang);
        for (const page of pages) {
            const slug = page.slugs?.length ? page.slugs : undefined;
            params.push({ lang, slug });
        }
    }
    return params;
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string; slug?: string[] }>;
}): Promise<Metadata> {
    const { slug, lang } = await params;
    const page = source.getPage(slug ?? [], lang);
    if (!page) notFound();

    return {
        title: page.data.title,
        description: page.data.description,
        openGraph: {
            images: getPageImage(page).url,
        },
    };
}
