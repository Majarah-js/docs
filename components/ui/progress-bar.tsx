'use client';

import { useScroll, useSpring, motion } from 'framer-motion';

export function ProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 origin-left z-[100] shadow-[0_4px_12px_rgba(37,99,235,0.4)]"
            style={{ scaleX }}
        />
    );
}
