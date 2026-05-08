'use client';
import { useMemo, useState } from 'react';
import { Check, ChevronDown, Copy, ExternalLinkIcon, MessageCircleIcon, SparklesIcon, SearchIcon, BrainIcon, Code } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useParams } from 'next/navigation';
import { siteConfig } from '@/lib/config';
import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';

const cache = new Map<string, string>();

/** Copy text to clipboard; uses execCommand first for synchronous behavior with click. */
function safeCopyToClipboard(text: string): boolean {
  if (!text || typeof text !== 'string') return false;
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;';
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } finally {
    document.body.removeChild(ta);
  }
  if (!ok && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
    ok = true;
  }
  return ok;
}

export function LLMCopyButton({
  markdownUrl,
}: {
  markdownUrl: string;
}) {
  const [contentReady, setContentReady] = useState(false);
  const { lang } = useParams() as { lang: keyof typeof siteConfig.i18n.translations };
  const translations = siteConfig.i18n.translations[lang] || siteConfig.i18n.translations.en;
  const isAr = lang === 'ar';

  const onOpenChange = (open: boolean) => {
    if (open) {
      const cached = cache.get(markdownUrl);
      if (cached) {
        setContentReady(true);
        return;
      }
      setContentReady(false);
      fetch(markdownUrl)
        .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Fetch failed'))))
        .then((content) => {
          if (content) cache.set(markdownUrl, content);
          setContentReady(true);
        })
        .catch((e) => {
          console.error('Prefetch failed', e);
          setContentReady(true); // Allow retry on click
        });
    }
  };

  const [checkedMarkdown, onCopyMarkdown] = useCopyButton(() => {
    const content = cache.get(markdownUrl);
    if (content) {
      safeCopyToClipboard(content);
      return;
    }
    fetch(markdownUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Fetch failed'))))
      .then((c) => {
        if (c) {
          cache.set(markdownUrl, c);
          safeCopyToClipboard(c);
        }
      })
      .catch((e) => console.error('Copy failed', e));
  });

  const [checkedText, onCopyText] = useCopyButton(() => {
    let content = cache.get(markdownUrl);
    if (content) {
      const cleanText = content
        .replace(/^---[\s\S]*?---/, '')
        .replace(/[#*`_]/g, '')
        .trim();
      safeCopyToClipboard(cleanText);
      return;
    }
    fetch(markdownUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Fetch failed'))))
      .then((c) => {
        if (c) {
          cache.set(markdownUrl, c);
          const cleanText = c
            .replace(/^---[\s\S]*?---/, '')
            .replace(/[#*`_]/g, '')
            .trim();
          safeCopyToClipboard(cleanText);
        }
      })
      .catch((e) => console.error('Copy failed', e));
  });

  return (
    <Popover onOpenChange={onOpenChange}>
      <PopoverTrigger
        className={cn(
          buttonVariants({
            color: 'secondary',
            size: 'sm',
            className: 'gap-2 glass-modern hover:border-black/10 dark:hover:border-white/20 transition-all duration-300 rounded-xl px-4 h-10',
          }),
        )}
      >
        <Copy className="size-4 opacity-50" />
        <span className="font-bold tracking-tight">{isAr ? 'نسخ' : 'Copy'}</span>
        <ChevronDown className="size-3.5 opacity-30" />
      </PopoverTrigger>
      <PopoverContent className="flex flex-col p-1.5 glass-modern border-black/5 dark:border-white/10 min-w-[180px] noise-panel rounded-2xl shadow-2xl">
        <div className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold border-b border-black/5 dark:border-white/5 mb-1">
          {contentReady ? (isAr ? 'تنسيق النسخ' : 'Format') : (isAr ? 'جاري التحميل...' : 'Loading...')}
        </div>
        <button
          type="button"
          onPointerDown={(e) => {
            if (!contentReady || e.button !== 0) return;
            const content = cache.get(markdownUrl);
            if (content) safeCopyToClipboard(content);
          }}
          onClick={onCopyMarkdown}
          disabled={!contentReady}
          className="flex items-center gap-3 p-3 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all text-left font-semibold group text-slate-800 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {checkedMarkdown ? (
            <div className="size-6 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500 ring-1 ring-green-500/20">
              <Check className="size-4" />
            </div>
          ) : (
            <div className="size-6 rounded-lg bg-black/5 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-white/40 ring-1 ring-black/5 dark:ring-white/10 group-hover:text-black dark:group-hover:text-white transition-colors">
              <Code className="size-4" />
            </div>
          )}
          <span>{translations.copyMarkdown}</span>
        </button>
        <button
          type="button"
          onPointerDown={(e) => {
            if (!contentReady || e.button !== 0) return;
            const content = cache.get(markdownUrl);
            if (content) {
              const cleanText = content
                .replace(/^---[\s\S]*?---/, '')
                .replace(/[#*`_]/g, '')
                .trim();
              safeCopyToClipboard(cleanText);
            }
          }}
          onClick={onCopyText}
          disabled={!contentReady}
          className="flex items-center gap-3 p-3 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all text-left font-semibold group mt-0.5 text-slate-800 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {checkedText ? (
            <div className="size-6 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500 ring-1 ring-green-500/20">
              <Check className="size-4" />
            </div>
          ) : (
            <div className="size-6 rounded-lg bg-black/5 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-white/40 ring-1 ring-black/5 dark:ring-white/10 group-hover:text-black dark:group-hover:text-white transition-colors">
              <Copy className="size-4" />
            </div>
          )}
          <span>{isAr ? 'نسخ كـ نص' : 'Copy as Text'}</span>
        </button>
      </PopoverContent>
    </Popover>
  );
}

export function ViewOptions({
  markdownUrl,
  githubUrl,
}: {
  /**
   * A URL to the raw Markdown/MDX content of page
   */
  markdownUrl: string;

  /**
   * Source file URL on GitHub
   */
  githubUrl: string;
}) {
  const { lang } = useParams() as { lang: keyof typeof siteConfig.i18n.translations };
  const translations = siteConfig.i18n.translations[lang] || siteConfig.i18n.translations.en;
  const isAr = lang === 'ar';
  const [isShareOpen, setShareOpen] = useState(false);

  const items = useMemo(() => {
    const fullMarkdownUrl =
      typeof window !== 'undefined' ? new URL(markdownUrl, window.location.origin) : 'loading';
    const q = isAr && siteConfig.i18n.translations.ar.aiPrompts
      ? siteConfig.i18n.translations.ar.aiPrompts.readPage.replace('{url}', fullMarkdownUrl.toString())
      : `Read ${fullMarkdownUrl}, I want to ask questions about it.`;

    return [
      {
        title: isAr ? 'فتح في Scira AI' : 'Open in Scira AI',
        href: `https://scira.ai/?${new URLSearchParams({
          q,
        })}`,
        icon: (
          <svg
            width="910"
            height="934"
            viewBox="0 0 910 934"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title>Scira AI</title>
            <path
              d="M647.664 197.775C569.13 189.049 525.5 145.419 516.774 66.8849C508.048 145.419 464.418 189.049 385.884 197.775C464.418 206.501 508.048 250.131 516.774 328.665C525.5 250.131 569.13 206.501 647.664 197.775Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path
              d="M516.774 304.217C510.299 275.491 498.208 252.087 480.335 234.214C462.462 216.341 439.058 204.251 410.333 197.775C439.059 191.3 462.462 179.209 480.335 161.336C498.208 143.463 510.299 120.06 516.774 91.334C523.25 120.059 535.34 143.463 553.213 161.336C571.086 179.209 594.49 191.3 623.216 197.775C594.49 204.251 571.086 216.341 553.213 234.214C535.34 252.087 523.25 275.491 516.774 304.217Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path
              d="M857.5 508.116C763.259 497.644 710.903 445.288 700.432 351.047C689.961 445.288 637.605 497.644 543.364 508.116C637.605 518.587 689.961 570.943 700.432 665.184C710.903 570.943 763.259 518.587 857.5 508.116Z"
              stroke="currentColor"
              strokeWidth="20"
              strokeLinejoin="round"
            />
            <path
              d="M700.432 615.957C691.848 589.05 678.575 566.357 660.383 548.165C642.191 529.973 619.499 516.7 592.593 508.116C619.499 499.533 642.191 486.258 660.383 468.066C678.575 449.874 691.848 427.181 700.432 400.274C709.015 427.181 722.289 449.874 740.481 468.066C758.673 486.258 781.365 499.533 808.271 508.116C781.365 516.7 758.673 529.973 740.481 548.165C722.289 566.357 709.015 589.05 700.432 615.957Z"
              stroke="currentColor"
              strokeWidth="20"
              strokeLinejoin="round"
            />
            <path
              d="M889.949 121.237C831.049 114.692 798.326 81.9698 791.782 23.0692C785.237 81.9698 752.515 114.692 693.614 121.237C752.515 127.781 785.237 160.504 791.782 219.404C798.326 160.504 831.049 127.781 889.949 121.237Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path
              d="M791.782 196.795C786.697 176.937 777.869 160.567 765.16 147.858C752.452 135.15 736.082 126.322 716.226 121.237C736.082 116.152 752.452 107.324 765.16 94.6152C777.869 81.9065 786.697 65.5368 791.782 45.6797C796.867 65.5367 805.695 81.9066 818.403 94.6152C831.112 107.324 847.481 116.152 867.338 121.237C847.481 126.322 831.112 135.15 818.403 147.858C805.694 160.567 796.867 176.937 791.782 196.795Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path
              d="M760.632 764.337C720.719 814.616 669.835 855.1 611.872 882.692C553.91 910.285 490.404 924.255 426.213 923.533C362.022 922.812 298.846 907.419 241.518 878.531C184.19 849.643 134.228 808.026 95.4548 756.863C56.6815 705.7 30.1238 646.346 17.8129 583.343C5.50207 520.339 7.76433 455.354 24.4266 393.359C41.089 331.364 71.7099 274.001 113.947 225.658C156.184 177.315 208.919 139.273 268.117 114.442"
              stroke="currentColor"
              strokeWidth="30"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      },
      {
        title: isAr ? 'فتح في ChatGPT' : 'Open in ChatGPT',
        href: `https://chatgpt.com/?${new URLSearchParams({
          hints: 'search',
          q,
        })}`,
        icon: (
          <svg
            role="img"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title>OpenAI</title>
            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
          </svg>
        ),
      },
      {
        title: isAr ? 'فتح في Claude' : 'Open in Claude',
        href: `https://claude.ai/new?${new URLSearchParams({
          q,
        })}`,
        icon: (
          <svg
            fill="currentColor"
            role="img"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title>Anthropic</title>
            <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
          </svg>
        ),
      },
    ];
  }, [markdownUrl, isAr]);

  return (
    <>
      {/* 1. Ask AI */}
      <Popover>
        <PopoverTrigger
          className={cn(
            buttonVariants({
              color: 'secondary',
              size: 'sm',
              className: 'gap-2.5 relative overflow-hidden group/ai glass-modern hover:border-blue-500/40 transition-all duration-500 rounded-xl px-4 h-10',
            }),
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 opacity-0 group-hover/ai:opacity-100 transition-opacity duration-700 animate-gradient-x" />
          <SparklesIcon className="size-4 text-blue-600 dark:text-blue-400 group-hover/ai:rotate-12 transition-transform relative z-10" />
          <span className="relative z-10 font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-purple-700 dark:from-white dark:to-white">
            {isAr ? 'اسأل الذكاء الاصطناعي' : 'Ask AI'}
          </span>
          <ChevronDown className="size-3.5 text-fd-muted-foreground relative z-10 opacity-40 group-hover/ai:opacity-100 transition-opacity" />
        </PopoverTrigger>
        <PopoverContent className="flex flex-col p-1.5 glass-modern border-black/5 dark:border-white/10 min-w-[220px] noise-panel rounded-2xl shadow-2xl">
          <div className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold border-b border-black/5 dark:border-white/5 mb-1">
            {isAr ? 'اختر محرك الذكاء' : 'Select AI Engine'}
          </div>
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              rel="noreferrer noopener"
              target="_blank"
              className="text-sm p-3 rounded-xl inline-flex items-center gap-3.5 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all group/item overflow-hidden relative text-slate-700 dark:text-slate-300"
            >
              <div className="size-6 flex items-center justify-center opacity-70 group-hover/item:opacity-100 group-hover/item:scale-110 transition-all text-blue-600 dark:text-blue-400">
                {item.icon}
              </div>
              <span className="font-semibold tracking-tight">{item.title}</span>
              <ExternalLinkIcon className="text-black/10 dark:text-white/10 size-3 ms-auto group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all" />
            </a>
          ))}
        </PopoverContent>
      </Popover>

      <div className="h-4 w-px bg-white/10 mx-1" />

      {/* 2. Copy */}
      <LLMCopyButton markdownUrl={markdownUrl} />

      {/* 3. LLM Data */}
      <Popover>
        <PopoverTrigger
          className={cn(
            buttonVariants({
              color: 'secondary',
              size: 'sm',
              className: 'gap-2 glass-modern hover:border-black/10 dark:hover:border-white/20 transition-all duration-300 rounded-xl px-4 h-10',
            }),
          )}
        >
          <BrainIcon className="size-4 text-purple-600 dark:text-purple-400" />
          <span className="font-bold tracking-tight">{isAr ? 'بيانات LLM' : 'LLM Data'}</span>
          <ChevronDown className="size-3.5 opacity-30" />
        </PopoverTrigger>
        <PopoverContent className="flex flex-col p-1.5 glass-modern border-black/5 dark:border-white/10 min-w-[240px] noise-panel rounded-2xl shadow-2xl">
          <a
            href="/llms-full.txt"
            download="llms-full.txt"
            className="flex items-center gap-4 p-3 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all group"
          >
            <div className="size-10 rounded-xl bg-purple-600/10 dark:bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 ring-1 ring-purple-600/20 dark:ring-purple-500/20 group-hover:scale-110 transition-transform">
              <BrainIcon className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-800 dark:text-white tracking-tight">{isAr ? 'البيانات الكاملة' : 'Full Data'}</span>
              <span className="text-[10px] text-fd-muted-foreground font-mono opacity-60">llms-full.txt</span>
            </div>
          </a>
          <a
            href="/llms.txt"
            download="llms.txt"
            className="flex items-center gap-4 p-3 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all group mt-1"
          >
            <div className="size-10 rounded-xl bg-blue-600/10 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 ring-1 ring-blue-600/20 dark:ring-blue-500/20 group-hover:scale-110 transition-transform">
              <SearchIcon className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-800 dark:text-white tracking-tight">{isAr ? 'نسخة مبسطة' : 'Simplified'}</span>
              <span className="text-[10px] text-fd-muted-foreground font-mono opacity-60">llms.txt</span>
            </div>
          </a>
        </PopoverContent>
      </Popover>

      <div className="h-4 w-px bg-white/10 mx-1" />

      {/* 4. Share */}
      <Popover open={isShareOpen} onOpenChange={setShareOpen}>
        <PopoverTrigger
          className={cn(
            buttonVariants({
              color: 'secondary',
              size: 'sm',
              className: 'gap-2 glass-modern hover:border-black/10 dark:hover:border-white/20 transition-all duration-300 rounded-xl px-4 h-10',
            }),
          )}
        >
          <ExternalLinkIcon className="size-4 text-cyan-500 dark:text-cyan-400" />
          <span className="font-bold tracking-tight">{isAr ? 'مشاركة' : 'Share'}</span>
          <ChevronDown className="size-3.5 opacity-30" />
        </PopoverTrigger>
        <PopoverContent className="flex flex-col p-3 glass-modern border-black/5 dark:border-white/10 min-w-[240px] noise-panel rounded-2xl shadow-2xl bg-gradient-to-br from-white/50 via-white/20 to-transparent dark:from-white/10 dark:to-transparent">
          <div className="px-2 py-1.5 text-[10px] uppercase tracking-[0.2em] text-fd-muted-foreground font-bold mb-2">
            {isAr ? 'شارك المحتوى' : 'Share Content'}
          </div>
          <div className="grid grid-cols-5 gap-2 mb-3">
            {[
              { icon: (props: any) => <svg {...props} viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z" /></svg>, color: 'text-black dark:text-white', name: 'X', action: () => { const url = window.location.href; window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`, '_blank'); } },
              { icon: (props: any) => <svg {...props} viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>, color: 'text-[#1877F2]', name: 'FB', action: () => { const url = window.location.href; window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank'); } },
              { icon: (props: any) => <svg {...props} viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>, color: 'text-[#25D366]', name: 'WA', action: () => { const url = window.location.href; window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, '_blank'); } },
              { icon: (props: any) => <svg {...props} viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18.717-.96 4.584-1.354 6.66-.167.879-.49 1.174-.803 1.203-.689.064-1.21-.454-1.877-.892l-1.043-.686c-.413-.27-.144-.418.09-.66.061-.063 1.12-1.12 1.14-1.206.003-.01.005-.046-.016-.065-.02-.018-.05-.012-.072-.007-.03.007-.514.327-1.447.954l-1.372.923c-.394.27-.75.405-1.068.396-.35-.01-.1.01-.81-.237l-1.11-.362c-.675-.221-.537-.34-.146-.499z" /></svg>, color: 'text-[#0088cc]', name: 'TG', action: () => { const url = window.location.href; window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}`, '_blank'); } },
              { icon: (props: any) => <svg {...props} viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.2225 0h.002z" /></svg>, color: 'text-[#0077b5]', name: 'IN', action: () => { const url = window.location.href; window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank'); } },
            ].map((social) => (
              <button
                key={social.name}
                onClick={() => { social.action(); setShareOpen(false); }}
                className="size-11 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-all group/icon border border-black/5 dark:border-white/10 active:scale-95"
              >
                <social.icon className={cn("size-6 group-hover/icon:scale-110 transition-transform", social.color)} />
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              safeCopyToClipboard(window.location.href);
              setShareOpen(false);
            }}
            className="flex items-center gap-3 p-3.5 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all font-bold text-slate-800 dark:text-white border-t border-black/5 dark:border-white/5 group"
          >
            <div className="size-8 rounded-lg bg-black/5 dark:bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              <Copy className="size-4 opacity-50 group-hover:opacity-100" />
            </div>
            {isAr ? 'نسخ الرابط' : 'Copy Link'}
          </button>
        </PopoverContent>
      </Popover>

      <div className="h-4 w-px bg-white/10 mx-1" />

      {/* 5. Edit on GitHub */}
      <a
        href={githubUrl}
        target="_blank"
        rel="noreferrer noopener"
        className={cn(
          buttonVariants({
            color: 'secondary',
            size: 'sm',
            className: 'gap-2.5 glass-modern hover:border-black/10 dark:hover:border-white/20 transition-all duration-300 rounded-xl px-4 h-10',
          }),
        )}
      >
        <svg className="size-4 fill-black/80 dark:fill-white/80" role="img" viewBox="0 0 24 24">
          <title>GitHub</title>
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
        <span className="font-bold tracking-tight">{translations.editOnGithub}</span>
      </a>
    </>
  );
}
