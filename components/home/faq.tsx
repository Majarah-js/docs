'use client';

import { useState } from 'react';
import { ChevronRight, Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';

// Fallback if cn doesn't exist
function classNames(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(' ');
}

interface FAQItem {
    question: string;
    answer: string;
}

export function FAQAccordion({ items, isAr }: { items: FAQItem[]; isAr: boolean }) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="max-w-3xl mx-auto grid gap-4">
            {items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                    <div
                        key={idx}
                        className={classNames(
                            "group rounded-3xl border border-white/5 bg-fd-card/10 overflow-hidden transition-all duration-300 cursor-pointer",
                            isOpen ? "bg-fd-card/30 border-blue-500/20 shadow-lg shadow-blue-500/5" : "hover:bg-fd-card/20 hover:border-white/10"
                        )}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                        <button className="w-full flex items-center justify-between p-6 md:p-8 text-start focus:outline-none">
                            <span className={classNames(
                                "text-lg md:text-xl font-bold transition-colors duration-300",
                                isOpen ? "text-blue-400" : "text-fd-foreground group-hover:text-fd-foreground/90"
                            )}>
                                {item.question}
                            </span>
                            <span className={classNames(
                                "flex items-center justify-center size-10 rounded-full border border-white/5 bg-white/5 transition-all duration-300 group-hover:bg-white/10",
                                isOpen ? "bg-blue-500/10 border-blue-500/20 rotate-180" : ""
                            )}>
                                <ChevronRight className={classNames(
                                    "size-5 transition-transform duration-300",
                                    isOpen ? "text-blue-400" : "text-fd-muted-foreground"
                                )} />
                            </span>
                        </button>
                        <div
                            className={classNames(
                                "grid transition-[grid-template-rows] duration-300 ease-out",
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            )}
                        >
                            <div className="overflow-hidden">
                                <div className="p-6 md:p-8 pt-0 text-fd-muted-foreground text-lg leading-relaxed">
                                    {item.answer}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
