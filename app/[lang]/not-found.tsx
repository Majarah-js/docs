'use client';

import Link from 'next/link';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { Home, ArrowLeft } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function NotFound() {
    const params = useParams();
    const isAr = params?.lang === 'ar';

    return (
        <main className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden noise-panel bg-[#020205]">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute inset-0 bg-grid opacity-[0.03]" />
            </div>

            <div className={`container relative z-10 px-6 text-center ${isAr ? 'rtl' : 'ltr'}`} dir={isAr ? 'rtl' : 'ltr'}>
                <div className="mb-8 inline-flex items-center justify-center size-24 rounded-3xl bg-white/5 border border-white/10 glass-modern shadow-2xl">
                    <span className="text-5xl font-black text-white">404</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
                    {isAr ? 'الصفحة غير موجودة' : 'Page Not Found'}
                </h1>

                <p className="text-xl text-fd-muted-foreground max-w-lg mx-auto mb-12 font-medium leading-relaxed opacity-80">
                    {isAr
                        ? 'عذراً! يبدو أن الصفحة التي تبحث عنها قد انتقلت إلى بُعد آخر أو أنها لم تكن موجودة من الأساس.'
                        : 'Oops! It seems like the page you are looking for has been moved to another dimension.'}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href={isAr ? '/ar' : '/en'}
                        className={cn(
                            buttonVariants({ className: 'rounded-2xl py-6 px-10 text-lg font-bold gap-2 bg-blue-600 hover:bg-blue-500 text-white border-0 shadow-[0_0_20px_rgba(37,99,235,0.3)]' })
                        )}
                    >
                        <Home className="size-5" />
                        {isAr ? 'العودة للرئيسية' : 'Back to Home'}
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className={cn(
                            buttonVariants({ variant: 'outline', className: 'rounded-2xl py-6 px-10 text-lg font-bold gap-2 glass-modern border-white/10 text-white hover:bg-white/5' })
                        )}
                    >
                        <ArrowLeft className={`size-5 ${isAr ? 'rotate-180' : ''}`} />
                        {isAr ? 'رجوع' : 'Go Back'}
                    </button>
                </div>
            </div>

            {/* Global Ambient Glows */}
            <div className="fixed top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] z-[-1] animate-pulse" />
            <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] z-[-1] animate-pulse-slow" />
        </main>
    );
}
