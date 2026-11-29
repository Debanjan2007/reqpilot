import { Badge } from "@/components/ui/badge";

export function ResponsePanel() {
    return (
        <div className="space-y-4 p-4 sm:p-5">
            <div
                className="
                    flex flex-wrap items-center
                    justify-between gap-3
                "
            >
                <h3 className="text-sm font-medium">
                    Response
                </h3>

                <div className="flex items-center gap-3 text-xs">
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

                    <span className="text-muted-foreground">
                        124 ms
                    </span>

                    <span className="text-muted-foreground">
                        82 B
                    </span>
                </div>
            </div>

            <div
                className="
                    overflow-x-auto rounded-lg
                    border border-border
                    bg-background p-4
                "
            >
                <pre className="text-xs leading-7 sm:text-sm">
                    <code className="text-muted-foreground">
                        {"{\n"}

                        {'  "status": '}
                        <span className="text-success">
                            {'"success"'}
                        </span>
                        {",\n"}

                        {'  "data": [\n'}
                        {"    {\n"}

                        {'      "id": '}
                        <span className="text-warning">
                            1
                        </span>
                        {",\n"}

                        {'      "name": '}
                        <span className="text-success">
                            {'"Alex"'}
                        </span>
                        {"\n"}

                        {"    }\n"}
                        {"  ]\n"}
                        {"}"}
                    </code>
                </pre>
            </div>
        </div>
    );
}