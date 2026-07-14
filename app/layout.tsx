import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import LanguageToggle from "@/components/LanguageToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  formatDetection: { telephone: false, date: false, email: false, address: false },
  title: "Horizon Tech Solutions Ltd. | Custom Software & AI Solutions",
  description:
    "Horizon Tech Solutions develops custom software, AI-powered applications, and cloud solutions for startups and growing businesses. Build scalable digital products that accelerate growth.",
  keywords: [
    "custom software development",
    "AI applications",
    "cloud solutions",
    "mobile app development",
    "web development",
    "business automation",
    "UI/UX design",
  ],
  authors: [{ name: "Horizon Tech Solutions Ltd." }],
  openGraph: {
    title: "Horizon Tech Solutions Ltd.",
    description:
      "Custom software, AI-powered applications, and cloud solutions for startups and growing businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#0A0F1E] text-white antialiased font-sans">
        <LocaleProvider>
          <LanguageToggle />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}