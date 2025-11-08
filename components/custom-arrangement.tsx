"use client"

import { useState } from "react"
import { Plus, Minus, Trash2, ShoppingCart, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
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

interface Flower {
  id: string
  name: string
  price: number
  color: string
}

const availableFlowers: Flower[] = [
  { id: "rosa", name: "Rosa", price: 3.5, color: "Rojo" },
  { id: "clavel", name: "Clavel", price: 2, color: "Variados" },
  { id: "girasol", name: "Girasol", price: 2.5, color: "Amarillo" },
  { id: "lirio", name: "Lirio", price: 4, color: "Blanco/Rosa" },
  { id: "tulipan", name: "Tulipán", price: 3, color: "Variados" },
  { id: "margarita", name: "Margarita", price: 2, color: "Blanco/Amarillo" },
  { id: "orquidea", name: "Orquídea", price: 5, color: "Variados" },
  { id: "dalia", name: "Dalia", price: 4.5, color: "Variados" },
  { id: "peonia", name: "Peonía", price: 5.5, color: "Rosa/Blanco" },
  { id: "gardenia", name: "Gardenia", price: 4, color: "Blanco" },
  { id: "anturio", name: "Anturio", price: 6, color: "Rojo" },
  { id: "iris", name: "Iris", price: 3.5, color: "Morado/Azul" },
  { id: "fresia", name: "Fresia", price: 3, color: "Variados" },
  { id: "crisantemo", name: "Crisantemo", price: 2.5, color: "Variados" },
  { id: "lila", name: "Lila", price: 4, color: "Morado/Blanco" },
  { id: "azucena", name: "Azucena", price: 4.5, color: "Blanco/Amarillo" },
  { id: "hortensia", name: "Hortensia", price: 5, color: "Azul/Rosa" },
  { id: "begonia", name: "Begonia", price: 2.5, color: "Variados" },
  { id: "alstroemeria", name: "Alstroemeria", price: 3.5, color: "Variados" },
  { id: "ranunculo", name: "Ranúnculo", price: 4, color: "Pastel" },
  { id: "eustoma", name: "Eustoma", price: 4.5, color: "Morado/Blanco" },
  { id: "narciso", name: "Narciso", price: 3, color: "Amarillo/Blanco" },
  { id: "protea", name: "Protea", price: 7, color: "Rosa/Naranja" },
  { id: "gerbera", name: "Gerbera", price: 3, color: "Variados" },
]

const LABOR_CHARGE = 8
const IGV_RATE = 0.18
const BULK_DISCOUNT = 3
const FLOWERS_PER_PAGE = 12

export function CustomArrangement() {
  const [selectedFlowers, setSelectedFlowers] = useState<{ flower: Flower; quantity: number }[]>([])
  const [clientName, setClientName] = useState("")
  const [clientDescription, setClientDescription] = useState("")
  const [arrangementQuantity, setArrangementQuantity] = useState(1)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const { addItem } = useCart()

  const totalPages = Math.ceil(availableFlowers.length / FLOWERS_PER_PAGE)
  const startIndex = (currentPage - 1) * FLOWERS_PER_PAGE
  const endIndex = startIndex + FLOWERS_PER_PAGE
  const currentFlowers = availableFlowers.slice(startIndex, endIndex)

  const addFlower = (flower: Flower) => {
    const existing = selectedFlowers.find((f) => f.flower.id === flower.id)
    if (existing) {
      setSelectedFlowers(
        selectedFlowers.map((f) => (f.flower.id === flower.id ? { ...f, quantity: f.quantity + 1 } : f)),
      )
    } else {
      setSelectedFlowers([...selectedFlowers, { flower, quantity: 1 }])
    }
  }

  const removeFlower = (flowerId: string) => {
    setSelectedFlowers(selectedFlowers.filter((f) => f.flower.id !== flowerId))
  }

  const updateQuantity = (flowerId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFlower(flowerId)
    } else {
      setSelectedFlowers(selectedFlowers.map((f) => (f.flower.id === flowerId ? { ...f, quantity } : f)))
    }
  }

  const flowersCost = selectedFlowers.reduce((sum, f) => sum + f.flower.price * f.quantity, 0)
  const totalFlowers = selectedFlowers.reduce((sum, f) => sum + f.quantity, 0)

  const subtotalPerArrangement = flowersCost + LABOR_CHARGE

  const flowersWithDiscount = selectedFlowers.filter((f) => f.quantity >= 3)
  const discountPerArrangement = flowersWithDiscount.reduce((sum, f) => sum + f.quantity * BULK_DISCOUNT, 0)
  const discountedSubtotal = subtotalPerArrangement - discountPerArrangement

  const subtotal = discountedSubtotal * arrangementQuantity
  const igv = subtotal * IGV_RATE
  const totalPrice = subtotal + igv
  const totalDiscountAmount = discountPerArrangement * arrangementQuantity

  const handleOrderViaWhatsApp = () => {
    if (selectedFlowers.length === 0) {
      setErrorMessage("Por favor selecciona al menos una flor")
      setShowErrorDialog(true)
      return
    }

    const flowersList = selectedFlowers.map((f) => `${f.quantity}x ${f.flower.name} (${f.flower.color})`).join("\n")

    let message = `Hola soy ${clientName || "Cliente"}\n\nme gustaría hacer un pedido de arreglo floral personalizado:\n\n${flowersList}\n\n- Total de flores: ${totalFlowers}`
    message += `\n\nDetalles del precio:\n- Costo de flores: S/. ${flowersCost.toFixed(2)}`
    message += `\n- Mano de obra: S/. ${LABOR_CHARGE.toFixed(2)}`
    message += `\n- Subtotal por arreglo: S/. ${subtotalPerArrangement.toFixed(2)}`

    if (totalDiscountAmount > 0) {
      const discountFlowers = flowersWithDiscount.map((f) => f.flower.name).join(", ")
      message += `\n- Descuento 3 soles por flor (${discountFlowers}): -S/. ${totalDiscountAmount.toFixed(2)}`
      message += `\n- Subtotal con descuento: S/. ${(subtotal).toFixed(2)}`
    }

    message += `\n- Cantidad de arreglos: ${arrangementQuantity}`
    message += `\n- Subtotal: S/. ${subtotal.toFixed(2)}`
    message += `\n- IGV (18%): S/. ${igv.toFixed(2)}`
    message += `\n- TOTAL: S/. ${totalPrice.toFixed(2)}`

    if (clientDescription.trim()) {
      message += `\n\n- Detalles del arreglo:\n${clientDescription}`
    }

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/51992094756?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  const handleAddToCart = () => {
    if (selectedFlowers.length === 0) {
      setErrorMessage("Por favor selecciona al menos una flor")
      setShowErrorDialog(true)
      return
    }

    const flowerNames = selectedFlowers.map((f) => `${f.quantity}x ${f.flower.name}`).join(", ")
    const flowersList = selectedFlowers.map((f) => `${f.quantity}x ${f.flower.name} (${f.flower.color})`).join("\n")

    addItem({
      id: `custom-${Date.now()}`,
      name: `Arreglo Personalizado: ${flowerNames}`,
      price: totalPrice,
      image: "/custom-floral-arrangement.jpg",
      quantity: 1,
      isCustomArrangement: true,
      customArrangementDetails: {
        flowersList,
        totalFlowers,
        flowersCost,
        laborCharge: LABOR_CHARGE,
        subtotalPerArrangement,
        discountAmount: totalDiscountAmount,
        subtotal,
        igv,
        totalPrice,
        clientName: clientName || "Cliente",
        clientDescription,
      },
    })

    playAddToCartSound()
    setSelectedFlowers([])
    setClientName("")
    setClientDescription("")
    setArrangementQuantity(1)
    setShowSuccessDialog(true)
  }

  return (
    <section id="arreglos-personalizados" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Crea tu Arreglo Personalizado</h2>
          <p className="text-lg text-muted-foreground">Selecciona tus flores favoritas y crea un arreglo único</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Selector de flores */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg p-6 shadow-lg">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Selecciona tus flores</h3>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {currentFlowers.map((flower) => (
                  <button
                    key={flower.id}
                    onClick={() => addFlower(flower)}
                    className="p-4 border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left"
                  >
                    <p className="font-semibold text-foreground">{flower.name}</p>
                    <p className="text-sm text-muted-foreground">{flower.color}</p>
                    <p className="text-lg font-bold text-primary mt-2">S/. {flower.price.toFixed(2)}</p>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4 mb-8">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Anterior
                </button>
                <span className="text-sm text-muted-foreground">
                  Página {currentPage} de {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Datos del cliente */}
              <div className="border-t border-border pt-6">
                <h4 className="text-lg font-semibold text-foreground mb-4">Tus datos</h4>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <textarea
                    placeholder="Describe cómo quieres tu arreglo floral (colores, estilo, ocasión, etc.)"
                    value={clientDescription}
                    onChange={(e) => setClientDescription(e.target.value)}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Resumen del arreglo */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg p-6 shadow-lg sticky top-24">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Tu Arreglo</h3>

              {selectedFlowers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">Selecciona flores para crear tu arreglo</p>
              ) : (
                <>
                  <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                    {selectedFlowers.map((item) => (
                      <div key={item.flower.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex-1">
                          <p className="font-semibold text-foreground text-sm">{item.flower.name}</p>
                          <p className="text-xs text-muted-foreground">
                            S/. {(item.flower.price * item.quantity).toFixed(2)}
                          </p>
                          {item.quantity >= 3 && (
                            <p className="text-xs text-green-600 font-semibold">
                              Descuento: -S/. {(BULK_DISCOUNT * item.quantity).toFixed(2)} ({item.quantity} × S/.{" "}
                              {BULK_DISCOUNT})
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.flower.id, item.quantity - 1)}
                            className="p-1 hover:bg-background rounded transition-colors"
                          >
                            <Minus className="w-4 h-4 text-foreground" />
                          </button>
                          <span className="w-6 text-center font-semibold text-foreground">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.flower.id, item.quantity + 1)}
                            className="p-1 hover:bg-background rounded transition-colors"
                          >
                            <Plus className="w-4 h-4 text-foreground" />
                          </button>
                          <button
                            onClick={() => removeFlower(item.flower.id)}
                            className="p-1 hover:bg-red-500/10 rounded transition-colors ml-2"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 mb-4">
                    <label className="text-sm font-semibold text-foreground mb-2 block">Cantidad de arreglos:</label>
                    <div className="flex items-center gap-2 mb-4">
                      <button
                        onClick={() => setArrangementQuantity(Math.max(1, arrangementQuantity - 1))}
                        className="p-1 hover:bg-muted rounded transition-colors"
                      >
                        <Minus className="w-4 h-4 text-foreground" />
                      </button>
                      <span className="w-8 text-center font-semibold text-foreground">{arrangementQuantity}</span>
                      <button
                        onClick={() => setArrangementQuantity(arrangementQuantity + 1)}
                        className="p-1 hover:bg-muted rounded transition-colors"
                      >
                        <Plus className="w-4 h-4 text-foreground" />
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 mb-6 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Costo de flores:</span>
                      <span className="font-semibold text-foreground">S/. {flowersCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Mano de obra:</span>
                      <span className="font-semibold text-foreground">S/. {LABOR_CHARGE.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal por arreglo:</span>
                      <span className="font-semibold text-foreground">S/. {subtotalPerArrangement.toFixed(2)}</span>
                    </div>
                    {totalDiscountAmount > 0 && (
                      <div className="flex justify-between text-sm bg-green-50 p-2 rounded">
                        <span className="text-green-700 font-semibold">Descuento por mayor (S/. 3 por flor):</span>
                        <span className="font-semibold text-green-700">-S/. {totalDiscountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total flores:</span>
                      <span className="font-semibold text-foreground">{totalFlowers}</span>
                    </div>
                    <div className="flex justify-between text-sm border-t border-border pt-2 mt-2">
                      <span className="text-muted-foreground">Cantidad de arreglos:</span>
                      <span className="font-semibold text-foreground">{arrangementQuantity}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="font-semibold text-foreground">S/. {subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">IGV (18%):</span>
                      <span className="font-semibold text-foreground">S/. {igv.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-border">
                      <span className="text-lg font-bold text-foreground">Total:</span>
                      <span className="text-2xl font-bold text-primary">S/. {totalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={handleAddToCart}
                      className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
                    >
                      Agregar al Carrito
                    </button>
                    <button
                      onClick={handleOrderViaWhatsApp}
                      className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Pedir vía WhatsApp
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <AlertDialogTitle>¡Arreglo agregado al carrito!</AlertDialogTitle>
            </div>
            <AlertDialogDescription>
              Tu arreglo personalizado se ha agregado exitosamente al carrito de compras.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Aceptar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showErrorDialog} onOpenChange={setShowErrorDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900 rounded-full">
                <ShoppingCart className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <AlertDialogTitle>Error</AlertDialogTitle>
            </div>
            <AlertDialogDescription>{errorMessage}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Aceptar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
