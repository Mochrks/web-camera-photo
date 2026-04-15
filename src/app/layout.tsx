import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { CameraProvider } from "@/components/camera/camera-provider/index";
import { AlertProvider } from "@/context/alert/AlertContext";
import StoreProvider from "@/store/StoreProvider";

const inter = Inter({ subsets: ["latin"] });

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
    url: "#", // Adjust if you have a real URL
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>
          <AlertProvider>
            <CameraProvider>{children}</CameraProvider>
          </AlertProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
