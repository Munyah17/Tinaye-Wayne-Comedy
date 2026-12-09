import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
export const metadata: Metadata = {
 title: {default:"Tinaye Wayne | Entertainment",template:"%s | Tinaye Wayne"},
 description:"The entertainment home of Tinaye Wayne. Discover comedy, acting, films, series, original productions and live experiences.",
 applicationName:"Tinaye Wayne",
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
 openGraph:{type:"website",siteName:"Tinaye Wayne",title:"Tinaye Wayne | Entertainment",description:"Comedy, acting, films, series, original productions and live experiences."},
};
export const viewport: Viewport = {themeColor:"#071225",colorScheme:"dark"};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 return <html lang="en"><body><SiteHeader/><main>{children}</main><SiteFooter/></body></html>;
}
