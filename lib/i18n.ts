import { defineI18n } from 'fumadocs-core/i18n';
import { siteConfig } from './config';

export const i18n = defineI18n({
    defaultLanguage: siteConfig.i18n.defaultLanguage,
    languages: siteConfig.i18n.languages,
    // 'dir' = first path segment is the language (e.g. ar/architecture/...)
    parser: 'dir',
});
