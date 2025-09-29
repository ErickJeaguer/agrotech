import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/layout/navigation"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata = {
  title: "AGROTECH - Tecnología Agrícola",
  description: "Innovación para el campo del futuro - Marketplace agrícola",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} antialiased`}>
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  )
}
