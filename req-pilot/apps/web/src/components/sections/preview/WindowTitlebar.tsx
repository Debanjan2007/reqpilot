export function WindowTitlebar() {
    return (
        <div
            className="
                relative flex h-11 items-center
                justify-between border-b border-border
                bg-surface-secondary px-4
            "
        >
            <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-error" />
                <span className="size-2.5 rounded-full bg-warning" />
                <span className="size-2.5 rounded-full bg-success" />
            </div>

            <span
                className="
                    absolute left-1/2 -translate-x-1/2
                    whitespace-nowrap text-xs
                    text-muted-foreground
                "
            >
                ReqPilot — Workspace
            </span>

            <span className="hidden text-xs text-muted-foreground sm:block">
                v1.0.0
            </span>
        </div>
    );
}