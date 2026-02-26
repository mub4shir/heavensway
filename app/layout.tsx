import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const marcellus = localFont({
  src: "../public/fonts/Marcellus-Regular.ttf",
  variable: "--font-marcellus",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "../public/fonts/Inter_18pt-Regular.ttf", weight: "400" },
    { path: "../public/fonts/Inter_18pt-Medium.ttf", weight: "500" },
    { path: "../public/fonts/Inter_18pt-SemiBold.ttf", weight: "600" },
    { path: "../public/fonts/Inter_18pt-Bold.ttf", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://heavensway.vercel.app"),

  title: {
    default: "Heavensway Travel",
    template: "%s | Heavensway Travel",
  },

  description:
    "Luxury Kashmir journeys. Curated itineraries. Cinematic travel experiences.",

  keywords: [
    "Kashmir travel",
    "Luxury tours",
    "Kashmir packages",
    "Heavensway Travel",
  ],

  openGraph: {
    title: "Heavensway Travel",
    description:
      "Walk the Sky. Enter Kashmir. Curated luxury journeys through the Valley.",
    url: "https://heavensway.vercel.app/",
    siteName: "Heavensway Travel",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Kashmir Mountains",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Heavensway Travel",
    description:
      "Luxury curated journeys through Kashmir.",
    images: ["/images/og-cover.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${marcellus.variable} ${inter.variable} antialiased`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}