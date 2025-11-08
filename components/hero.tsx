"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CatalogModal } from "@/components/catalog-modal"

export function Hero() {
  const [isCatalogOpen, setIsCatalogOpen] = useState(false)

  return (
    <>
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Flores que expresan tus sentimientos
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Descubre nuestros hermosos arreglos florales, cuidadosamente diseñados para cada ocasión especial, elegancia garantizada.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base"
                  onClick={() => setIsCatalogOpen(true)}
                >
                  Explorar Catálogo
                </Button>
                <Button
                  variant="outline"
                  className="px-8 py-6 text-base border-primary text-primary hover:bg-primary/5 bg-transparent"
                  onClick={() => {
                    const contactSection = document.getElementById("contacto")
                    contactSection?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  Contactar
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-96 md:h-full">
              <img
                src="/beautiful-floral-arrangement-roses-and-peonies.jpg"
                alt="Arreglo floral hermoso"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <CatalogModal isOpen={isCatalogOpen} onClose={() => setIsCatalogOpen(false)} />
    </>
  )
}
