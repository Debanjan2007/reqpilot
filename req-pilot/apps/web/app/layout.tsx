import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import { SmoothCursor } from "@/components/ui/smooth-cursor"
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://req-pilot.xyz"),

    title: {
        default: "ReqPilot — Your APIs. Your control.",
        template: "%s | ReqPilot",
    },

    description:
        "A local-first, cross-platform desktop API client built for developers who want simplicity without sacrificing control.",

    applicationName: "ReqPilot",

    keywords: [
        "ReqPilot",
        "API Client",
        "REST API",
        "HTTP Client",
        "API Testing",
        "Developer Tools",
    ],

    icons: {
        icon: "/reqpilot.svg",
    },

    openGraph: {
        title: "ReqPilot — Your APIs. Your control.",
        description:
            "A local-first, cross-platform desktop API client for developers.",
        url: "https://req-pilot.xyz",
        siteName: "ReqPilot",
        type: "website",
    },

    twitter: {
        card: "summary",
        title: "ReqPilot — Your APIs. Your control.",
        description:
            "A local-first desktop API client for developers.",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={cn(
                "dark font-mono",
                jetbrainsMono.variable
            )}
        >
            <body
                className={cn(
                    "bg-gradient-page text-foreground",
                    "min-h-svh flex flex-col antialiased"
                )}
            >
                {/* <Pointer className="fill-blue-500" /> */}
                <SmoothCursor />
                {/* Navbar */}
                <Navbar />
                <main className="flex-1">
                    {children}
                </main>

                {/* Footer */}
                <Footer />
            </body>
        </html>
    );
}