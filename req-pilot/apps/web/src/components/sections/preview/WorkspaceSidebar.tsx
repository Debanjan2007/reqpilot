import {
    ChevronDown,
    Folder,
    Plus,
    History,
} from "lucide-react";

import { cn } from "@/lib/utils";

const requests = [
    {
        method: "GET",
        name: "List users",
        color: "text-method-get",
        active: true,
    },
    {
        method: "POST",
        name: "Create user",
        color: "text-method-post",
        active: false,
    },
    {
        method: "PUT",
        name: "Update user",
        color: "text-method-put",
        active: false,
    },
    {
        method: "DEL",
        name: "Delete user",
        color: "text-method-delete",
        active: false,
    },
];

export function WorkspaceSidebar() {
    return (
        <aside
            className="
                hidden w-56 shrink-0
                border-r border-border
                bg-surface p-3
                md:block
            "
        >
            <div
                className="
                    mb-6 flex items-center justify-between
                    text-xs text-muted-foreground
                "
            >
                <span>COLLECTIONS</span>
                <Plus className="size-4" />
            </div>

            <div className="flex items-center gap-2 px-2 py-2">
                <ChevronDown className="size-3" />
                <Folder className="size-4 text-muted-foreground" />

                <span className="text-sm">My API</span>
            </div>

            <div className="mt-2 flex flex-col gap-1">
                {requests.map(function (request) {
                    return (
                        <div
                            key={request.name}
                            className={cn(
                                "flex items-center gap-2",
                                "rounded-md px-3 py-2.5",
                                "text-xs transition-colors",
                                request.active
                                    ? "bg-surface-elevated"
                                    : "hover:bg-surface-hover"
                            )}
                        >
                            <span
                                className={cn(
                                    "w-10 shrink-0 font-semibold",
                                    request.color
                                )}
                            >
                                {request.method}
                            </span>

                            <span className="truncate">
                                {request.name}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 border-t border-border pt-4">
                <div className="mb-4 text-xs text-muted-foreground">
                    HISTORY
                </div>

                <div className="flex items-center gap-2 px-2">
                    <History className="size-4 text-muted-foreground" />

                    <span className="text-xs text-muted-foreground">
                        List users
                    </span>
                </div>
            </div>
        </aside>
    );
}