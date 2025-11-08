export const playAddToCartSound = () => {
  const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3")
  audio.volume = 0.3
  audio.play().catch((error) => console.error("Error playing add sound:", error))
}

export const playRemoveFromCartSound = () => {
  const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2868/2868-preview.mp3")
  audio.volume = 0.3
  audio.play().catch((error) => console.error("Error playing remove sound:", error))
}
