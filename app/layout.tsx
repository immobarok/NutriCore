import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Lobster_Two } from "next/font/google";
import { generateWebSiteJsonLd, siteConfig } from "@/lib/seo";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

// ─── Fonts ──────────────────────────────────────────────
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
    display: "swap",
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
    display: "swap",
});

const lobsterTwo = Lobster_Two({
    variable: "--font-lobster-two",
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

// ─── Metadata ───────────────────────────────────────────
export const metadata: Metadata = {
    title: {
        default: siteConfig.name,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
        type: "website",
        locale: siteConfig.locale,
        url: siteConfig.url,
        title: siteConfig.name,
        description: siteConfig.description,
        siteName: siteConfig.name,
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.name,
        description: siteConfig.description,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

// ─── Viewport ───────────────────────────────────────────
export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    ],
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

// ─── Root Layout ────────────────────────────────────────
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = generateWebSiteJsonLd();

    return (
        <html lang="en" className={lobsterTwo.variable} suppressHydrationWarning>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body
                className={`${geistSans.variable} ${lobsterTwo.variable} antialiased`}
                suppressHydrationWarning
            >
                <Header />
                {children}
                <Footer />
            </body>
        </html>
    );
}

