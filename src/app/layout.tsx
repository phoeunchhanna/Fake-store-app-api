

import "./globals.css";

import Header from "./components/header";
import Footer from "./components/footer";
import { CartProvider } from "./context/cart_context";
import { AuthProvider } from "./context/auth_context";
import { Playfair_Display, Inter } from "next/font/google";

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Fake Store Demo",
  description: "Demo app using Fake Store API",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfairDisplay.variable}`}>
        {/* ✅ Wrap EVERYTHING inside CartProvider */}
        <CartProvider>
          {/* HEADER */}
          <Header />

          {/* MAIN CONTENT */}
          <AuthProvider>{children}</AuthProvider>

          {/* FOOTER */}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
