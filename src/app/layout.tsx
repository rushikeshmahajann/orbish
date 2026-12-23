import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { NavHistory } from "@/components/NavHistory";
import { SITE } from "@/lib/site";

// Geist is the sans face and backs --font-sans, so `font-sans` resolves to it.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  // Absolute URLs for the share images, canonicals and sitemap. Same origin
  // the registry bakes into its install commands.
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    // Child routes set just their own name: "Docs · orbish".
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [SITE.author],
  creator: SITE.author.name,
  publisher: SITE.author.name,
  category: "technology",
  alternates: { canonical: "/" },
  // The share image comes from app/opengraph-image.tsx and twitter-image.tsx.
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: SITE.title,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", creator: SITE.twitter, title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  // Icons come from app/icon.tsx and app/apple-icon.tsx; the manifest from app/manifest.ts.
};

export const viewport: Viewport = {
  // The site is dark-only: the browser chrome and form controls match --bg.
  themeColor: SITE.background,
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Browser extensions inject attributes on <html>/<body> before hydration,
    // which React reports as a mismatch. Suppression is one level deep, so
    // real mismatches inside the tree still surface.
    <html
      lang="en"
      className={cn(geistSans.variable, geistMono.variable, "h-full font-sans antialiased")}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <NavHistory />
        {children}
      </body>
    </html>
  );
}
