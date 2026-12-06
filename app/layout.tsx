import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/utils/providers";
import { AppShell } from "./components/AppShell";
import { AuthStateProvider } from "./auth/AuthStateProvider";
import { auth } from "./auth";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CompSmooth",
  description: "Comparable sales, ARV and max allowable offer in seconds.",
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
