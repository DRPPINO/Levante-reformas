import { motion } from "motion/react";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Cumplieron los plazos prometidos. La obra se gestionó con profesionalidad desde el inicio y el nivel de acabados en la cocina fue excelente.",
      author: "Carlos M.",
      location: "Castellón"
    },
    {
      text: "El servicio de interiorismo nos solucionó problemas de espacio que no veíamos. Destaco la limpieza durante la obra y su seriedad.",
      author: "Laura G.",
      location: "Tarragona"
    },
    {
      text: "Un equipo muy técnico. Se encargaron de toda la fontanería y electricidad de nuestro local comercial sin desviarse del presupuesto.",
      author: "Andrés V.",
      location: "Benicàssim"
    }
  ];

  return (
    <section className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-light text-slate-900 tracking-tight text-center mb-16">
          Lo que dicen <span className="font-semibold">nuestros clientes</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 border border-slate-100 bg-slate-50 flex flex-col justify-between"
            >
              <div className="mb-8">
                {/* Minimalist quote mark */}
                <div className="text-4xl font-serif text-slate-300 leading-none mb-4">"</div>
                <p className="text-slate-600 font-light leading-relaxed text-sm">
                  {testi.text}
                </p>
              </div>
              <div>
                <p className="font-medium text-slate-900 text-sm">{testi.author}</p>
                <p className="text-xs text-slate-500">{testi.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
