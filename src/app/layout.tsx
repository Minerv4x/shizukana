import "./globals.css";
import Navbar from "@/components/landing/navbar";
import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import DotPatternBackground from "@/components/dot-pattern-bg";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shizukana",
  description: "Stream & Downloads Anime",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} bg-background antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          // disableTransitionOnChange
        >
          <Navbar />
          <DotPatternBackground />
          {children}
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
