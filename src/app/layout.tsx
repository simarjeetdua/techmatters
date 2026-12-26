import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ViewTransition } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  // "./" means the page being viewed, so every page names its own preferred address.
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "./" },
  twitter: { card: "summary_large_image" },
  // Proves ownership to Google Search Console. It is public, and removing it ends the verification.
  verification: { google: "yXNgImyqO5cvGwb_79v3X402GPhVrM-6OQe87Kzu9-0" },
};

export const viewport: Viewport = { themeColor: "#0c0d10", colorScheme: "dark" };

// Clerk needs plain colours, so these repeat the theme tokens in globals.css.
const clerkAppearance = {
  variables: {
    colorBackground: "#131418",
    colorForeground: "#f3f4f6",
    colorMuted: "#1b1d22",
    colorMutedForeground: "#a4a7ae",
    colorPrimary: "#f6b84d",
    colorPrimaryForeground: "#1d1505",
    colorNeutral: "#ffffff",
    colorInput: "#0c0d10",
    colorInputForeground: "#f3f4f6",
    colorRing: "#f6b84d",
    borderRadius: "0.6rem",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ClerkProvider
          signInUrl="/sign-in"
          signInFallbackRedirectUrl="/projects"
          signUpFallbackRedirectUrl="/projects"
          appearance={clerkAppearance}
        >
          <a
            href="#content"
            className="fixed top-3 left-3 z-50 -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:translate-y-0"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
            <ViewTransition default="none" update="page-fade">
              {children}
            </ViewTransition>
          </main>
          <SiteFooter />
        </ClerkProvider>
      </body>
    </html>
  );
}
