import "./globals.css"
import { ThemeProvider } from "@teispace/next-themes"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Toaster } from "react-hot-toast"
import DotPatternBackground from "@/components/dot-pattern-bg"
import Navbar from "@/components/landing/navbar"

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"]
})

export const metadata: Metadata = {
    title: "Shizukana",
    description: "Stream & Downloads Anime"
}

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode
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
    )
}
