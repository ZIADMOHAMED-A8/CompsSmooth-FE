import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/utils/providers";
import { AppShell } from "./components/AppShell";
import { AuthStateProvider } from "./auth/AuthStateProvider";
import { auth } from "./auth";
import { siteInfo } from "./legal/siteInfo";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Absolute URLs (canonical, OpenGraph) always resolve against the primary HTTPS domain.
  metadataBase: new URL(siteInfo.websiteUrl),
  title: "CompSmooth",
  description: "Comparable sales, ARV and max allowable offer in seconds.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: siteInfo.productName,
    url: "/",
    title: "CompSmooth",
    description: "Comparable sales, ARV and max allowable offer in seconds.",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const session = await auth();
  const isAuthenticated = !!session?.accessToken;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AuthStateProvider isAuthenticated={isAuthenticated}>
          <Providers>
            <AppShell isAuthenticated={isAuthenticated}>{children}</AppShell>
          </Providers>
        </AuthStateProvider>
      </body>
    </html>
  );
}
