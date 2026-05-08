"use client";

import Link from "next/link";
import { use } from "react";
import type { ElementType } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Braces, Github, Layers3, Rocket, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

type Props = { params: Promise<{ lang: string }> };
type Lang = "en" | "ar";

type Feature = {
  icon: ElementType;
  title: string;
  description: string;
};

const COPY = {
  en: {
    brand: "Majarah",
    badge: "TypeScript + Bun.js Framework",
    title: "Modern backend framework.\nSimple by default.",
    description:
      "Build fast, strongly-typed APIs with a clean developer experience. Majarah runs on Bun and keeps your app architecture clear as it grows.",
    ctaPrimary: "Start with docs",
    ctaSecondary: "Quick start",
    featuresTitle: "Everything you need, without the noise",
    features: [
      {
        icon: Braces,
        title: "TypeScript first",
        description: "Strict types from route definitions to responses for safer refactoring and clearer APIs.",
      },
      {
        icon: Rocket,
        title: "Optimized for Bun",
        description: "Fast startup and efficient request handling powered by Bun runtime performance.",
      },
      {
        icon: Layers3,
        title: "Composable core",
        description: "Routes, context, lifecycle hooks, and plugins designed for maintainable backend systems.",
      },
      {
        icon: ShieldCheck,
        title: "Production-ready",
        description: "Predictable structure and a workflow that scales cleanly from prototypes to real products.",
      },
    ] as Feature[],
    codeTitle: "Minimal setup",
    finalTitle: "Ship cleaner APIs with Majarah",
    finalDesc: "Start in minutes with Bun and TypeScript, then grow with confidence.",
    github: "GitHub",
    docs: "Documentation",
    footer: "Majarah. MIT License.",
  },
  ar: {
    brand: "مجرة",
    badge: "إطار TypeScript + Bun.js",
    title: "إطار Backend حديث.\nبسيط من البداية.",
    description:
      "ابنِ واجهات API سريعة وقوية بأنواع TypeScript واضحة. مجرة يعمل على Bun ويحافظ على نظافة البنية مع نمو التطبيق.",
    ctaPrimary: "ابدأ من التوثيق",
    ctaSecondary: "البدء السريع",
    featuresTitle: "كل ما تحتاجه بدون تعقيد",
    features: [
      {
        icon: Braces,
        title: "TypeScript أولاً",
        description: "تعريفات صارمة من المسارات حتى الاستجابة لكتابة أكواد أوضح وإعادة هيكلة أكثر أماناً.",
      },
      {
        icon: Rocket,
        title: "مصمم لـ Bun",
        description: "بدء سريع وأداء ممتاز في معالجة الطلبات بفضل بيئة تشغيل Bun الحديثة.",
      },
      {
        icon: Layers3,
        title: "نواة قابلة للتركيب",
        description: "مسارات وسياق وHooks وPlugins بشكل منظم لتطبيقات Backend قابلة للصيانة.",
      },
      {
        icon: ShieldCheck,
        title: "جاهز للإنتاج",
        description: "هيكل واضح وتجربة تطوير مستقرة تتوسع من مشروع صغير إلى منتج فعلي.",
      },
    ] as Feature[],
    codeTitle: "إعداد بسيط",
    finalTitle: "ابنِ API أنظف مع مجرة",
    finalDesc: "ابدأ خلال دقائق باستخدام Bun وTypeScript ثم توسع بثقة.",
    github: "GitHub",
    docs: "التوثيق",
    footer: "مجرة. رخصة MIT.",
  },
} as const;

export default function HomePage({ params }: Props) {
  const { lang } = use(params);
  const currentLang: Lang = lang === "ar" ? "ar" : "en";
  const t = COPY[currentLang];
  const dir = currentLang === "ar" ? "rtl" : "ltr";
  const docsHref = currentLang === "ar" ? "/ar/docs" : "/docs";
  const quickStartHref = currentLang === "ar" ? "/ar/docs/getting-started/quick-start" : "/docs/getting-started/quick-start";
  const langSwitchHref = currentLang === "ar" ? "/en" : "/ar";
  const langSwitchLabel = currentLang === "ar" ? "English" : "العربية";
  const githubRepoHref = "https://github.com/HassanKerdash/majarah";
  const backgroundDots = [
    { left: "12%", top: "18%", delay: 0, duration: 7 },
    { left: "78%", top: "22%", delay: 1.2, duration: 8 },
    { left: "24%", top: "62%", delay: 2.1, duration: 9 },
    { left: "68%", top: "70%", delay: 0.8, duration: 7.5 },
    { left: "48%", top: "36%", delay: 1.7, duration: 8.5 },
    { left: "86%", top: "54%", delay: 2.4, duration: 9.2 },
  ] as const;
  const slideUp = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.45 },
  } as const;

  return (
    <div dir={dir} lang={currentLang} className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ backgroundPosition: ["0px 0px", "120px 120px"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-[0.25] dark:opacity-[0.2] bg-[linear-gradient(to_right,rgba(51,65,85,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(51,65,85,0.1)_1px,transparent_1px)] bg-size-[42px_42px]"
        />
        <div className="absolute inset-0 opacity-[0.3] dark:opacity-[0.22] bg-[radial-gradient(circle,rgba(99,102,241,0.22)_1px,transparent_1.2px)] bg-size-[20px_20px]" />
        <motion.div
          animate={{ opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-radial-[at_30%_20%] from-primary/15 via-transparent to-transparent"
        />
        <motion.div
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute inset-0 bg-radial-[at_75%_30%] from-sky-400/20 via-transparent to-transparent"
        />
        <motion.div
          animate={{ x: [0, 16, 0], y: [0, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-32 -top-40 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -14, 0], y: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-32 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl"
        />
        {backgroundDots.map((dot, index) => (
          <motion.span
            key={`${dot.left}-${dot.top}-${index}`}
            style={{ left: dot.left, top: dot.top }}
            animate={{ y: [0, -12, 0], opacity: [0.15, 0.45, 0.15], scale: [1, 1.2, 1] }}
            transition={{
              duration: dot.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: dot.delay,
            }}
            className="absolute h-1.5 w-1.5 rounded-full bg-primary/60 blur-[1px]"
          />
        ))}
      </div>

      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <Link href={`/${currentLang}`} className="text-lg font-extrabold tracking-tight">
            {t.brand}
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={langSwitchHref}
              className="rounded-xl border border-black/10 px-3 py-1.5 text-sm font-semibold hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              {langSwitchLabel}
            </Link>
            <a
              href={githubRepoHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-3 py-1.5 text-sm font-semibold hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              <Github className="h-4 w-4" />
              {t.github}
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 sm:pt-20">
        <section className="text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
          >
            {t.badge}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mx-auto mt-6 max-w-4xl whitespace-pre-line text-4xl font-black leading-tight sm:text-6xl"
          >
            {t.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mx-auto mt-5 max-w-3xl text-base text-slate-600 dark:text-slate-300 sm:text-lg"
          >
            {t.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
              href={docsHref}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              {t.ctaPrimary}
              <ArrowRight className={currentLang === "ar" ? "mr-2 h-4 w-4 rotate-180" : "ml-2 h-4 w-4"} />
            </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
              href={quickStartHref}
              className="inline-flex items-center justify-center rounded-xl border border-black/10 px-6 py-3 text-sm font-bold transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
            >
              {t.ctaSecondary}
            </Link>
            </motion.div>
          </motion.div>
        </section>

        <motion.section
          {...slideUp}
          className="mt-16 rounded-2xl border border-black/10 bg-white p-5 dark:border-white/15 dark:bg-slate-900"
        >
          <div className="mb-4 text-sm font-semibold text-slate-500">{t.codeTitle}</div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              <span className="ms-3 text-xs text-slate-400">src/index.ts</span>
            </div>
            <pre dir="ltr" className="overflow-x-auto p-4 text-sm leading-7 font-mono">
              <code className="text-slate-200">
                <span className="text-fuchsia-400">import</span>{" "}
                <span className="text-cyan-300">Majarah</span>{" "}
                <span className="text-fuchsia-400">from</span>{" "}
                <span className="text-emerald-300">"majarah"</span>;
                {"\n\n"}
                <span className="text-fuchsia-400">const</span>{" "}
                <span className="text-sky-300">app</span>{" "}
                <span className="text-slate-200">=</span>{" "}
                <span className="text-fuchsia-400">new</span>{" "}
                <span className="text-cyan-300">Majarah</span>()
                {"\n  "}.<span className="text-yellow-300">get</span>(
                <span className="text-emerald-300">"/"</span>,{" "}
                <span className="text-slate-300">{"() => "}</span>
                <span className="text-emerald-300">"Hello from Majarah"</span>)
                {"\n  "}.<span className="text-yellow-300">listen</span>(
                <span className="text-orange-300">3000</span>);
                {"\n\n"}
                <span className="text-sky-300">console</span>.<span className="text-yellow-300">log</span>(
                <span className="text-emerald-300">{"`Server running on ${app.server?.port ?? 3000}`"}</span>);
              </code>
            </pre>
          </div>
        </motion.section>

        <section className="mt-16">
          <motion.h2 {...slideUp} className="text-center text-2xl font-extrabold sm:text-3xl">
            {t.featuresTitle}
          </motion.h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.features.map((feature, idx) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-black/10 bg-white p-5 transition hover:border-primary/40 dark:border-white/15 dark:bg-slate-900"
              >
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-2 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <motion.section
          {...slideUp}
          className="mt-16 rounded-3xl border border-primary/20 bg-linear-to-br from-primary/10 via-white to-sky-100 p-8 text-center dark:from-primary/15 dark:via-slate-900 dark:to-slate-900"
        >
          <h2 className="text-3xl font-black sm:text-4xl">{t.finalTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-700 dark:text-slate-300">{t.finalDesc}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href={docsHref}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
              >
                {t.docs}
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <a
                href={githubRepoHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-white/70 px-6 py-3 text-sm font-bold transition hover:bg-white dark:border-white/15 dark:bg-slate-800/60 dark:hover:bg-slate-800"
              >
                <Github className="h-4 w-4" />
                {t.github}
              </a>
            </motion.div>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-black/10 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
        © {new Date().getFullYear()} {t.footer}
      </footer>
    </div>
  );
}
