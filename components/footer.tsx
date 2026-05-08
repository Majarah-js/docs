import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import { Github, Twitter, Linkedin, Heart, ChevronRight } from 'lucide-react';

export function Footer({ lang }: { lang: 'en' | 'ar' }) {
    const isAr = lang === 'ar';

    return (
        <footer className="relative border-t border-white/5 bg-[#020205] pt-24 pb-12 overflow-hidden noise-panel">
            {/* Immersive Background elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-20" />
                <div className="absolute bottom-0 left-1/4 w-1/2 h-1/2 bg-blue-600/5 rounded-full blur-[120px]" />
                <div className="absolute top-1/4 right-0 w-1/3 h-1/3 bg-purple-600/5 rounded-full blur-[100px]" />
                <div className="absolute inset-0 bg-grid opacity-[0.03]" />
            </div>

            <div className="container px-6 mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
                    {/* Brand Column */}
                    <div className="md:col-span-6 lg:col-span-5">
                        <Link href={`/${lang}`} className="group flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity">
                            <div className="size-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-xl shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                                {isAr ? siteConfig.name.ar[0] : siteConfig.name.en[0]}
                            </div>
                            <span className="text-3xl font-black tracking-tighter text-white">
                                {isAr ? siteConfig.name.ar : siteConfig.name.en}
                            </span>
                        </Link>
                        <p className="text-fd-muted-foreground text-xl leading-relaxed mb-10 max-w-md font-medium">
                            {isAr ? siteConfig.description.ar : siteConfig.description.en}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            {[
                                { icon: Github, href: siteConfig.footer.socials.github, label: 'GitHub' },
                                { icon: Twitter, href: siteConfig.footer.socials.twitter, label: 'Twitter' },
                                { icon: Linkedin, href: siteConfig.footer.socials.linkedin, label: 'LinkedIn' }
                            ].map((social, idx) => (
                                <Link
                                    key={idx}
                                    href={social.href}
                                    className="px-5 py-3 rounded-2xl glass-modern border-white/5 hover:border-blue-500/30 hover:bg-white/5 transition-all duration-500 flex items-center gap-3 text-white/50 hover:text-white group/soc"
                                    target="_blank"
                                >
                                    <social.icon className="size-5 transition-transform group-hover/soc:scale-110" />
                                    <span className="text-sm font-bold tracking-wide uppercase">{social.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Resources Column */}
                    <div className="md:col-span-3 lg:col-span-3 lg:col-start-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-blue-500 mb-10">
                            {isAr ? 'روابط هامة' : 'Resources'}
                        </h3>
                        <ul className="space-y-6">
                            {siteConfig.footer.links.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={link.href.startsWith('/docs') ? `/${lang}${link.href}` : link.href}
                                        className="text-lg font-bold text-fd-muted-foreground hover:text-white transition-all flex items-center gap-3 group/link"
                                    >
                                        <div className="size-1.5 rounded-full bg-blue-600 scale-0 group-hover/link:scale-100 transition-transform" />
                                        {isAr ? link.label.ar : link.label.en}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Community/CTA Column */}
                    <div className="md:col-span-3 lg:col-span-2">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-cyan-500 mb-10">
                            {isAr ? 'المجتمع' : 'Community'}
                        </h3>
                        <div className="glass-modern p-6 rounded-3xl border-white/5 bg-white/0">
                            <p className="text-sm font-bold text-white mb-4">
                                {isAr ? 'انضم إلى مطورينا' : 'Join our developers'}
                            </p>
                            <Link href={siteConfig.footer.socials.github} target="_blank" className="inline-flex items-center gap-2 text-xs font-black text-blue-400 hover:text-blue-300 transition-colors uppercase">
                                {isAr ? 'ساهم الآن' : 'Contribute Now'}
                                <ChevronRight className={`size-4 ${isAr ? 'rotate-180' : ''}`} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-6 text-sm font-bold text-fd-muted-foreground/60">
                        <p>© {new Date().getFullYear()} {isAr ? siteConfig.name.ar : siteConfig.name.en}</p>
                        <span className="hidden md:block">•</span>
                        <p className="tracking-wide uppercase text-[10px]">{isAr ? 'صُنع بكل حب للمستقبل' : 'Crafted with love for the future'}</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3 px-6 py-3 rounded-2xl glass-modern bg-white/5 border border-white/5 group transition-all hover:border-red-500/20">
                            <span className="text-xs font-black uppercase text-fd-muted-foreground/80">{isAr ? 'بكل شغف في' : 'Made with passion in'}</span>
                            <div className="flex items-center gap-2">
                                <Heart className="size-4 text-red-500 fill-red-500 animate-pulse group-hover:scale-125 transition-transform" />
                                <span className="font-bold text-white">{isAr ? 'مصر' : 'Egypt'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
