"use client"

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { GithubIcon } from '@/components/icons/mdi-github'

import {
    Menu,
    ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
    {
        label: "Features",
        href: "/#features",
    },
    {
        label: "Download",
        href: "/#download",
    },
];

const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL as string || "https://github.com/Debanjan2007/reqpilot.git";

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header
            className="
                sticky top-0 z-50
                w-full
                border-b border-border/60
                bg-background/70
                backdrop-blur-xl
            "
        >
            <nav
                aria-label="Main navigation"
                className="
                    mx-auto flex h-20
                    w-full max-w-6xl
                    items-center justify-between
                    px-4 sm:px-6 xl:px-0
                "
            >
                {/* Branding */}
                <Link
                    href="/"
                    className="flex items-center gap-2.5"
                >
                    <Image
                        src="/reqpilot.svg"
                        alt=""
                        width={36}
                        height={36}
                        priority
                    />

                    <span
                        className="
                            text-xl font-semibold
                            tracking-tight text-foreground
                        "
                    >
                        ReqPilot
                    </span>
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map(function (link) {
                        return (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="
                                    text-sm text-muted-foreground
                                    transition-colors duration-200
                                    hover:text-foreground
                                "
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    <GithubButton />
                </div>

                {/* Mobile navigation */}
                <div className="md:hidden">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger>
                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Open navigation menu"
                            >
                                <Menu className="size-5" />
                            </Button>
                        </SheetTrigger>

                        <SheetContent
                            side="right"
                            className="
                                w-72
                                border-border
                                bg-background
                            "
                        >
                            <SheetHeader>
                                <SheetTitle>
                                    ReqPilot
                                </SheetTitle>
                            </SheetHeader>

                            <div className="flex flex-col gap-6 p-4">
                                {navLinks.map(function (link) {
                                    return (
                                        <Link
                                            key={link.label}
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            className="
                                                text-sm
                                                text-muted-foreground
                                                transition-colors
                                                hover:text-foreground
                                            "
                                        >
                                            {link.label}
                                        </Link>
                                    );
                                })}

                                <GithubButton />
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}

function GithubButton() {
    return (
        <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View ReqPilot on GitHub"
            className="
                inline-flex items-center justify-center gap-2
                h-8 px-3
                rounded-md
                border border-border
                bg-transparent
                transition-all duration-200
                hover:border-border-highlight
                hover:bg-surface-hover
            "
        >
            <GithubIcon className="size-4" />
            <ArrowUpRight className="size-3.5 opacity-60" />
        </a>
    );
}