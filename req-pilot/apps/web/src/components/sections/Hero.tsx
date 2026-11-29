
"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { AsciiBackground } from "@/components/ui/ascii-background";
import { Badge } from "@/components/ui/badge";

export function Hero() {
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="about"
            aria-labelledby="hero-title"
            className="
                relative isolate
                w-full max-w-6xl mx-auto
                overflow-hidden
                min-h-[32rem]
                flex items-center justify-center
            "
        >
            {/* ASCII Background */}
            <div
                aria-hidden="true"
                className="absolute inset-0 z-0 opacity-50"
            >
                <AsciiBackground
                    className="z-0"
                    characters=" .:;+*01#"
                    fontSize={11}
                    speed={0.8}
                    opacity={0.4}
                    mouseRadius={130}
                    clearing={0.5}
                    hoverColor="#86efac"
                    fps={30}
                />
            </div>

            {/* Background fade */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute inset-0 z-10
                    bg-linear-to-t
                    from-background
                    via-transparent
                    to-transparent
                "
            />

            {/* Hero Content */}
            <motion.div
                initial={
                    reduceMotion
                        ? false
                        : { opacity: 4, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    ease: "easeOut",
                }}
                className="
                    relative z-20
                    pointer-events-none
                    flex flex-col items-center
                    text-center
                    w-full
                    px-4 sm:px-6
                    py-20
                    gap-6
                "
            >
                {/* Development Status */}
                <Badge
                    variant="outline"
                    className="
                        rounded-full
                        border-success/25
                        bg-success/5
                        text-success
                        px-3 py-1.5
                        gap-2
                        text-[10px] sm:text-xs
                        font-medium
                        backdrop-blur-md
                    "
                >
                    <span className="relative flex size-2.5">
                        <span className="relative flex size-2">
                            <span
                                className="
                                        absolute inline-flex
                                        h-full w-full
                                        animate-ping rounded-full
                                        bg-brand-300 opacity-50
                                        motion-reduce:animate-none
                                    "
                            />
                        </span>
                    </span>

                    V1.0.0 / IN DEVELOPMENT
                </Badge>

                {/* Product Headline */}
                <h1
                    id="hero-title"
                    className="
                        text-gradient
                        text-4xl sm:text-5xl lg:text-7xl
                        font-bold
                        tracking-tighter
                        leading-tight
                    "
                >
                    Your APIs. Your control.
                </h1>

                {/* Product Description */}
                <p
                    className="
                        max-w-2xl
                        text-sm sm:text-base
                        text-muted-foreground
                        leading-relaxed
                    "
                >
                    A local-first desktop API client.
                    Built for developers who want simplicity
                    without sacrificing control.
                </p>

                {/* Download CTA */}
                <Link
                    href="/#download"
                    className="
                        pointer-events-auto
                        glossy-button
                        inline-flex items-center justify-center
                        gap-2 rounded-lg
                        px-5 py-3
                        text-sm font-semibold
                    "
                >
                    Explore downloads

                    <ArrowDown className="size-4" />
                </Link>

                {/* Supported Platforms */}
                <p className="text-xs text-muted-foreground">
                    Windows / Linux / macOS
                </p>
            </motion.div>
        </section>
    );
}
