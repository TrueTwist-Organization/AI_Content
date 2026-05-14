import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import ClientBackground3D from "@/components/ClientBackground3D";
import CursorGlow from "@/components/CursorGlow";
const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ContentForge AI - All in one AI Content Creation Platform",
  description: "Generate captions, hashtags, blogs, strategies and images instantly using AI",
};

import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[#0F172A] text-foreground relative">
        <ThemeProvider>
          <Suspense fallback={null}>
            <ClientBackground3D />
          </Suspense>
          <CursorGlow />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
