
import { Terminal, ChevronDown, ArrowRight } from "lucide-react";

import { FeatureCard } from "./FeatureCard";
import { cn } from "@/lib/utils";

const methods = [
    { name: "GET", color: "text-method-get" },
    { name: "POST", color: "text-method-post" },
    { name: "PUT", color: "text-method-put" },
    { name: "PATCH", color: "text-method-patch" },
    { name: "DELETE", color: "text-method-delete" },
];

export function RequestFeature() {
    return (
        <FeatureCard className="md:col-span-2">
            <div className="grid items-center gap-8 lg:grid-cols-2">
                {/* Feature description */}
                <div className="space-y-4">
                    <div
                        className="
                            flex size-11 items-center justify-center
                            rounded-lg border border-brand-300/20
                            bg-brand-300/5
                        "
                    >
                        <Terminal className="size-5 text-brand-300" />
                    </div>

                    <span className="text-xs tracking-wider text-brand-300">
                        01 / REQUESTS
                    </span>

                    <h3 className="text-2xl font-semibold tracking-tight">
                        Test with precision.
                    </h3>

                    <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                        Compose HTTP requests with full control over
                        parameters, headers, authentication and request
                        bodies. Everything you need, without the clutter.
                    </p>
                </div>

                {/* Visual demonstration */}
                <div
                    aria-hidden="true"
                    className="
                        space-y-4 rounded-xl
                        border border-border
                        bg-background/60 p-4 sm:p-5
                    "
                >
                    <div className="flex flex-wrap gap-2">
                        {methods.map(function (method) {
                            return (
                                <span
                                    key={method.name}
                                    className={cn(
                                        "rounded-md border border-border",
                                        "bg-surface px-2.5 py-1.5",
                                        "text-[10px] font-medium",
                                        method.color
                                    )}
                                >
                                    {method.name}
                                </span>
                            );
                        })}
                    </div>

                    {/* Example URL bar */}
                    <div
                        className="
                            flex min-w-0 items-center gap-3
                            rounded-md border border-border
                            bg-surface p-2
                        "
                    >
                        <div className="flex shrink-0 items-center gap-1.5 text-xs text-method-get">
                            GET
                            <ChevronDown className="size-3" />
                        </div>

                        <span className="min-w-0 flex-1 truncate border-l border-border pl-3 text-xs text-muted-foreground">
                            api.example.com/users
                        </span>

                        <span
                            className="
                                flex shrink-0 items-center gap-2
                                rounded-md bg-brand-300
                                px-3 py-2 text-xs text-black
                            "
                        >
                            Send
                            <ArrowRight className="size-3" />
                        </span>
                    </div>

                    {/* Request parameters */}
                    <div className="grid grid-cols-2 overflow-hidden rounded-md border text-xs">
                        <div className="border-b border-r bg-surface p-2 text-muted-foreground">
                            Key
                        </div>

                        <div className="border-b bg-surface p-2 text-muted-foreground">
                            Value
                        </div>

                        <div className="border-r p-2">
                            limit
                        </div>

                        <div className="p-2">
                            10
                        </div>
                    </div>
                </div>
            </div>
        </FeatureCard>
    );
}
