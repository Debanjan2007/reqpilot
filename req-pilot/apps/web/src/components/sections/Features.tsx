
"use client";

import { motion, useReducedMotion } from "motion/react";

import { RequestFeature } from "./features/RequestFeature";
import { LocalFeature } from "./features/LocalFeature";
import { ResponseFeature } from "./features/ResponseFeature";

export function Features() {
    const reducedMotion = useReducedMotion();

    return (
        <section
            id="features"
            aria-labelledby="features-title"
            className="
                relative isolate
                mx-auto w-full max-w-6xl
                scroll-mt-24
                px-4 sm:px-6 xl:px-0
                py-20 sm:py-28
            "
        >
            {/* Section heading */}
            <motion.div
                initial={
                    reducedMotion
                        ? false
                        : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    ease: "easeOut",
                }}
                className="
                    mx-auto mb-12 flex max-w-3xl
                    flex-col items-center gap-4 text-center
                "
            >
                <span
                    className="
                        text-xs font-medium
                        tracking-widest text-brand-300
                    "
                >
                    02 / FEATURES
                </span>

                <h2
                    id="features-title"
                    className="
                        text-gradient
                        text-3xl font-semibold
                        tracking-tighter
                        sm:text-4xl lg:text-5xl
                    "
                >
                    Less noise. More control.
                </h2>

                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    The essentials for your everyday API workflow.
                    Designed to keep you focused on what actually matters.
                </p>
            </motion.div>

            {/* Bento grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
                <RequestFeature />
                <LocalFeature />
                <ResponseFeature />
            </div>
        </section>
    );
}
