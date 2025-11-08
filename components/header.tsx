"use client"

import { useState } from "react"
import { Menu, X, ShoppingCart } from "lucide-react"
import { CartModal } from "@/components/cart-modal"
import { useCart } from "@/hooks/use-cart"
import Image from "next/image"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { items, removeItem, updateQuantity, total } = useCart()

  return (
    <>
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-pink-200">
                <Image
                  src="/logo-floreria-lourdes-new.png"
                  alt="Florería Lourdes Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-semibold text-foreground">Lourdes</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8">
              <a href="#productos" className="text-foreground hover:text-primary transition-colors">
                Productos
              </a>
              <a href="#tiktok" className="text-foreground hover:text-primary transition-colors">
                Videos
              </a>
              <a href="#arreglos-personalizados" className="text-foreground hover:text-primary transition-colors">
                Personalizado
              </a>
              <a href="#nosotros" className="text-foreground hover:text-primary transition-colors">
                Nosotros
              </a>
              <a href="#contacto" className="text-foreground hover:text-primary transition-colors">
                Contacto
              </a>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-foreground hover:text-primary transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center text-xs font-bold text-white">
                    {items.length}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <nav className="md:hidden pb-4 flex flex-col gap-3">
              <a href="#productos" className="text-foreground hover:text-primary transition-colors">
                Productos
              </a>
              <a href="#tiktok" className="text-foreground hover:text-primary transition-colors">
                Videos
              </a>
              <a href="#arreglos-personalizados" className="text-foreground hover:text-primary transition-colors">
                Personalizado
              </a>
              <a href="#nosotros" className="text-foreground hover:text-primary transition-colors">
                Nosotros
              </a>
              <a href="#contacto" className="text-foreground hover:text-primary transition-colors">
                Contacto
              </a>
            </nav>
          )}
        </div>
      </header>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        total={total}
      />
    </>
  )
}
