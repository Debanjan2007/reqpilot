
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function FeatureCard({
    children,
    className,
    delay = 0,
}: FeatureCardProps) {
    const reducedMotion = useReducedMotion();

    return (
        <motion.article
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: reducedMotion ? 0 : 0.4,
                delay: reducedMotion ? 0 : delay,
                ease: "easeOut",
            }}
            className={cn(
                "group relative isolate overflow-hidden",
                "rounded-xl border border-border",
                "bg-gradient-surface shadow-card",
                "p-6 sm:p-8",
                "transition-[border-color,box-shadow] duration-300",
                "hover:border-border-highlight",
                "hover:shadow-glow",
                className
            )}
        >
            {/* Ambient hover lighting */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -right-20 -top-20 -z-10
                    size-64 rounded-full
                    bg-brand-400/5 blur-[80px]
                    opacity-0 transition-opacity duration-500
                    group-hover:opacity-100
                "
            />

            {children}
        </motion.article>
    );
}
