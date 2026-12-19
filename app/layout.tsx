import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import CookiePreferences from "./CookiePreferences";
import { AuthProvider } from "./auth-provider";

const siteTitle = "SYMNOR | A symphony of light.";

const siteDescription =
  "SYMNOR Amsterdam. Discover The First Wing and join the list for Chapter 01, Afterglow.";

const shareImage = {
  url: "/threshold.webp",
  width: 1585,
  height: 992,
  alt: "SYMNOR — A symphony of light. Amsterdam.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://symnor.com"),
  applicationName: "SYMNOR",
  title: {
    default: siteTitle,
    template: "%s | SYMNOR",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "SYMNOR",
    title: siteTitle,
    description: siteDescription,
    locale: "en_GB",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#110e0b",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f4f1ea] text-black">
        <AuthProvider>{children}</AuthProvider>
        <CookiePreferences />
      </body>
    </html>
  );
}
