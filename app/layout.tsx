import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { CartProvider } from "@/hooks/use-cart"
import { Toaster } from "@/components/ui/toaster"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Floristería Lourdes - Flores Frescas y Arreglos Hermosos",
  description:
    "Descubre nuestros hermosos arreglos florales para cada ocasión. Flores frescas, diseño elegante y entrega rápida.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        <CartProvider>{children}</CartProvider>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
