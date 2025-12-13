import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Suspense } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import InitialLoader from "./components/InitialLoader";

// Fonts are loaded via CSS @import in globals.css

export const metadata: Metadata = {
  title: "New Kandy Fire - Fire Safety Solutions Sri Lanka",
  description:
    "Leading fire safety equipment and solutions provider in Sri Lanka",
  icons: {
    icon: "/logo-only.ico", // SVG favicon
    shortcut: "/logo-only.ico", // optional fallback
    apple: "/logo-only.ico", // optional iOS fallback
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    
    <script 
      async 
      src="https://navlens-rho.vercel.app/tracker.js" 
      data-site-id="9edcd4e0-d5be-476f-ba74-dc0c1289fc63"
      data-api-key="1f212aa0-05fc-4dc6-9139-ddef1fc32602"
      data-api-host="https://navlens-rho.vercel.app"
    ></script>
      <body className={`antialiased`} suppressHydrationWarning>
        <InitialLoader>
          <Navbar />
          <Suspense fallback={<LoadingSpinner />}>
            <main className="pt-32">{children}</main>
          </Suspense>
          <Footer />
        </InitialLoader>
      </body>
    </html>
  );
}
