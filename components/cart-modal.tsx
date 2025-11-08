"use client"

import { useState } from "react"
import { X, Trash2, Plus, Minus, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CartItem } from "@/hooks/use-cart"
import { generateWhatsAppMessage, getWhatsAppLink } from "@/lib/whatsapp-utils"
import { useToast } from "@/hooks/use-toast"
import { playRemoveFromCartSound } from "@/lib/audio-utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface CartModalProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemoveItem: (id: number) => void
  total: number
}

export function CartModal({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, total }: CartModalProps) {
  const { toast } = useToast()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<{ id: number; name: string } | null>(null)

  if (!isOpen) return null

  const parsePrice = (price: number | undefined): number => {
    if (typeof price === "number" && !Number.isNaN(price)) {
      return price
    }
    return 0
  }

  const calculatePrices = () => {
    const regularItems = items.filter((item) => !item.isCustomArrangement)
    const customArrangements = items.filter((item) => item.isCustomArrangement)

    let regularSubtotal = 0
    const INDIVIDUAL_DISCOUNT = 3
    let regularDiscountAmount = 0

    regularItems.forEach((item) => {
      const price = parsePrice(item.price)
      const quantity = item.quantity || 0
      const itemSubtotal = price * quantity
      regularSubtotal += itemSubtotal

      if (quantity >= 3) {
        const itemDiscount = INDIVIDUAL_DISCOUNT * quantity
        regularDiscountAmount += itemDiscount
      }
    })

    const regularAdjustedSubtotal = regularSubtotal - regularDiscountAmount
    const regularIgv = regularAdjustedSubtotal * 0.18

    let customTotal = 0
    customArrangements.forEach((item) => {
      customTotal += parsePrice(item.price) * (item.quantity || 0)
    })

    const subtotal = regularSubtotal + customTotal
    const discountAmount = regularDiscountAmount
    const adjustedSubtotal = regularAdjustedSubtotal + customTotal
    const igv = regularIgv
    const finalTotal = regularAdjustedSubtotal + regularIgv + customTotal

    return {
      subtotal,
      discountAmount,
      adjustedSubtotal,
      igv,
      finalTotal,
      hasCustomArrangements: customArrangements.length > 0,
      customTotal,
    }
  }

  const prices = calculatePrices()

  const handleWhatsAppOrder = () => {
    const message = generateWhatsAppMessage(items, prices)
    const whatsappLink = getWhatsAppLink(message)
    window.open(whatsappLink, "_blank")
  }

  const handleRemoveClick = (id: number, name: string) => {
    setItemToDelete({ id, name })
    setShowDeleteDialog(true)
  }

  const confirmRemove = () => {
    if (itemToDelete) {
      onRemoveItem(itemToDelete.id)
      playRemoveFromCartSound()
      setShowDeleteDialog(false)
      setItemToDelete(null)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background z-50 shadow-lg flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">Tu Carrito</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
            <X className="w-6 h-6 text-foreground" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-muted-foreground text-lg">Tu carrito está vacío</p>
              <p className="text-sm text-muted-foreground mt-2">Agrega algunos arreglos florales</p>
            </div>
          ) : (
            items.map((item) => {
              const itemPrice = parsePrice(item.price)
              const quantity = item.quantity || 0

              return (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-border">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg bg-muted"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <p className="text-sm text-primary font-bold mt-1">S/ {itemPrice.toFixed(2)}</p>

                    {!item.isCustomArrangement && quantity >= 3 && (
                      <p className="text-xs text-green-600 font-semibold mt-1">
                        Descuento: -S/ {(3 * quantity).toFixed(2)}
                      </p>
                    )}

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => onUpdateQuantity(item.id as number, quantity - 1)}
                        className="p-1 hover:bg-muted rounded transition-colors"
                      >
                        <Minus className="w-4 h-4 text-foreground" />
                      </button>
                      <span className="w-8 text-center text-foreground font-medium">{quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id as number, quantity + 1)}
                        className="p-1 hover:bg-muted rounded transition-colors"
                      >
                        <Plus className="w-4 h-4 text-foreground" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemoveClick(item.id as number, item.name)}
                    className="p-1 hover:bg-red-50 dark:hover:bg-red-950 rounded transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-foreground">
                <span>Subtotal:</span>
                <span>S/ {prices.subtotal.toFixed(2)}</span>
              </div>

              {prices.discountAmount > 0 && (
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Descuento (S/ 3 por producto):</span>
                  <span>-S/ {prices.discountAmount.toFixed(2)}</span>
                </div>
              )}

              {prices.hasCustomArrangements && (
                <div className="flex justify-between text-muted-foreground text-xs italic">
                  <span>* Arreglos personalizados incluyen IGV</span>
                </div>
              )}

              <div className="flex justify-between text-foreground">
                <span>Subtotal con descuento:</span>
                <span>S/ {prices.adjustedSubtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between border-t border-border pt-2 text-foreground">
                <span>IGV (18%):</span>
                <span>S/ {prices.igv.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-border">
              <span className="text-lg font-semibold text-foreground">Total:</span>
              <span className="text-2xl font-bold text-primary">S/ {prices.finalTotal.toFixed(2)}</span>
            </div>

            <Button
              onClick={handleWhatsAppOrder}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Hacer Pedido vía WhatsApp
            </Button>
            <Button variant="outline" className="w-full bg-transparent" onClick={onClose}>
              Seguir Comprando
            </Button>
          </div>
        )}
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900 rounded-full">
                <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
            </div>
            <AlertDialogDescription>
              ¿Estás seguro de que deseas eliminar "{itemToDelete?.name}" del carrito?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRemove} className="bg-red-600 hover:bg-red-700">
              Sí, eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
