import { motion } from "motion/react";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
          alt="Interiorismo minimalista moderno"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium tracking-wider mb-6">
              ESTUDIO DE ARQUITECTURA & OBRAS
            </span>
            <h1 className="text-5xl md:text-7xl font-semibold text-white tracking-tight leading-[1.05] mb-6">
              Reformas e Interiorismo en el Levante
            </h1>
            <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl leading-relaxed mb-10">
              Diseñamos y ejecutamos proyectos de reforma, interiorismo y construcción con enfoque técnico y estético.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <a
                href="#contacto"
                className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded font-medium flex items-center gap-2 transition-colors w-full sm:w-auto justify-center"
              >
                Solicitar presupuesto
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="flex items-center gap-6 mt-4 sm:mt-0">
                <a
                  href="https://wa.me/34600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white hover:text-orange-400 transition-colors group"
                >
                  <div className="bg-white/10 p-2 rounded-full group-hover:bg-white/20 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-sm">WhatsApp</span>
                </a>
                <a
                  href="tel:+34600000000"
                  className="flex items-center gap-2 text-white hover:text-orange-400 transition-colors group"
                >
                  <div className="bg-white/10 p-2 rounded-full group-hover:bg-white/20 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-sm">Llamar ahora</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
