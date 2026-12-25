import type { Metadata } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import "@/styles/home.css";
import "@/styles/projects.css";
import "@/styles/services.css";
import "@/styles/about.css";
import "@/styles/team.css";
import "@/styles/contact.css";
import "@/styles/scroll-motion.css";
import "@/styles/profile-card.css";
import "@/styles/about-studio.css";
import { BackToTop } from "@/components/layouts/back-to-top";
import { Navbar } from "@/components/layouts/navbar";
import { Reveals } from "@/components/layouts/reveals";
import { SiteFooter } from "@/components/layouts/site-footer";
import { SmoothScroll } from "@/components/layouts/smooth-scroll";
import { siteMetadata } from "@/constants/layout-data";
import { cn } from "@/lib/utils";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "400 700",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
  display: "swap",
});

// Only the letters of the Arabic name.
const alexandria = localFont({
  src: "./fonts/alexandria-ar.woff2",
  weight: "700",
  variable: "--font-alexandria",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    type: "website",
    siteName: siteMetadata.title,
    images: [siteMetadata.image],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(archivo.variable, alexandria.variable)}
      // The intro marks this element before React starts.
      suppressHydrationWarning
    >
      <body id="top">
        <Reveals />
        <Navbar />
        {children}
        <SiteFooter />
        <BackToTop />
        <SmoothScroll />
      </body>
    </html>
  );
}
