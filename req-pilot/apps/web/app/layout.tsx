import "./globals.css";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
        >
            <body className="bg-gradient-page min-h-svh antialiased">
                {children}
            </body>
        </html>
    );
}
