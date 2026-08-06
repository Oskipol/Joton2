import type { Metadata } from "next";
import { Hanken_Grotesk, Geist_Mono } from "next/font/google";
import { OpenPanelComponent } from "@openpanel/nextjs";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://joton.io"),
  title: {
    default: "Joton Cloud | Hosting WordPress, VPS, Domeny internetowe",
    template: "%s | Joton Cloud",
  },
  description: "Szukasz taniego i szybkiego hostingu dla WordPress? Testuj bezpłatnie przez 30 dni! Skorzystaj z oferty najlepszych rozwiązań i hostingowych. Wybierz pakiet skrojony na miarę Twoich potrzeb!",
  openGraph: {
    title: "Joton Cloud | Hosting WordPress, VPS, Domeny internetowe",
    description: "Szukasz taniego i szybkiego hostingu dla WordPress? Testuj bezpłatnie przez 30 dni! Skorzystaj z oferty najlepszych rozwiązań i hostingowych. Wybierz pakiet skrojony na miarę Twoich potrzeb!",
    url: "https://joton.io",
    siteName: "Joton Cloud",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://joton.io/img/ogimage.png",
        width: 1702,
        height: 630,
        alt: "Joton Cloud – Hosting WordPress, VPS, Domeny internetowe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Joton Cloud | Hosting WordPress, VPS, Domeny internetowe",
    description: "Szukasz taniego i szybkiego hostingu dla WordPress? Testuj bezpłatnie przez 30 dni!",
    images: ["https://joton.io/img/ogimage.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body className={`${hanken.variable} ${geistMono.variable} antialiased`}>
        <OpenPanelComponent
          clientId={process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID!}
          apiUrl="https://stat.joton.cloud"
          trackScreenViews
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
