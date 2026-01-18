import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TradingAgents Web Interface - AI-Powered Trading",
  description: "Control your autonomous trading agents through an intuitive web interface. Create, monitor, and manage AI-powered trading strategies without command-line expertise.",
  keywords: ["TradingAgents", "AI Trading", "Algorithmic Trading", "Web Interface", "Cryptocurrency", "Trading Bot", "Next.js", "TypeScript"],
  authors: [{ name: "TradingAgents Team" }],
  openGraph: {
    title: "TradingAgents Web Interface",
    description: "AI-powered autonomous trading agents with intuitive web interface",
    url: "https://your-domain.vercel.app",
    siteName: "TradingAgents",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TradingAgents Web Interface",
    description: "AI-powered autonomous trading agents with intuitive web interface",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
