import { source, getLLMText } from '@/lib/source';
import { notFound } from 'next/navigation';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    req: NextRequest,
    props: { params: Promise<{ lang: string; slug?: string[] }> }
) {
    const params = await props.params;
    // getPage(slugs, lang) - slugs are path segments WITHOUT the locale when using i18n
    const slugs = params.slug ?? [];
    let page = source.getPage(slugs, params.lang);
    if (!page && slugs.length > 0) {
        // Fallback: try with full path (when i18n not configured)
        page = source.getPage([params.lang, ...slugs], '');
    }
    if (!page) notFound();

    const text = await getLLMText(page);

    return new NextResponse(text, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
}
