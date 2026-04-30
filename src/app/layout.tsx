import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import React from "react";
import { CameraProvider } from "@/components/camera/camera-provider/index";
import { AlertProvider } from "@/context/alert/AlertContext";
import { SessionProvider } from "@/context/session/SessionContext";
import { SocketProvider } from "@/context/socket/SocketContext";
import StoreProvider from "@/store/StoreProvider";
import QueryProvider from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { Toaster } from "sonner";
import { OfflineIndicator } from "@/components/shared/offline-indicator";

const googleSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Premium Web Photobooth | Digital Studio Experience",
    template: "%s | Photobooth Studio",
  },
  description:
    "Experience the ultimate web-based photobooth. Capture high-quality photos, apply professional filters, and choose from 20+ designer layouts. Perfect for events and creative sessions.",
  keywords: [
    "Photobooth",
    "Web Camera",
    "Digital Studio",
    "Photo Editor",
    "Next.js App",
    "Creative Photography",
  ],
  authors: [{ name: "The Squad Kicau Mania" }],
  creator: "The Squad Kicau Mania",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://photobooth-frontend-eight.vercel.app/",
    title: "Premium Web Photobooth | Digital Studio Experience",
    description:
      "Capture and edit professional photos directly from your browser with our innovative photobooth studio.",
    siteName: "Photobooth Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Web Photobooth | Digital Studio Experience",
    description:
      "Capture and edit professional photos directly from your browser with our innovative photobooth studio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={googleSans.variable} suppressHydrationWarning>
      <body className={googleSans.className}>
        <StoreProvider>
          <QueryProvider>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
              <AlertProvider>
                <SocketProvider>
                  <SessionProvider>
                    <CameraProvider>{children}</CameraProvider>
                  </SessionProvider>
                </SocketProvider>
              </AlertProvider>
              <Toaster position="top-center" richColors />
              <OfflineIndicator />
            </ThemeProvider>
          </QueryProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
