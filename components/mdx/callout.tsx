import { cn } from "@/lib/cn";
import { AlertCircle, AlertTriangle, CheckCircle, Info, Lightbulb, XCircle } from "lucide-react";

interface CalloutProps {
    type?: "default" | "info" | "tip" | "warning" | "error" | "success";
    title?: string;
    children: React.ReactNode;
    className?: string;
}

const icons = {
    default: Info,
    info: Info,
    tip: Lightbulb,
    warning: AlertTriangle,
    warn: AlertTriangle,
    error: XCircle,
    success: CheckCircle,
};

const styles = {
    default: "bg-blue-500/10 border-blue-500/20 text-blue-400 dark:text-blue-300",
    info: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 dark:text-cyan-300",
    tip: "bg-violet-500/10 border-violet-500/20 text-violet-400 dark:text-violet-300",
    warning: "bg-amber-500/10 border-amber-500/20 text-amber-400 dark:text-amber-300",
    warn: "bg-amber-500/10 border-amber-500/20 text-amber-400 dark:text-amber-300",
    error: "bg-red-500/10 border-red-500/20 text-red-400 dark:text-red-300",
    success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 dark:text-emerald-300",
};

export function Callout({ type = "default", title, children, className }: CalloutProps) {
    const Icon = icons[type] ?? icons.default;

    return (
        <div className={cn(
            "my-8 rounded-2xl border px-5 py-4 glass-modern noise-panel transition-all duration-300 hover:shadow-xl dark:hover:shadow-white/[0.01]",
            styles[type],
            className
        )}>
            <div className="flex items-start gap-3">
                <div className="mt-1 h-8 w-8 rounded-lg bg-current/10 flex items-center justify-center shrink-0 border border-current/20 shadow-lg">
                    <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                    {title && <h3 className="text-base font-semibold mb-1 tracking-tight text-white !mt-0 leading-6">{title}</h3>}
                    <div className="text-[15px] leading-[1.7] font-medium text-white/80 [&>p]:!my-0">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

