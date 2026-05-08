import type { ReactNode } from 'react';

export default async function Layout({
    params,
    children,
}: {
    params: Promise<{ lang: string }>;
    children: ReactNode;
}) {
    await params;
    return children;
}
