
import Image from "next/image";

import {
    Database,
    HardDrive,
    ArrowLeftRight,
    ShieldCheck,
} from "lucide-react";

import { FeatureCard } from "./FeatureCard";

export function LocalFeature() {
    return (
        <FeatureCard delay={0.1}>
            <div className="flex h-full flex-col gap-4">
                <div
                    className="
                        flex size-11 items-center justify-center
                        rounded-lg border border-brand-300/20
                        bg-brand-300/5
                    "
                >
                    <HardDrive className="size-5 text-brand-300" />
                </div>

                <span className="text-xs tracking-wider text-brand-300">
                    02 / LOCAL-FIRST
                </span>

                <h3 className="text-2xl font-semibold tracking-tight">
                    Keep it on-device.
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                    Your workspace belongs to you. Keep your requests,
                    collections and history on your machine without a
                    mandatory cloud account.
                </p>

                {/* Local architecture visualization */}
                <div
                    aria-hidden="true"
                    className="
                        flex flex-1 flex-col items-center
                        justify-center gap-5 py-8
                    "
                >
                    <div className="flex items-center justify-center gap-3 sm:gap-5">
                        {/* Application node */}
                        <div
                            className="
                                flex size-24 flex-col items-center
                                justify-center gap-2
                                rounded-xl border border-border
                                bg-surface shadow-card
                            "
                        >
                            <Image
                                src="/reqpilot.svg"
                                alt=""
                                width={38}
                                height={38}
                            />

                            <span className="text-xs">
                                ReqPilot
                            </span>
                        </div>

                        {/* Connection */}
                        <div className="flex items-center text-brand-300/70">
                            <div className="h-px w-3 bg-brand-300/30" />

                            <ArrowLeftRight className="size-5" />

                            <div className="h-px w-3 bg-brand-300/30" />
                        </div>

                        {/* Database node */}
                        <div
                            className="
                                flex size-24 flex-col items-center
                                justify-center gap-2
                                rounded-xl border border-border
                                bg-surface shadow-card
                            "
                        >
                            <Database className="size-8 text-brand-300" />

                            <span className="text-xs">
                                SQLite
                            </span>
                        </div>
                    </div>

                    <div
                        className="
                            flex items-center gap-2
                            rounded-full border border-brand-300/15
                            bg-brand-300/5 px-3 py-1.5
                            text-[10px] text-brand-300
                        "
                    >
                        <ShieldCheck className="size-3.5" />
                        Local workspace storage
                    </div>
                </div>
            </div>
        </FeatureCard>
    );
}
