import type { Metadata } from "next";
import Link from "next/link";

import { siteConfig } from "@/lib/content";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Real Estate Follow-Up SaaS`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "real estate SaaS",
    "realtor follow up app",
    "WhatsApp CRM",
    "real estate lead follow up",
    "mobile CRM for agents"
  ]
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-frame">
          <header className="topbar">
            <Link className="brand" href="/">
              <span className="brand-mark">P</span>
              <span>{siteConfig.name}</span>
            </Link>
            <nav className="topnav">
              <Link href="/">Home</Link>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/auth/sign-in">Sign in</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
