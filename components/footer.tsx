"use client"

import { Facebook, Instagram } from "lucide-react"
import { useState } from "react"
import { PrivacyModal } from "./privacy-modal"

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  )
}

export function Footer() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false)

  return (
    <>
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🌸</span>
                <span className="text-xl font-bold">Lourdes</span>
              </div>
              <p className="text-sm opacity-75">Flores frescas y arreglos hermosos para cada ocasión especial.</p>
            </div>

            {/* Company */}
            <div className="space-y-3">
              <h4 className="font-semibold">Empresa</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li>
                  <a href="#nosotros" className="hover:opacity-100 transition-opacity">
                    Sobre nosotros
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="hover:opacity-100 transition-opacity">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div className="space-y-4">
              <h4 className="font-semibold">Síguenos</h4>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/lourdesfloreriadesde1978/?locale=es_LA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-75 hover:opacity-100 transition-opacity"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/floreria_lourdes_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-75 hover:opacity-100 transition-opacity"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.tiktok.com/@artesaniaruth?is_from_webapp=1&sender_device=pc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-75 hover:opacity-100 transition-opacity"
                >
                  <TikTokIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm opacity-75">
            <p>&copy; 2025 Floristería Lourdes. Todos los derechos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <button onClick={() => setIsPrivacyModalOpen(true)} className="hover:opacity-100 transition-opacity">
                Términos
              </button>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyModal isOpen={isPrivacyModalOpen} onClose={() => setIsPrivacyModalOpen(false)} />
    </>
  )
}
