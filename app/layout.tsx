import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import { DemoProvider } from "@/context/DemoContext";
import Toaster from "@/components/Toaster";

export const metadata: Metadata = {
  title: "The Study Desk \u2014 Premium Stationery",
  description:
    "Shop 100+ premium stationery products: notebooks, pens, pencils, desk accessories, and more. The Study Desk curates the best tools for thinkers and creators.",
  keywords: [
    "stationery",
    "notebooks",
    "pens",
    "pencils",
    "desk accessories",
    "study supplies",
  ],
  openGraph: {
    title: "The Study Desk \u2014 Premium Stationery",
    description: "Curated stationery for thinkers, creators, and learners.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DemoProvider>
          <CartProvider>
            <ToastProvider>
              {children}
              <Toaster />
            </ToastProvider>
          </CartProvider>
        </DemoProvider>
      </body>
    </html>
  );
}
