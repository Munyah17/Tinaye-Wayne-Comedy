import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Tinaye Wayne Comedy", template: "%s | Tinaye Wayne Comedy" },
  description: "Comedy, live shows and unforgettable entertainment with Tinaye Wayne.",
  applicationName: "Tinaye Wayne Comedy",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    siteName: "Tinaye Wayne Comedy",
    title: "Tinaye Wayne Comedy",
    description: "Comedy, live shows and unforgettable entertainment with Tinaye Wayne.",
  },
};

export const viewport: Viewport = {
  themeColor: "#10100f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
