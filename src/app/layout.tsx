import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Sayan Banerjee - Portfolio",
  description: "Personal portfolio website featuring articles, videos, news, and books",
  keywords: ["portfolio", "blog", "articles", "videos", "books", "developer"],
  authors: [{ name: "Sayan Banerjee" }],
  openGraph: {
    title: "Sayan Banerjee - Portfolio",
    description: "Personal portfolio website featuring articles, videos, news, and books",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-white text-gray-900 dark:bg-gray-900 dark:text-white`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
