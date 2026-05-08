import { RootProvider } from 'fumadocs-ui/provider/next';
import { defineI18nUI } from 'fumadocs-ui/i18n';
import { i18n } from '@/lib/i18n';
import '../global.css';
import { Cairo } from 'next/font/google';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config';

const cairo = Cairo({
    subsets: ['latin', 'arabic'],
    variable: '--font-cairo',
});

const { provider } = defineI18nUI(i18n, {
    translations: siteConfig.i18n.translations as any,
});

export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string }>;
}): Promise<Metadata> {
    const lang = (await params).lang;
    const isAr = lang === 'ar';
    const siteName = isAr ? siteConfig.name.ar : siteConfig.name.en;

    return {
        title: {
            template: `%s | ${siteName}`,
            default: siteName,
        },
        description: isAr ? siteConfig.description.ar : siteConfig.description.en,
    };
}

export default async function RootLayout({
    params,
    children,
}: {
    params: Promise<{ lang: string }>;
    children: ReactNode;
}) {
    const lang = (await params).lang;
    const dir = lang === 'ar' ? 'rtl' : 'ltr';

    return (
        <html lang={lang} dir={dir} suppressHydrationWarning>
            <body className={`${cairo.className} ${cairo.variable} flex flex-col min-h-screen`} dir={dir} suppressHydrationWarning>
                <RootProvider i18n={provider(lang)} dir={dir}>{children}</RootProvider>
            </body>
        </html>
    );
}
