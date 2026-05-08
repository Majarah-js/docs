"use client";

import Link from "next/link";
import { use } from "react";
import { Layers, ArrowRight } from "lucide-react";

type Props = { params: Promise<{ lang: string }> };

type Lang = "en" | "ar";

const COPY: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    sections: { title: string; body: string }[];
    backHome: string;
    backDocs: string;
  }
> = {
  en: {
    title: "Privacy Policy",
    subtitle:
      "This page describes how this website may handle data. If you host Madar yourself, your setup may differ.",
    sections: [
      {
        title: "Information we may process",
        body:
          "Like most websites, the hosting provider and server software may log basic technical data (e.g., IP address, user agent, timestamps) for security and reliability.",
      },
      {
        title: "Cookies",
        body:
          "The docs site may use essential cookies (for example, UI preferences). We do not intentionally use cookies to build advertising profiles.",
      },
      {
        title: "Third‑party links",
        body:
          "Links to GitHub or other external sites are governed by their own privacy policies.",
      },
    ],
    backHome: "Back to Home",
    backDocs: "Go to Docs",
  },
  ar: {
    title: "سياسة الخصوصية",
    subtitle:
      "توضح هذه الصفحة كيفية تعامل هذا الموقع مع البيانات. إذا كنت تستضيف مدار بنفسك فقد تختلف إعداداتك.",
    sections: [
      {
        title: "بيانات قد تتم معالجتها",
        body:
          "مثل أغلب المواقع، قد يقوم مزوّد الاستضافة وبرامج الخادم بتسجيل بيانات تقنية أساسية (مثل عنوان IP، نوع المتصفح، التوقيت) لأغراض الأمان والموثوقية.",
      },
      {
        title: "ملفات تعريف الارتباط (Cookies)",
        body:
          "قد يستخدم موقع التوثيق ملفات تعريف ارتباط ضرورية (مثل تفضيلات الواجهة). لا نستخدمها عمدًا لإنشاء ملفات إعلانية.",
      },
      {
        title: "روابط خارجية",
        body:
          "الروابط إلى GitHub أو مواقع أخرى تخضع لسياسات الخصوصية الخاصة بها.",
      },
    ],
    backHome: "العودة للرئيسية",
    backDocs: "الذهاب للتوثيق",
  },
};

export default function PrivacyPage({ params }: Props) {
  const { lang } = use(params);
  const currentLang: Lang = lang === "ar" ? "ar" : "en";
  const t = COPY[currentLang];
  const dir = currentLang === "ar" ? "rtl" : "ltr";
  const homeHref = `/${currentLang}`;
  const docsHref = currentLang === "ar" ? "/ar/docs" : "/docs";

  const arrowClass =
    currentLang === "ar"
      ? "mr-2 h-5 w-5 rotate-180"
      : "ml-2 h-5 w-5";

  return (
    <div
      className="bg-slate-50 text-slate-900 dark:bg-[#030303] dark:text-slate-100 font-sans min-h-screen antialiased selection:bg-primary/30 overflow-x-hidden"
      dir={dir}
      lang={currentLang}
    >
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <header className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/60 backdrop-blur-xl px-6 md:px-10 py-4">
        <div className="max-w-[1300px] mx-auto flex items-center justify-between gap-4">
          <Link href={homeHref} className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-slate-900 dark:bg-primary text-white shadow-lg shadow-slate-900/20 dark:shadow-primary/20">
              <Layers className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {currentLang === "ar" ? "مدار" : "Madar"}
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href={docsHref}
              className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-primary hover:bg-slate-800 dark:hover:bg-primary/90 text-sm font-bold text-white transition-all shadow-lg shadow-slate-900/25 dark:shadow-primary/25 border border-slate-800 dark:border-primary/50 flex items-center gap-2 active:scale-95"
            >
              {t.backDocs}
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[900px] mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 bg-gradient-to-b from-slate-900 to-slate-600 dark:from-white dark:to-white/60 bg-clip-text text-transparent py-2 overflow-visible leading-normal">
          {t.title}
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-medium leading-relaxed mb-12">
          {t.subtitle}
        </p>

        <div className="space-y-8">
          {t.sections.map((s) => (
            <section
              key={s.title}
              className="rounded-3xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] p-6 md:p-8"
            >
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {s.title}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href={homeHref}
            className="inline-flex items-center justify-center rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 px-7 py-3.5 text-base font-bold text-slate-900 dark:text-white transition-all hover:bg-black/10 dark:hover:bg-white/10 hover:border-black/20 dark:hover:border-white/20 active:scale-95"
          >
            {t.backHome}
            <ArrowRight className={arrowClass} />
          </Link>
        </div>
      </main>
    </div>
  );
}

