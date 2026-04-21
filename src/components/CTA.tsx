import { motion } from "motion/react";
import { MessageCircle, FileText } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 bg-[#0a0a0a] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-8 leading-tight">
            Transforma tu vivienda o negocio con un <span className="font-semibold">equipo especializado en reformas e interiorismo.</span>
          </h2>
          
          <div className="w-16 h-px bg-slate-700 mx-auto mb-10"></div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="#contacto"
              className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded font-medium flex items-center justify-center gap-2 transition-colors w-full sm:w-auto"
            >
              <FileText className="w-5 h-5" />
              Pedir Presupuesto
            </a>
            <a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border border-slate-600 hover:border-slate-400 hover:bg-slate-800 text-white px-8 py-4 rounded font-medium flex items-center justify-center gap-2 transition-all w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
