
import { Braces, Clock, HardDrive } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { FeatureCard } from "./FeatureCard";

export function ResponseFeature() {
    return (
        <FeatureCard delay={0.2}>
            <div className="flex h-full flex-col gap-4">
                <div
                    className="
                        flex size-11 items-center justify-center
                        rounded-lg border border-brand-300/20
                        bg-brand-300/5
                    "
                >
                    <Braces className="size-5 text-brand-300" />
                </div>

                <span className="text-xs tracking-wider text-brand-300">
                    03 / RESPONSES
                </span>

                <h3 className="text-2xl font-semibold tracking-tight">
                    Inspect every detail.
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                    Understand what your APIs return. Inspect response
                    bodies, headers, HTTP status codes and response timing
                    in a dedicated workspace.
                </p>

                {/* Response visualization */}
                <div
                    aria-hidden="true"
                    className="
                        mt-auto overflow-hidden
                        rounded-lg border border-border
                        bg-background/60
                    "
                >
                    <div
                        className="
                            flex flex-wrap items-center gap-3
                            border-b border-border
                            bg-surface p-3
                        "
                    >
                        <Badge
                            variant="outline"
                            className="
                                border-success/20
                                bg-success/10
                                text-success
                            "
                        >
                            200 OK
                        </Badge>

                        <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                            <Clock className="size-3" />
                            124 ms
                        </span>

                        <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                            <HardDrive className="size-3" />
                            42 B
                        </span>
                    </div>

                    <pre className="overflow-x-auto p-4 text-xs leading-6">
                        <code className="text-muted-foreground">
                            {"{\n"}

                            {'  "status": '}
                            <span className="text-success">
                                {'"success"'}
                            </span>
                            {",\n"}

                            {'  "code": '}
                            <span className="text-warning">
                                200
                            </span>
                            {",\n"}

                            {'  "data": '}
                            <span className="text-method-patch">
                                {"[]"}
                            </span>

                            {"\n}"}
                        </code>
                    </pre>
                </div>
            </div>
        </FeatureCard>
    );
}
