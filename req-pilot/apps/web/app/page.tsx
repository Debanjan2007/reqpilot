import { Hero } from "@/components/sections/Hero";
import { AppPreview } from "@/components/sections/AppPreview";
import { Features } from "@/components/sections/Features"
import { Download } from "@/components/sections/Download"

export default function Home() {
    return (
        <>
            <Hero />
            <AppPreview />
            <Features />
            <Download />
        </>
    );
}