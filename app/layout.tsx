import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LenisSmoothScrollProvider } from "@/components/LenisSmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Innovative Ortho",
  description:
    "Premium showcase of orthopedic innovations, instruments, techniques, and research from our hospital's orthopedic department.",
  keywords: [
    "orthopedic",
    "innovations",
    "instruments",
    "medical",
    "research",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfairDisplay.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <LenisSmoothScrollProvider>
            <Navbar />
            <main>{children}</main>
          </LenisSmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
