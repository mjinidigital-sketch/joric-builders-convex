import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "./ConvexClientProvider";

/* =========================================================
   BRAND TYPOGRAPHY
========================================================= */

// Inter font for entire site
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/* =========================================================
   SITE METADATA
========================================================= */

export const metadata: Metadata = {
  title: {
    default: "Construction Company | Building & Construction Services",
    template: "%s | Construction Company",
  },
  description:
    "Professional construction, building and project management services. Delivering quality workmanship, reliable solutions and exceptional construction projects.",
  keywords: [
    "Construction Company",
    "Building Contractors",
    "Construction Services",
    "Building and Civil Engineering",
    "Project Management",
  ],
  applicationName: "Construction Company",
  robots: {
    index: true,
    follow: true,
  },
};

/* =========================================================
   ROOT LAYOUT
========================================================= */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
     <ClerkProvider>
          <ConvexClientProvider>
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        inter.variable,
        "font-sans"
      )}
    >
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11098427646"
          strategy="afterInteractive"
        />
        <Script id="google-tag-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'AW-11098427646');
          `}
        </Script>
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <TooltipProvider>
          
           {children}
    
        </TooltipProvider>
      </body>
    </html>
   </ConvexClientProvider>
        </ClerkProvider>
  );
}