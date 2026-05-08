import Link from "next/link";
import { cn } from "@/lib/cn";
import * as LucideIcons from "lucide-react";

interface CardProps {
    href?: string;
    title: string;
    description?: string;
    icon?: React.ReactNode | string;
    children?: React.ReactNode;
    className?: string;
}

export function Card({ href, title, description, icon, children, className }: CardProps) {
    // Handle icon as string (icon name from lucide-react)
    // Convert kebab-case to PascalCase (e.g., "settings-2" -> "Settings2")
    const getIconComponent = (iconName: string) => {
        const pascalCase = iconName
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join('');
        return (LucideIcons as any)[pascalCase];
    };
    
    const IconComponent = typeof icon === 'string' ? getIconComponent(icon) : null;
    
    const iconElement = typeof icon === 'string' && IconComponent 
        ? <IconComponent className="size-full" />
        : icon;

    const Content = (
        <div className={cn(
            "group relative p-8 rounded-[2rem] glass-modern border-white/5 dark:border-white/10 noise-panel flex flex-col items-start h-full no-underline transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 overflow-hidden",
            className
        )}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {iconElement && (
                <div className="mb-6 inline-flex size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 ring-1 ring-primary/20 shadow-lg shadow-primary/5">
                    <div className="size-7 [&_svg]:size-full">
                        {iconElement}
                    </div>
                </div>
            )}
            <h3 className="text-xl font-black mb-3 text-fd-foreground group-hover:text-primary transition-colors tracking-tight">
                {title}
            </h3>
            {description && (
                <p className="text-fd-muted-foreground text-base leading-relaxed mb-6 font-medium opacity-80">
                    {description}
                </p>
            )}
            {children}

            <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary ring-1 ring-primary/20 backdrop-blur-sm group-hover:bg-primary group-hover:text-white transition-all">
                    <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </div>
            </div>
        </div>
    );

    return href ? (
        <Link href={href} className="block no-underline h-full">
            {Content}
        </Link>
    ) : Content;
}

export function Cards({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 my-8", className)}>
            {children}
        </div>
    );
}

export function CardGroup({ children, cols, className }: { children: React.ReactNode, cols?: number, className?: string }) {
    const gridCols = cols === 2 
        ? "md:grid-cols-2" 
        : cols === 3 
        ? "md:grid-cols-3" 
        : cols === 4
        ? "md:grid-cols-4"
        : "md:grid-cols-2";
    
    return (
        <div className={cn("grid grid-cols-1", gridCols, "gap-4 my-8", className)}>
            {children}
        </div>
    );
}

