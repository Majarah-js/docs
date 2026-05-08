export const siteConfig = {
  name: {
    en: 'Majarah',
    ar: 'مجرة',
  },
  description: {
    en: 'TypeScript-first framework for building fast backend APIs on Bun.js.',
    ar: 'إطار TypeScript موجّه لبناء واجهات API سريعة على Bun.js.',
  },
  github: {
    owner: 'HassanKerdash',
    repo: 'majarah',
    branch: 'main',
  },
  aiServices: {
    scira: true,
    chatgpt: true,
    claude: true,
    gemini: true,
    perplexity: true,
    deepseek: true,
    t3chat: true,
  },
  hero: {
    title: {
      en: 'Majarah — TypeScript Framework for Bun.js',
      ar: 'مجرة — إطار TypeScript لـ Bun.js',
    },
    tagline: {
      en: 'Build high-performance APIs with expressive routing, clean context, and plugin architecture. TypeScript-first and optimized for Bun.',
      ar: 'ابنِ واجهات API عالية الأداء بتوجيه واضح وسياق نظيف ومعمارية Plugins. TypeScript أولاً ومهيأ لـ Bun.',
    },
    cta: {
      primary: {
        en: 'Get Started',
        ar: 'ابدأ الآن',
        link: '/docs',
      },
      secondary: {
        en: 'GitHub',
        ar: 'GitHub',
        link: 'https://github.com/HassanKerdash/majarah',
      },
    },
  },
  features: [
    {
      title: { en: 'TypeScript First', ar: 'TypeScript أولاً' },
      description: {
        en: 'Strong typing from request to response with excellent editor support and safer refactoring.',
        ar: 'تعريفات صارمة من الطلب إلى الاستجابة مع دعم ممتاز في المحرر وإعادة هيكلة أكثر أماناً.',
      },
      icon: 'zap',
    },
    {
      title: { en: 'Built for Bun.js', ar: 'مصمم لـ Bun.js' },
      description: {
        en: 'Run with modern Bun runtime for fast startup and excellent request throughput.',
        ar: 'تشغيل على بيئة Bun الحديثة لبدء سريع وأداء ممتاز في معالجة الطلبات.',
      },
      icon: 'shield-check',
    },
    {
      title: { en: 'Clean Core API', ar: 'واجهة نواة واضحة' },
      description: {
        en: 'Composable routes, lifecycle hooks, context access, and plugin patterns for scalable backend architecture.',
        ar: 'مسارات قابلة للتركيب وHooks لدورة الحياة وسياق موحّد ونمط Plugins لبنية قابلة للتوسع.',
      },
      icon: 'blocks',
    },
  ],

  codePreview: {
    title: { en: 'Quick Example', ar: 'مثال سريع' },
    content: `import Majarah from 'majarah';

const app = new Majarah()
  .get('/', () => 'Hello from Majarah')
  .listen(3000);

console.log(\`Server running on \${app.server?.port ?? 3000}\`);
`,
  },

  footer: {
    links: [
      {
        label: { en: 'Documentation', ar: 'التوثيق' },
        href: '/docs',
      },
      {
        label: { en: 'Installation', ar: 'التثبيت' },
        href: '/docs/getting-started/installation',
      },
      {
        label: { en: 'Quick Start', ar: 'بداية سريعة' },
        href: '/docs/getting-started/quick-start',
      },
      {
        label: { en: 'GitHub', ar: 'GitHub' },
        href: 'https://github.com/HassanKerdash/majarah',
      },
    ],
    socials: {
      github: 'https://github.com/HassanKerdash/majarah',
      twitter: '',
      linkedin: '',
    },
  },
  faq: {
    title: { en: 'Common Questions', ar: 'الأسئلة الشائعة' },
    items: [
      {
        question: { en: 'How do I create a new app?', ar: 'كيف أنشئ تطبيقاً جديداً؟' },
        answer: {
          en: 'Install the package with bun add majarah, create your app entry file, then run bun run src/index.ts.',
          ar: 'ثبّت الحزمة عبر bun add majarah، أنشئ ملف الدخول للتطبيق، ثم شغّل bun run src/index.ts.',
        },
      },
      {
        question: { en: 'What is the application entry file?', ar: 'ما هو ملف الدخول للتطبيق؟' },
        answer: {
          en: 'It is your main TypeScript file (commonly src/index.ts) where you create the Majarah instance, define routes, and start listening.',
          ar: 'هو ملف TypeScript الرئيسي (غالباً src/index.ts) الذي تنشئ فيه كائن Majarah وتعرّف المسارات وتبدأ الاستماع.',
        },
      },
    ],
  },
  finalCta: {
    title: { en: 'Ready to build?', ar: 'جاهز للبناء؟' },
    description: {
      en: 'Create your first Majarah API in minutes and ship faster with Bun.',
      ar: 'أنشئ أول واجهة API بـ Majarah خلال دقائق وابدأ الإطلاق أسرع مع Bun.',
    },
    cta: { en: 'Get Started', ar: 'ابدأ الآن' },
  },
  i18n: {
    defaultLanguage: 'en',
    languages: ['en', 'ar'],
    translations: {
      en: {
        displayName: 'English',
        search: 'Search',
        searchNoResult: 'No results found',
        toc: 'On this page',
        tocNoHeadings: 'No Headings',
        lastUpdate: 'Last updated on',
        chooseLanguage: 'Language',
        nextPage: 'Next',
        previousPage: 'Previous',
        chooseTheme: 'Theme',
        editOnGithub: 'Edit on GitHub',
        copyMarkdown: 'Copy Markdown',
        open: 'Analyze with AI',
        aiPrompts: {
          readPage: 'Analyze {url} and give me a summary.',
        },
      },
      ar: {
        displayName: 'العربية',
        search: 'بحث',
        searchNoResult: 'لم يتم العثور على نتائج',
        toc: 'في هذه الصفحة',
        tocNoHeadings: 'لا توجد عناوين',
        lastUpdate: 'آخر تحديث في',
        chooseLanguage: 'اللغة',
        nextPage: 'التالي',
        previousPage: 'السابق',
        chooseTheme: 'المظهر',
        editOnGithub: 'تعديل على GitHub',
        copyMarkdown: 'نسخ Markdown',
        open: 'تحليل بالذكاء الاصطناعي',
        aiPrompts: {
          readPage: 'حلل الرابط {url} وأعطني ملخصاً.',
        },
      },
    },
  },
};

export type SiteConfig = typeof siteConfig;
