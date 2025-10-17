import type React from "react"
import type { Metadata } from "next"
import { Creepster, Cinzel } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const creepster = Creepster({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-creepster",
})

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
})

export const metadata: Metadata = {
  title: "El Mundo de Tim Burton - Para Mi Princesa Kim",
  description: "Un regalo especial para Kimberly",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${cinzel.variable} font-sans antialiased`}>
        <div className="fog-overlay" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
