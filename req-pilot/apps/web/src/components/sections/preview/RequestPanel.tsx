import {
    ChevronDown,
    Send,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";

export function RequestPanel() {
    return (
        <div className="border-b border-border">
            {/* Active request tab */}
            <div className="flex items-center border-b border-border">
                <div
                    className="
                        flex items-center gap-3
                        border-r border-border
                        px-4 py-3 text-xs
                    "
                >
                    <span className="font-semibold text-method-get">
                        GET
                    </span>

                    <span>List users</span>

                    <X className="size-3 text-muted-foreground" />
                </div>
            </div>

            <div className="space-y-4 p-4 sm:p-5">
                {/* Request URL */}
                <div
                    className="
                        flex min-w-0 items-center gap-2
                        rounded-lg border border-border
                        bg-background p-1.5
                    "
                >
                    <div
                        className="
                            flex shrink-0 items-center gap-2
                            border-r border-border px-3
                            text-xs font-semibold text-method-get
                        "
                    >
                        GET
                        <ChevronDown className="size-3" />
                    </div>

                    <Input
                        aria-label="Example request URL"
                        defaultValue="https://api.example.com/users"
                        readOnly
                        className="
                            min-w-0 flex-1
                            border-0 bg-transparent
                            text-xs shadow-none
                            focus-visible:ring-0
                        "
                    />

                    <Button
                        disabled
                        size="sm"
                        className="
                            shrink-0 bg-brand-300
                            text-black
                            disabled:opacity-100
                        "
                    >
                        <Send className="size-3.5" />

                        <span className="hidden sm:inline">
                            Send
                        </span>
                    </Button>
                </div>

                {/* Request configuration */}
                <Tabs defaultValue="params">
                    <TabsList
                        className="
                            flex w-full justify-start
                            gap-2 overflow-x-auto
                            rounded-none bg-transparent
                        "
                    >
                        {["Params", "Headers", "Body", "Auth"].map(
                            function (tab) {
                                return (
                                    <TabsTrigger
                                        key={tab}
                                        value={tab.toLowerCase()}
                                        className="flex-none text-xs"
                                    >
                                        {tab}
                                    </TabsTrigger>
                                );
                            }
                        )}
                    </TabsList>

                    <TabsContent value="params">
                        <div
                            className="
                                grid grid-cols-2
                                overflow-hidden rounded-md
                                border border-border
                                text-xs
                            "
                        >
                            <div className="border-b border-r bg-surface p-2.5 text-muted-foreground">
                                Key
                            </div>

                            <div className="border-b bg-surface p-2.5 text-muted-foreground">
                                Value
                            </div>

                            <div className="border-r p-2.5">
                                limit
                            </div>

                            <div className="p-2.5">
                                10
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="headers">
                        <div className="rounded-md border p-4 text-xs">
                            Content-Type: application/json
                        </div>
                    </TabsContent>

                    <TabsContent value="body">
                        <div className="rounded-md border p-4 text-xs text-muted-foreground">
                            No request body
                        </div>
                    </TabsContent>

                    <TabsContent value="auth">
                        <div className="rounded-md border p-4 text-xs text-muted-foreground">
                            No authentication
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}