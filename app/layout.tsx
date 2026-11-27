import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Suspense } from "react";
import RouteLoader from "./components/RouteLoader";
import InitialLoader from "./components/InitialLoader";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "New Kandy Fire - Fire Safety Solutions Sri Lanka",
  description:
    "Leading fire safety equipment and solutions provider in Sri Lanka",
  icons: {
    icon: "/logo-only.ico",
    shortcut: "/logo-only.ico",
    apple: "/logo-only.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          async
          src="https://navlens-rho.vercel.app/tracker.js"
          data-site-id="9edcd4e0-d5be-476f-ba74-dc0c1289fc63"
          data-api-key="1f212aa0-05fc-4dc6-9139-ddef1fc32602"
          data-api-host="https://navlens-rho.vercel.app"
        ></script>
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <InitialLoader />
        <Navbar />
        <Suspense fallback={<RouteLoader />}>
          <main>{children}</main>
        </Suspense>
        <Footer />
      </body>
    </html>
  );
}
