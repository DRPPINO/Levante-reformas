import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export default function WhatsAppSticky() {
  return (
    <motion.a
      href="https://wa.me/34600000000?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20un%20presupuesto"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2 group-hover:mr-1 transition-all duration-300 ease-in-out font-medium text-sm">
        Conversemos
      </span>
    </motion.a>
  );
}
