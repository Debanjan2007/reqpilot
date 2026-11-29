
"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface AsciiBackgroundProps {
    className?: string;
    characters?: string;
    fontSize?: number;
    speed?: number;
    opacity?: number;
    color?: string;
    hoverColor?: string;
    mouseRadius?: number;
    interactive?: boolean;
    clearing?: number;
    fps?: number;
}

export function AsciiBackground({
    className,
    characters = " .:;+*01#",
    fontSize = 12,
    speed = 0.5,
    opacity = 0.45,
    color = "#9baab9",
    hoverColor = "#86efac",
    mouseRadius = 120,
    interactive = true,
    clearing = 0.5,
    fps = 30,
}: AsciiBackgroundProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(function () {
        const container = containerRef.current;
        const canvas = canvasRef.current;

        if (!container || !canvas) return;

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        const glyphs = Array.from(characters || "01");
        const safeFontSize = Math.max(6, fontSize);
        const safeRadius = Math.max(1, mouseRadius);
        const safeClearing = Math.min(0.95, Math.max(0, clearing));
        const safeOpacity = Math.min(1, Math.max(0, opacity));

        let width = 0;
        let height = 0;

        let animationFrame: number | null = null;
        let lastFrame = 0;
        let elapsed = 0;

        let isVisible = true;

        const frameInterval =
            1000 / Math.min(60, Math.max(1, fps));

        const mouse = {
            x: -10000,
            y: -10000,
        };

        const motionPreference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let reducedMotion = motionPreference.matches;

        /*
         * Resize canvas and account for high-DPI displays.
         */
        function resize() {
            if (!container || !canvas || !ctx) return;

            const rect = container.getBoundingClientRect();

            width = rect.width;
            height = rect.height;

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            render(elapsed);
        }

        /*
         * Track pointer coordinates relative to the canvas.
         */
        function handlePointerMove(event: PointerEvent) {
            if (!interactive || reducedMotion || !container) {
                return;
            }

            const rect = container.getBoundingClientRect();

            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        }

        function handlePointerLeave() {
            mouse.x = -10000;
            mouse.y = -10000;
        }

        /*
         * Render the ASCII character grid.
         */
        function render(time: number) {
            if (!ctx || width <= 0 || height <= 0) return;

            ctx.clearRect(0, 0, width, height);

            ctx.font = `${safeFontSize}px monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            const cellWidth = safeFontSize * 0.75;
            const cellHeight = safeFontSize * 1.15;

            const centerX = width / 2;
            const centerY = height / 2;

            const t = time * 0.001 * speed;

            for (
                let y = cellHeight / 2;
                y < height;
                y += cellHeight
            ) {
                for (
                    let x = cellWidth / 2;
                    x < width;
                    x += cellWidth
                ) {
                    /*
                     * Procedural wave field.
                     */
                    const wave1 = Math.sin(
                        x * 0.022 +
                        y * 0.017 +
                        t
                    );

                    const wave2 = Math.cos(
                        x * 0.013 -
                        y * 0.031 +
                        t * 0.7
                    );

                    const wave3 = Math.sin(
                        x * 0.008 +
                        y * 0.012 -
                        t * 0.4
                    );

                    const noise =
                        (wave1 + wave2 + wave3 + 3) / 6;

                    /*
                     * Elliptical clearing around the center.
                     */
                    const distanceFromCenter = Math.hypot(
                        (x - centerX) / (width * 0.5),
                        (y - centerY) / (height * 0.5)
                    );

                    const edgeMask = Math.min(
                        1,
                        Math.max(
                            0,
                            (distanceFromCenter - safeClearing) /
                            (1 - safeClearing)
                        )
                    );

                    /*
                     * Calculate the mouse influence.
                     */
                    const distanceFromMouse = Math.hypot(
                        x - mouse.x,
                        y - mouse.y
                    );

                    const mouseInfluence =
                        interactive && !reducedMotion
                            ? Math.max(
                                0,
                                1 - distanceFromMouse / safeRadius
                            )
                            : 0;

                    /*
                     * Select a character based on intensity.
                     */
                    const intensity = Math.min(
                        1,
                        noise * 0.75 + mouseInfluence * 0.5
                    );

                    const charIndex = Math.floor(
                        intensity * (glyphs.length - 1)
                    );

                    const character = glyphs[charIndex];

                    /*
                     * Set character brightness.
                     */
                    const alpha = Math.min(
                        1,
                        edgeMask * noise * safeOpacity +
                        mouseInfluence * 0.65
                    );

                    if (alpha < 0.015) continue;

                    ctx.globalAlpha = alpha;

                    ctx.fillStyle =
                        mouseInfluence > 0.1
                            ? hoverColor
                            : color;

                    ctx.fillText(character, x, y);
                }
            }

            ctx.globalAlpha = 1;
        }

        /*
         * Frame-rate limited animation loop.
         */
        function animate(timestamp: number) {
            animationFrame = null;

            if (
                !isVisible ||
                reducedMotion ||
                document.hidden
            ) {
                return;
            }

            const delta = timestamp - lastFrame;

            if (delta >= frameInterval) {
                elapsed += Math.min(delta, 100);
                lastFrame = timestamp;

                render(elapsed);
            }

            animationFrame =
                requestAnimationFrame(animate);
        }

        function startAnimation() {
            if (
                animationFrame !== null ||
                !isVisible ||
                reducedMotion ||
                document.hidden
            ) {
                return;
            }

            lastFrame = performance.now();

            animationFrame =
                requestAnimationFrame(animate);
        }

        function stopAnimation() {
            if (animationFrame !== null) {
                cancelAnimationFrame(animationFrame);
                animationFrame = null;
            }
        }

        /*
         * Pause rendering outside the viewport.
         */
        const intersectionObserver =
            new IntersectionObserver(function ([entry]) {
                isVisible = entry.isIntersecting;

                if (isVisible) {
                    startAnimation();
                } else {
                    stopAnimation();
                }
            });

        /*
         * Respond to container size changes.
         */
        const resizeObserver = new ResizeObserver(resize);

        function handleVisibilityChange() {
            if (document.hidden) {
                stopAnimation();
            } else {
                startAnimation();
            }
        }

        function handleMotionChange() {
            reducedMotion = motionPreference.matches;

            if (reducedMotion) {
                stopAnimation();
                handlePointerLeave();
                render(elapsed);
            } else {
                startAnimation();
            }
        }

        resize();

        resizeObserver.observe(container);
        intersectionObserver.observe(container);

        container.addEventListener(
            "pointermove",
            handlePointerMove
        );

        container.addEventListener(
            "pointerleave",
            handlePointerLeave
        );

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        motionPreference.addEventListener(
            "change",
            handleMotionChange
        );

        startAnimation();

        /*
         * Cleanup when the component unmounts.
         */
        return function cleanup() {
            stopAnimation();

            resizeObserver.disconnect();
            intersectionObserver.disconnect();

            container.removeEventListener(
                "pointermove",
                handlePointerMove
            );

            container.removeEventListener(
                "pointerleave",
                handlePointerLeave
            );

            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );

            motionPreference.removeEventListener(
                "change",
                handleMotionChange
            );
        };
    }, [
        characters,
        fontSize,
        speed,
        opacity,
        color,
        hoverColor,
        mouseRadius,
        interactive,
        clearing,
        fps,
    ]);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className={cn(
                "absolute inset-0 overflow-hidden",
                className
            )}
        >
            <canvas
                ref={canvasRef}
                className="block size-full"
            />
        </div>
    );
}
