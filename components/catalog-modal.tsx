"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { X, ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react"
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

const catalogProducts = [
  {
    id: 101,
    name: "Rosas Románticas",
    description: "Arreglo elegante con rosas rojas y blancas",
    price: 18,
    image: "/elegant-red-and-white-roses-bouquet-arrangement.jpg",
  },
  {
    id: 102,
    name: "Peonías Delicadas",
    description: "Hermosas peonías en tonos pastel",
    price: 16,
    image: "/beautiful-pink-pastel-peonies-flower-arrangement.jpg",
  },
  {
    id: 103,
    name: "Girasoles Alegres",
    description: "Radiantes girasoles para iluminar el día",
    price: 15,
    image: "/bright-cheerful-sunflowers-bouquet.jpg",
  },
  {
    id: 104,
    name: "Lirios Sofisticados",
    description: "Elegantes lirios blancos y morados",
    price: 20,
    image: "/elegant-white-and-purple-lilies-arrangement.jpg",
  },
  {
    id: 105,
    name: "Tulipanes Vibrantes",
    description: "Coloridos tulipanes para alegrar cualquier espacio",
    price: 17,
    image: "/colorful-vibrant-tulips-bouquet.jpg",
  },
  {
    id: 106,
    name: "Orquídeas Exóticas",
    description: "Orquídeas premium en tonos variados",
    price: 24,
    image: "/exotic-premium-orchids-arrangement.jpg",
  },
  {
    id: 107,
    name: "Margaritas Frescas",
    description: "Arreglo fresco y natural con margaritas",
    price: 14,
    image: "/fresh-natural-daisies-bouquet.jpg",
  },
  {
    id: 108,
    name: "Lilas Perfumadas",
    description: "Hermosas lilas con aroma delicado",
    price: 19,
    image: "/beautiful-purple-lilacs-flower-arrangement.jpg",
  },
  {
    id: 109,
    name: "Claveles Tradicionales",
    description: "Clásicos claveles en colores variados",
    price: 13,
    image: "/classic-colorful-carnations-bouquet.jpg",
  },
  {
    id: 110,
    name: "Hortensias Elegantes",
    description: "Exuberantes hortensias en tonos azules",
    price: 22,
    image: "/elegant-blue-hydrangeas-flower-arrangement.jpg",
  },
  {
    id: 111,
    name: "Gerberas Coloridas",
    description: "Alegres gerberas en tonos brillantes",
    price: 16,
    image: "/cheerful-bright-gerbera-daisies-bouquet.jpg",
  },
  {
    id: 112,
    name: "Calas Modernas",
    description: "Sofisticadas calas blancas y rosadas",
    price: 21,
    image: "/modern-white-and-pink-calla-lilies-arrangement.jpg",
  },
  {
    id: 113,
    name: "Rosas Blancas Premium",
    description: "Elegantes rosas blancas puras",
    price: 25,
    image: "/premium-pure-white-roses-bouquet.jpg",
  },
  {
    id: 114,
    name: "Flores Silvestres",
    description: "Mezcla natural de flores del campo",
    price: 12,
    image: "/natural-wildflowers-meadow-bouquet.jpg",
  },
  {
    id: 115,
    name: "Azucenas Blancas",
    description: "Puras azucenas blancas fragantes",
    price: 23,
    image: "/pure-white-fragrant-lilies-arrangement.jpg",
  },
  {
    id: 116,
    name: "Ranúnculos Delicados",
    description: "Hermosos ranúnculos en tonos románticos",
    price: 18,
    image: "/delicate-romantic-ranunculus-flowers-bouquet.jpg",
  },
  {
    id: 117,
    name: "Dalias Espectaculares",
    description: "Impresionantes dalias en colores vibrantes",
    price: 20,
    image: "/spectacular-vibrant-dahlias-flower-arrangement.jpg",
  },
  {
    id: 118,
    name: "Lavanda Aromática",
    description: "Relajante lavanda con aroma natural",
    price: 15,
    image: "/aromatic-lavender-flowers-bouquet.jpg",
  },
  {
    id: 119,
    name: "Alstroemeria Multicolor",
    description: "Alstroemeria en variedad de colores",
    price: 14,
    image: "/multicolor-alstroemeria-flowers-bouquet.jpg",
  },
  {
    id: 120,
    name: "Rosas Rojas Pasión",
    description: "Clásicas rosas rojas de amor eterno",
    price: 19,
    image: "/classic-passionate-red-roses-bouquet.jpg",
  },
  {
    id: 121,
    name: "Gardenias Fragantes",
    description: "Delicadas gardenias blancas perfumadas",
    price: 26,
    image: "/fragrant-white-gardenia-flowers-arrangement.jpg",
  },
  {
    id: 122,
    name: "Anturios Tropicales",
    description: "Exóticos anturios rojos brillantes",
    price: 22,
    image: "/exotic-tropical-red-anthurium-flowers.jpg",
  },
  {
    id: 123,
    name: "Iris Elegantes",
    description: "Hermosos iris en tonos azul y morado",
    price: 18,
    image: "/elegant-blue-purple-iris-flowers-bouquet.jpg",
  },
  {
    id: 124,
    name: "Fresias Aromáticas",
    description: "Fresias multicolor con fragancia dulce",
    price: 16,
    image: "/aromatic-multicolor-freesia-flowers-bouquet.jpg",
  },
  {
    id: 125,
    name: "Crisantemos Asiáticos",
    description: "Crisantemos en tonos vibrantes",
    price: 14,
    image: "/vibrant-asian-chrysanthemum-flowers-arrangement.jpg",
  },
  {
    id: 126,
    name: "Lirios Asiáticos",
    description: "Lirios asiáticos en colores intensos",
    price: 21,
    image: "/intense-colored-asiatic-lilies-bouquet.jpg",
  },
  {
    id: 127,
    name: "Proteas Exóticas",
    description: "Únicas proteas sudafricanas",
    price: 28,
    image: "/exotic-south-african-protea-flowers-arrangement.jpg",
  },
  {
    id: 128,
    name: "Lirios Peruvianos",
    description: "Coloridos lirios peruanos o alstroemeria",
    price: 15,
    image: "/colorful-peruvian-lilies-alstroemeria-bouquet.jpg",
  },
  {
    id: 129,
    name: "Ranunculus Pastel",
    description: "Ranúnculos en suaves tonos pastel",
    price: 19,
    image: "/soft-pastel-ranunculus-flowers-bouquet.jpg",
  },
  {
    id: 130,
    name: "Eustomas Elegantes",
    description: "Refinados eustomas o lisianthus",
    price: 20,
    image: "/elegant-eustoma-lisianthus-flowers-arrangement.jpg",
  },
  {
    id: 131,
    name: "Flores de Cerezo",
    description: "Delicadas flores de cerezo japonés",
    price: 24,
    image: "/delicate-japanese-cherry-blossom-flowers.jpg",
  },
  {
    id: 132,
    name: "Narcisos Amarillos",
    description: "Alegres narcisos de primavera",
    price: 13,
    image: "/cheerful-yellow-spring-daffodils-narcissus-bouquet.jpg",
  },
]

const ITEMS_PER_PAGE = 8

interface CatalogModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CatalogModal({ isOpen, onClose }: CatalogModalProps) {
  const { addItem } = useCart()
  const [selectedProduct, setSelectedProduct] = useState<(typeof catalogProducts)[0] | null>(null)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [addedProductName, setAddedProductName] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  if (!isOpen) return null

  const handleAddToCart = (product: (typeof catalogProducts)[0]) => {
    addItem({ ...product, quantity: 1 })
    playAddToCartSound()
    setAddedProductName(product.name)
    setShowSuccessDialog(true)
  }

  const totalPages = Math.ceil(catalogProducts.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentProducts = catalogProducts.slice(startIndex, endIndex)

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-background rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 bg-background border-b border-border p-6 flex justify-between items-center z-10">
            <h2 className="text-3xl font-bold text-foreground">Catálogo Completo</h2>
            <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Cerrar">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto flex-1">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentProducts.map((product) => (
                <Card
                  key={product.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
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
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAddToCart(product)
                        }}
                      >
                        Agregar
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="lg"
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className="flex items-center gap-2 bg-transparent"
              >
                <ChevronLeft className="w-5 h-5" />
                Anterior
              </Button>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Página {currentPage} de {totalPages}
                </span>
              </div>

              <Button
                variant="outline"
                size="lg"
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 bg-transparent"
              >
                Siguiente
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-black/50 absolute inset-0" onClick={() => setSelectedProduct(null)} />
          <div className="bg-background rounded-2xl shadow-2xl max-w-2xl w-full relative z-10">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-2 gap-6 p-6">
              <div className="relative h-96 overflow-hidden rounded-lg bg-muted">
                <img
                  src={selectedProduct.image || "/placeholder.svg"}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-foreground">{selectedProduct.name}</h3>
                  <p className="text-lg text-muted-foreground">{selectedProduct.description}</p>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Precio:</p>
                    <p className="text-4xl font-bold text-primary">S/. {selectedProduct.price.toFixed(2)}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 py-6 text-base"
                    onClick={() => {
                      handleAddToCart(selectedProduct)
                      setSelectedProduct(null)
                    }}
                  >
                    Agregar al Carrito
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full py-6 text-base bg-transparent"
                    onClick={() => setSelectedProduct(null)}
                  >
                    Seguir Explorando
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
    </>
  )
}
