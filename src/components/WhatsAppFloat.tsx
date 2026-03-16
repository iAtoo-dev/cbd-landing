import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";
import { motion } from "framer-motion";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_30px_rgba(37,211,102,0.6)] hover:scale-110 transition-all duration-300 group"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <div className="absolute inset-0 w-full h-full rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:opacity-40" />
      <MessageCircle className="w-8 h-8 relative z-10" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-card text-foreground text-sm font-semibold px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 shadow-xl pointer-events-none hidden md:block">
        Obtenir un devis
      </span>
    </motion.a>
  );
}
