import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/frontend/components/cart/CartProvider";
import Header from "@/frontend/components/layout/Header";
import Footer from "@/frontend/components/layout/Footer";
import CartDrawer from "@/frontend/components/cart/CartDrawer";
import AnnouncementBar from "@/frontend/components/layout/AnnouncementBar";
import AnalyticsTracker from "@/frontend/components/analytics/AnalyticsTracker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Debymarket — Électronique, Électroménager & Mode en Côte d'Ivoire",
  description:
    "Achetez en ligne au meilleur prix : smartphones, TV, électroménager et mode. Livraison rapide à Abidjan et partout en Côte d'Ivoire.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-[#fafaf7] text-ink-950 antialiased font-sans">
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <CartDrawer />
          <AnalyticsTracker />
        </CartProvider>
      </body>
    </html>
  );
}
