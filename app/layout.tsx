import type { Metadata, Viewport } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "CandyCloud | Sweet Moments in Every Bite",
  description:
    "Premium artisan sweets and confections. Discover handcrafted chocolates, gourmet candies, and delightful treats for every occasion.",
  keywords: [
    "candy",
    "sweets",
    "chocolate",
    "confectionery",
    "gourmet",
    "artisan",
  ],
};

export const viewport: Viewport = {
  themeColor: "#FBCFE8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${poppins.variable} ${playfair.variable} font-sans antialiased`}
      >
        <CartProvider>
          {children}
          <Toaster />
        </CartProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
