import { motion } from "motion/react";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Estudio del proyecto",
      desc: "Análisis preliminar, toma de medidas, encaje de necesidades y valoración de viabilidad. Conceptualización inicial enfocada en tus objetivos."
    },
    {
      number: "02",
      title: "Planificación técnica",
      desc: "Desarrollo de planos de estado reformado, infografías, selección de materiales y presupuesto detallado por partidas cerradas."
    },
    {
      number: "03",
      title: "Ejecución de obra",
      desc: "Gestión integral con Project Manager asignado. Coordinación de todos los oficios, control de calidad continuo y cumplimiento riguroso de normativas."
    },
    {
      number: "04",
      title: "Entrega final",
      desc: "Limpieza profesional, revisión de detalles (punch list) y entrega llave en mano con garantías de todos los elementos instalados."
    }
  ];

  return (
    <section id="metodo" className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
           <span className="text-xs tracking-widest text-slate-500 uppercase font-medium mb-3 block">El Método Levante</span>
           <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight">
              Trabajo estructurado.<br />
              <span className="font-semibold">Resultados predecibles.</span>
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-6 lg:pl-0 lg:pt-8"
            >
              {/* Vertical line for mobile */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 lg:hidden"></div>
              {/* Horizontal line for desktop */}
              <div className="hidden lg:block absolute left-0 right-0 top-0 h-px bg-slate-200"></div>
              
              {/* Node dot */}
              <div className="absolute left-[-4px] lg:left-0 lg:top-[-4px] w-2 h-2 bg-slate-900 rounded-full lg:transform lg:-translate-y-1/2"></div>
              
              <div className="mb-4 pt-1 lg:pt-0">
                <span className="font-serif text-4xl text-slate-300 font-light block mb-4">{step.number}</span>
                <h3 className="text-lg font-medium text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 font-light text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
