import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/theme.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import Navbar from "@/components/Navbar";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "The Failure Log — Developer Failure Tracking & Learning",
  description: "A modern platform where developers share failed projects, lessons learned, and visualize growth via Pivot Trees.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F0EC] text-black" suppressHydrationWarning>
        <ToastProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground bg-black/20">
            <p>© {new Date().getFullYear()} The Failure Log. Built for builders who fail forward.</p>
          </footer>
        </ToastProvider>
      </body>
    </html>
  );
}
