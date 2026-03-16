import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const WHATSAPP_NUMBER = "33621902893"
export const WHATSAPP_MESSAGE = encodeURIComponent("Bonjour, je suis un professionnel et je souhaite obtenir un devis pour le déstockage de CBD.")

export function getWhatsAppLink() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`
}
