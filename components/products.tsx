"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { ShoppingCart } from "lucide-react"
import { playAddToCartSound } from "@/lib/audio-utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const products = [
  {
    id: 1,
    name: "Rosas Románticas",
    description: "Arreglo elegante con rosas rojas y blancas",
    price: 18,
    image: "/red-and-white-roses-bouquet.jpg",
  },
  {
    id: 2,
    name: "Peonías Delicadas",
    description: "Hermosas peonías en tonos pastel",
    price: 16,
    image: "/pink-peonies-arrangement.jpg",
  },
  {
    id: 3,
    name: "Girasoles Alegres",
    description: "Radiantes girasoles para iluminar el día",
    price: 15,
    image: "/sunflowers-bouquet-bright.jpg",
  },
  {
    id: 4,
    name: "Lirios Sofisticados",
    description: "Elegantes lirios blancos y morados",
    price: 20,
    image: "/white-and-purple-lilies.jpg",
  },
]

export function Products() {
  const { addItem } = useCart()
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [addedProductName, setAddedProductName] = useState("")

  const handleAddToCart = (product: (typeof products)[0]) => {
    addItem({
      id: `${product.id}-${Date.now()}`,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
    playAddToCartSound()
    setAddedProductName(product.name)
    setShowSuccessDialog(true)
  }

  return (
    <section id="productos" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Nuestros Arreglos Florales
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada arreglo es creado con amor y cuidado, utilizando flores frescas de la mejor calidad
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 space-y-3">
                <h3 className="font-semibold text-foreground text-lg">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.description}</p>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-xl font-bold text-primary">S/. {product.price.toFixed(2)}</span>
                  <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => handleAddToCart(product)}>
                    Agregar
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                <ShoppingCart className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <AlertDialogTitle>¡Producto agregado al carrito!</AlertDialogTitle>
            </div>
            <AlertDialogDescription>
              {addedProductName} se ha agregado exitosamente a tu carrito de compras.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Aceptar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
