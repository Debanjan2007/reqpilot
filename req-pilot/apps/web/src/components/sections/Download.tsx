
"use client";

import { motion, useReducedMotion } from "motion/react";

import {
    ArrowUpRight,
    ShieldCheck,
    HardDrive,
} from "lucide-react";

import { GithubIcon } from "@/components/icons/mdi-github";
import { Badge } from "@/components/ui/badge";

import { platforms } from "@/constants/platform";
import { PlatformCard } from "./downloads/PlatformCard";
import type { PlatformDownload } from "@/constants/platform"

const githubUrl =
    process.env.NEXT_PUBLIC_GITHUB_URL ||
    "https://github.com/Debanjan2007/reqpilot";

export function Download() {
    const reducedMotion = useReducedMotion();

    return (
        <section
            id="download"
            aria-labelledby="download-title"
            className="
                relative isolate
                mx-auto w-full max-w-6xl
                scroll-mt-24
                overflow-hidden
                px-4 sm:px-6 xl:px-0
                py-20 sm:py-28
            "
        >
            {/* Ambient background glow */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    left-1/2 top-1/2 -z-10
                    h-72 w-3/4
                    -translate-x-1/2
                    -translate-y-1/2
                    rounded-full
                    bg-brand-500/5
                    blur-[120px]
                "
            />

            {/* Section heading */}
            <motion.div
                initial={
                    reducedMotion
                        ? false
                        : { opacity: 0, y: 16 }
                }
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    ease: "easeOut",
                }}
                className="
                    mx-auto mb-12 flex max-w-3xl
                    flex-col items-center
                    gap-5 text-center
                "
            >
                <span
                    className="
                        text-xs font-medium
                        tracking-widest
                        text-brand-300
                    "
                >
                    03 / DOWNLOADS
                </span>

                <h2
                    id="download-title"
                    className="
                        text-gradient
                        text-3xl font-semibold
                        tracking-tighter
                        sm:text-4xl lg:text-5xl
                    "
                >
                    Made for your desktop.
                </h2>

                <p
                    className="
                        max-w-xl text-sm
                        leading-relaxed
                        text-muted-foreground
                        sm:text-base
                    "
                >
                    One workspace. Three platforms.
                    Get ReqPilot for your preferred operating
                    system when our first release arrives.
                </p>

                {/* Development status */}
                <Badge
                    variant="outline"
                    className="
                        gap-2 rounded-full
                        border-brand-300/20
                        bg-brand-300/5
                        px-3 py-1.5
                        text-[10px] sm:text-xs
                        text-brand-300
                    "
                >
                    <span className="relative flex size-2">
                        <span
                            className="
                                absolute inline-flex size-full
                                animate-ping rounded-full
                                bg-brand-300 opacity-50
                                motion-reduce:animate-none
                            "
                        />

                        <span
                            className="
                                relative inline-flex
                                size-2 rounded-full
                                bg-brand-300
                            "
                        />
                    </span>

                    FIRST RELEASE / COMING SOON
                </Badge>
            </motion.div>

            {/* Platform download cards */}
            <div
                className="
                    grid grid-cols-1
                    gap-4 sm:gap-5
                    md:grid-cols-3
                "
            >
                {platforms.map(function (platform : PlatformDownload, index : number) {
                    return (
                        <PlatformCard
                            key={platform.id}
                            platform={platform}
                            index={index}
                        />
                    );
                })}
            </div>

            {/* Supporting information */}
            <div
                className="
                    mt-10 flex flex-col
                    items-center gap-5
                    text-center
                "
            >
                <div
                    className="
                        flex flex-wrap items-center
                        justify-center gap-x-6 gap-y-3
                        text-xs text-muted-foreground
                    "
                >
                    <span className="flex items-center gap-2">
                        <HardDrive className="size-4 text-brand-300" />

                        Local-first
                    </span>

                    <span className="flex items-center gap-2">
                        <ShieldCheck className="size-4 text-brand-300" />

                        No mandatory cloud account
                    </span>
                </div>

                {/* GitHub CTA */}
                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        inline-flex items-center
                        gap-2 text-xs
                        text-muted-foreground
                        transition-colors duration-200
                        hover:text-brand-300
                    "
                >
                    <GithubIcon className="size-4" />

                    Follow development on GitHub

                    <ArrowUpRight className="size-3.5" />
                </a>
            </div>
        </section>
    );
}
