import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SDMS - Smart Document Management System",
  description: "Contract Lifecycle Management System for Indian SMEs and freelancers",
  keywords: ["SDMS", "Document Management", "Contract Management", "CLM", "SME", "India"],
  authors: [{ name: "SDMS Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "SDMS - Smart Document Management System",
    description: "Contract Lifecycle Management for Indian SMEs and freelancers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SDMS - Smart Document Management System",
    description: "Contract Lifecycle Management for Indian SMEs and freelancers",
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
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
