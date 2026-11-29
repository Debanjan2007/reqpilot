
"use client";

import { motion, useReducedMotion } from "motion/react";

import { WindowTitlebar } from "./preview/WindowTitlebar";
import { WorkspaceSidebar } from "./preview/WorkspaceSidebar";
import { RequestPanel } from "./preview/RequestPanel";
import { ResponsePanel } from "./preview/ResponsePanel";

export function AppPreview() {
    const reducedMotion = useReducedMotion();

    return (
        <section
            aria-label="ReqPilot application preview"
            className="
                relative isolate
                mx-auto w-full max-w-6xl
                px-4 sm:px-6 xl:px-0
                pb-20
            "
        >
            {/* Ambient illumination */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -inset-x-4 top-10 bottom-10
                    -z-10 rounded-full
                    bg-glow/10 blur-[100px]
                "
            />

            <motion.div
                initial={
                    reducedMotion
                        ? false
                        : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                    duration: reducedMotion ? 0 : 0.6,
                    ease: "easeOut",
                }}
            >
                {/* Application window */}
                <div
                    className="
                        relative overflow-hidden
                        rounded-xl
                        border border-border-highlight
                        bg-surface
                        shadow-window
                    "
                >
                    {/* Glossy top highlight */}
                    <div
                        aria-hidden="true"
                        className="
                            pointer-events-none
                            absolute inset-x-0 top-0 z-10
                            h-px bg-linear-to-r
                            from-transparent
                            via-white/40
                            to-transparent
                        "
                    />

                    <WindowTitlebar />

                    <div className="flex min-h-[480px]">
                        <WorkspaceSidebar />

                        <div className="min-w-0 flex-1">
                            <RequestPanel />

                            <ResponsePanel />
                        </div>
                    </div>

                    {/* Application status bar */}
                    <div
                        className="
                            flex items-center justify-between
                            gap-3 border-t border-border
                            bg-surface-secondary
                            px-4 py-2
                            text-[10px] text-muted-foreground
                        "
                    >
                        <div className="flex items-center gap-2">
                            <span className="size-1.5 rounded-full bg-success" />

                            Local workspace
                        </div>

                        <span>UTF-8 | JSON</span>
                    </div>
                </div>

                {/* Preview caption */}
                <div
                    className="
                        mt-4 flex flex-wrap
                        items-center justify-between gap-3
                        text-[10px] sm:text-xs
                        text-muted-foreground
                    "
                >
                    <span className="tracking-wider">
                        01 / THE WORKSPACE
                    </span>

                    <span>
                        Concept preview · Interface subject to change
                    </span>
                </div>
            </motion.div>
        </section>
    );
}
