import type { IconType } from "react-icons";

import { FaWindows } from "react-icons/fa";
import { SiLinux, SiApple } from "react-icons/si";

export interface PlatformDownload {
    id: string;
    name: string;
    description: string;
    formats: string[];
    icon: IconType;
    downloadUrl: string | null;
}

export const platforms: PlatformDownload[] = [
    {
        id: "windows",
        name: "Windows",
        description: "Desktop installer",
        formats: [".exe"],
        icon: FaWindows,
        downloadUrl: null,
    },
    {
        id: "linux",
        name: "Linux",
        description: "Linux packages",
        formats: [".AppImage", ".deb"],
        icon: SiLinux,
        downloadUrl: null,
    },
    {
        id: "macos",
        name: "macOS",
        description: "Disk image installer",
        formats: [".dmg"],
        icon: SiApple,
        downloadUrl: null,
    },
];