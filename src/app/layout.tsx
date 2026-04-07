import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Land to Sea Cleaning Co | Exceptional Cleaning Services in Illawarra",
    template: "%s | Land to Sea Cleaning Co",
  },
  description:
    "Professional cleaning services in the Illawarra region. Specialising in construction cleaning, Airbnb turnovers, corporate offices, and residential cleaning. Eco-friendly products, attention to detail.",
  keywords: [
    "cleaning services Illawarra",
    "construction cleaning",
    "Airbnb cleaning",
    "commercial cleaning Kiama",
    "residential cleaning",
    "eco-friendly cleaning",
    "Land to Sea Cleaning",
  ],
  openGraph: {
    title: "Land to Sea Cleaning Co",
    description: "Exceptional Cleaning Services in the Illawarra Region",
    type: "website",
    locale: "en_AU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
