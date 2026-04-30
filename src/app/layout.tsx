import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrivacyBanner from "@/components/PrivacyBanner";
import { Web3Provider } from "@/context/Web3Provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AnonSwap - Échange Décentralisé",
  description: "Échangez des cryptomonnaies de manière anonyme sur Ethereum, Base, Arbitrum, Polygon et plus encore. Un protocole d'échange décentralisé axé sur la confidentialité.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Web3Provider>
          <Header />
          <main className="flex-1 bg-white dark:bg-gray-950">{children}</main>
          <Footer />
          <PrivacyBanner />
        </Web3Provider>
      </body>
    </html>
  );
}
