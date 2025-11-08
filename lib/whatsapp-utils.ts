import type { CartItem } from "@/hooks/use-cart"

export function generateWhatsAppMessage(
  items: CartItem[],
  prices: {
    subtotal: number
    discountAmount: number
    adjustedSubtotal: number
    igv: number
    finalTotal: number
  },
): string {
  const regularItems = items.filter((item) => !item.isCustomArrangement)
  const customArrangements = items.filter((item) => item.isCustomArrangement)

  let message = ""

  if (regularItems.length > 0) {
    message += "Hola, estoy interesada en comprar lo siguiente:\n\n"
    message += "*Productos del catálogo:*\n\n"

    const regularItemsList = regularItems
      .map((item) => {
        const price =
          typeof item.price === "number" ? item.price : Number.parseFloat(item.price.toString().replace(/[^0-9.]/g, ""))
        const itemTotal = price * item.quantity
        const hasDiscount = item.quantity >= 3
        const itemDiscount = hasDiscount ? 3 * item.quantity : 0

        let itemText = `• ${item.name}\n  Precio unitario: S/ ${price.toFixed(2)}\n  Cantidad: ${item.quantity}\n  Subtotal: S/ ${itemTotal.toFixed(2)}`

        if (hasDiscount) {
          itemText += `\n  Descuento: -S/ ${itemDiscount.toFixed(2)}`
        }

        return itemText
      })
      .join("\n\n")
    message += regularItemsList + "\n\n"
  }

  if (customArrangements.length > 0) {
    customArrangements.forEach((item) => {
      if (item.customArrangementDetails) {
        const details = item.customArrangementDetails

        message += `Hola soy ${details.clientName}\n\n`
        message += `me gustaría hacer un pedido de arreglo floral personalizado:\n\n`
        message += `${details.flowersList}\n\n`
        message += `- Total de flores: ${details.totalFlowers}\n\n`
        message += `Detalles del precio:\n`
        message += `- Costo de flores: S/. ${details.flowersCost.toFixed(2)}\n`
        message += `- Mano de obra: S/. ${details.laborCharge.toFixed(2)}\n`
        message += `- Subtotal por arreglo: S/. ${details.subtotalPerArrangement.toFixed(2)}\n`

        if (details.discountAmount > 0) {
          message += `- Descuento 3 soles por flor: -S/. ${details.discountAmount.toFixed(2)}\n`
          message += `- Subtotal con descuento: S/. ${details.subtotal.toFixed(2)}\n`
        }

        message += `- Cantidad de arreglos: 1\n`
        message += `- Subtotal: S/. ${details.subtotal.toFixed(2)}\n`
        message += `- IGV (18%): S/. ${details.igv.toFixed(2)}\n`
        message += `- TOTAL: S/. ${details.totalPrice.toFixed(2)}`

        if (details.clientDescription.trim()) {
          message += `\n\n- Detalles del arreglo:\n${details.clientDescription}`
        }
        message += "\n\n"
      }
    })
  }

  if (regularItems.length > 0) {
    message += "━━━━━━━━━━━━━━━━\n*Resumen del Pedido:*\n"
    message += `Subtotal: S/ ${prices.subtotal.toFixed(2)}\n`

    if (prices.discountAmount > 0) {
      message += `Descuento total: -S/ ${prices.discountAmount.toFixed(2)}\n`
      message += `Subtotal con descuento: S/ ${prices.adjustedSubtotal.toFixed(2)}\n`
    }

    message += `IGV (18%): S/ ${prices.igv.toFixed(2)}\n\n`
    message += `*Total a pagar: S/ ${prices.finalTotal.toFixed(2)}*`
  }

  return encodeURIComponent(message)
}

export function getWhatsAppLink(message: string, phoneNumber = "51992094756"): string {
  return `https://wa.me/${phoneNumber}?text=${message}`
}
