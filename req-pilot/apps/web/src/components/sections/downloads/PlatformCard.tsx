
"use client";

import { Download, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import type { PlatformDownload } from "@/constants/platform"

interface PlatformCardProps {
    platform: PlatformDownload;
    index: number;
}

export function PlatformCard({
    platform,
    index,
}: PlatformCardProps) {
    const reducedMotion = useReducedMotion();

    const PlatformIcon = platform.icon;

    const isAvailable = Boolean(platform.downloadUrl);

    return (
        <motion.article
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 20 }
            }
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.15,
            }}
            transition={{
                duration: reducedMotion ? 0 : 0.4,
                delay: reducedMotion ? 0 : index * 0.1,
                ease: "easeOut",
            }}
            className="
                group relative isolate
                flex h-full flex-col
                overflow-hidden rounded-xl
                border border-border
                bg-gradient-surface
                shadow-card
                p-6 sm:p-8
                transition-[border-color,box-shadow]
                duration-300
                hover:border-brand-300/25
                hover:shadow-glow
            "
        >
            {/* Ambient hover lighting */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -right-16 -top-16 -z-10
                    size-48 rounded-full
                    bg-brand-400/10
                    blur-[70px]
                    opacity-0
                    transition-opacity duration-500
                    group-hover:opacity-100
                "
            />

            {/* Platform icon */}
            <div
                className="
                    mb-6 flex size-16
                    items-center justify-center
                    rounded-xl
                    border border-border
                    bg-surface
                    transition-colors duration-300
                    group-hover:border-brand-300/20
                "
            >
                <PlatformIcon
                    aria-hidden="true"
                    className="
                        size-8 text-foreground
                        transition-transform duration-300
                        group-hover:scale-110
                        motion-reduce:transform-none
                    "
                />
            </div>

            {/* Platform information */}
            <h3 className="text-2xl font-semibold tracking-tight">
                {platform.name}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
                {platform.description}
            </p>

            {/* Package formats */}
            <div className="mb-8 mt-5 flex flex-wrap gap-2">
                {platform.formats.map(function (format) {
                    return (
                        <Badge
                            key={format}
                            variant="outline"
                            className="
                                rounded-md
                                border-border
                                bg-surface/60
                                px-2.5 py-1
                                text-xs
                                font-normal
                                text-muted-foreground
                            "
                        >
                            {format}
                        </Badge>
                    );
                })}
            </div>

            {/* Download action */}
            <div className="mt-auto">
                {isAvailable && platform.downloadUrl ? (
                    <a
                        href={platform.downloadUrl}
                        className="
                            glossy-button
                            flex h-10 w-full
                            items-center justify-center
                            gap-2 rounded-md
                            text-sm font-medium
                        "
                    >
                        <Download className="size-4" />

                        Download

                        <ArrowUpRight className="size-3.5" />
                    </a>
                ) : (
                    <Button
                        variant="outline"
                        disabled
                        className="
                            h-10 w-full
                            gap-2 border-border
                            bg-surface/50
                            text-muted-foreground
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >
                        <Download className="size-4" />

                        Coming soon
                    </Button>
                )}
            </div>
        </motion.article>
    );
}
