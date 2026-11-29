
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const githubUrl =
    process.env.NEXT_PUBLIC_GITHUB_URL ||
    "https://github.com/Debanjan2007/reqpilot";

interface FooterLink {
    label: string;
    href?: string;
    external?: boolean;
    comingSoon?: boolean;
}

interface FooterSectionProps {
    title: string;
    links: FooterLink[];
}

const footerSections: FooterSectionProps[] = [
    {
        title: "Product",
        links: [
            {
                label: "Features",
                href: "/#features",
            },
            {
                label: "Download",
                href: "/#download",
            },
            {
                label: "Release notes",
                comingSoon: true,
            },
        ],
    },
    {
        title: "Resources",
        links: [
            {
                label: "GitHub",
                href: githubUrl,
                external: true,
            },
            {
                label: "Documentation",
                comingSoon: true,
            },
            {
                label: "Report an issue",
                href: `${githubUrl}/issues`,
                external: true,
            },
        ],
    },
    {
        title: "Project",
        links: [
            {
                label: "About ReqPilot",
                href: "/#about",
            },
            {
                label: "Roadmap",
                comingSoon: true,
            },
            {
                label: "req-pilot.xyz",
                href: "/",
            },
        ],
    },
];

export function Footer() {
    return (
        <footer className="w-full border-t border-border/60">
            <div
                className="
                    mx-auto w-full max-w-6xl
                    px-4 sm:px-6 xl:px-0
                    pt-14 pb-8
                "
            >
                {/* Main footer content */}
                <div
                    className="
                        grid grid-cols-2
                        gap-x-8 gap-y-10
                        lg:grid-cols-[1.8fr_1fr_1fr_1fr]
                    "
                >
                    {/* Brand */}
                    <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
                        <Link
                            href="/"
                            className="flex w-fit items-center gap-2.5"
                        >
                            <Image
                                src="/reqpilot.svg"
                                alt=""
                                width={36}
                                height={36}
                            />

                            <span className="text-xl font-semibold tracking-tight">
                                ReqPilot
                            </span>
                        </Link>

                        <p className="text-sm text-foreground/80">
                            Your APIs. Your control.
                        </p>

                        <p
                            className="
                                max-w-xs text-sm
                                leading-relaxed
                                text-muted-foreground
                            "
                        >
                            A local-first API client
                            built for developers.
                        </p>

                        {/* Development status */}
                        <div className="flex items-center gap-2">
                            <span className="relative flex size-2">
                                <span
                                    className="
                                        absolute inline-flex
                                        h-full w-full
                                        animate-ping rounded-full
                                        bg-primary opacity-50
                                        motion-reduce:animate-none
                                    "
                                />
                            </span>

                            <span className="text-xs text-primary">
                                In development
                            </span>
                        </div>
                    </div>

                    {/* Footer navigation */}
                    {footerSections.map(function (section) {
                        return (
                            <FooterSection
                                key={section.title}
                                title={section.title}
                                links={section.links}
                            />
                        );
                    })}
                </div>

                {/* Bottom footer */}
                <div
                    className="
                        mt-12 flex flex-col
                        items-start justify-between gap-4
                        border-t border-border/60 pt-8
                        text-xs text-muted-foreground
                        sm:flex-row sm:items-center
                    "
                >
                    <p>
                        © {new Date().getFullYear()} ReqPilot.
                        Built for developers.
                    </p>

                    <p>
                        Windows · Linux · macOS
                    </p>
                </div>
            </div>
        </footer>
    );
}

function FooterSection({
    title,
    links,
}: FooterSectionProps) {
    return (
        <div className="flex flex-col gap-5">
            <h3
                className="
                    text-xs font-semibold
                    uppercase tracking-wider
                    text-foreground
                "
            >
                {title}
            </h3>

            <ul className="flex flex-col gap-3">
                {links.map(function (link) {
                    return (
                        <li key={link.label}>
                            <FooterNavLink link={link} />
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

function FooterNavLink({
    link,
}: {
    link: FooterLink;
}) {
    const className = `
        inline-flex items-center gap-1.5
        text-sm text-muted-foreground
        transition-colors duration-200
        hover:text-foreground
    `;

    if (link.comingSoon || !link.href) {
        return (
            <span
                className="
                    inline-flex flex-wrap
                    items-center gap-1.5
                    text-sm text-muted-foreground/60
                    cursor-default
                "
            >
                {link.label}

                {link.comingSoon && (
                    <span className="text-[10px]">
                        · Soon
                    </span>
                )}
            </span>
        );
    }

    if (link.external) {
        return (
            <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
            >
                {link.label}

                <ArrowUpRight className="size-3 opacity-60" />
            </a>
        );
    }

    return (
        <Link href={link.href} className={className}>
            {link.label}
        </Link>
    );
}
