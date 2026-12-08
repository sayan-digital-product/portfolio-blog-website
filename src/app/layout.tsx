import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Clarity from "../components/Clarity";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { profile } from "../content/profile";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument" });

const title = `${profile.name} · ${profile.title} · ${profile.focus}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://sayanbanerjee.in"),
  title,
  description: profile.summary,
  keywords: ["enterprise architecture", "generative AI", "solution architect", "fintech", "modernisation"],
  authors: [{ name: profile.name }],
  openGraph: { title, description: profile.summary, type: "profile" },
};

export const viewport: Viewport = { themeColor: "#050507", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body id="top" className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Clarity />
      </body>
    </html>
  );
}
