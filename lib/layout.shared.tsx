import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { i18n } from '@/lib/i18n';
import { siteConfig } from './config';

export function baseOptions(locale: string): BaseLayoutProps {
  const isAr = locale === 'ar';
  return {
    i18n,
    nav: {
      title: isAr ? siteConfig.name.ar : siteConfig.name.en,
      url: `/${locale}`,
    },
    links: [
      {
        text: isAr ? 'التوثيق' : 'Documentation',
        url: `/${locale}/docs`,
        active: 'nested-url',
      },
    ],
    githubUrl: siteConfig.github.owner && siteConfig.github.repo
      ? `https://github.com/${siteConfig.github.owner}/${siteConfig.github.repo}`
      : undefined,
  };
}

