import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/hosts";
import { products } from "@/lib/products";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `TernSecure: ${SITE_TITLE}`,
  description: SITE_DESCRIPTION,
  // Next.js adds the title, the description and the image of each page
  openGraph: { siteName: "TernSecure", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  // `--background` of globals.css: browsers do not read a variable here
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font variables must be on <html>: Tailwind reads them there
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <RootProvider
          // Fumadocs would switch the theme when someone presses "d"
          theme={{ hotKey: false }}
          search={{
            options: {
              tags: products.map(({ slug, name }) => ({
                name,
                value: slug,
              })),
              allowClear: true,
            },
          }}
        >
          {children}
          <Analytics />
          <SpeedInsights />
        </RootProvider>
      </body>
    </html>
  );
}
