import "./globals.css";
import type { Metadata } from "next";
import { Literata, Noto_Serif_TC, Public_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sans = Public_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Literata({ subsets: ["latin"], variable: "--font-serif" });
const hanzi = Noto_Serif_TC({
  weight: "700",
  variable: "--font-hanzi",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Tzu Chi Collegiate Association at Texas A&M",
    template: "%s | TCCA at Texas A&M",
  },
  description:
    "The Texas A&M chapter of Tzu Chi. Students volunteering together in Bryan–College Station since 2012.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${hanzi.variable}`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
