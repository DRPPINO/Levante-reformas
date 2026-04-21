import { motion } from "motion/react";

export default function Intro() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight leading-tight">
              Transformamos espacios. <br/>
              <span className="font-semibold text-slate-900">Elevamos tu calidad de vida.</span>
            </h2>
            <div className="w-12 h-1 bg-orange-500 rounded-full"></div>
            <div className="space-y-6 text-slate-600 text-lg font-light leading-relaxed">
              <p>
                En <strong className="font-medium text-slate-900">Levante Reformas</strong>, somos un equipo consolidado de arquitectos, técnicos de obra e interioristas especializados en crear espacios que combinan el máximo rigor técnico con un diseño impecable.
              </p>
              <p>
                Nuestro enfoque está basado en el control absoluto del proceso: desde la primera idea de diseño hasta el último remate de ejecución. Realizamos trabajos de <strong>reformas en Castellón</strong> y <strong>reformas en Tarragona</strong>, ofreciendo un servicio llave en mano donde la calidad de los materiales y la precisión de los acabados son innegociables.
              </p>
              <p>
                Si buscas un servicio de <strong>interiorismo en el Levante</strong> o una reforma integral llevada a cabo por profesionales serios, con plazos cerrados y un estándar de ejecución superior, somos tu estudio.
              </p>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-light text-slate-900">+15</span>
                <span className="text-xs tracking-widest text-slate-500 uppercase font-medium mt-1">Años de experiencia</span>
              </div>
              <div className="w-px h-12 bg-slate-200"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-light text-slate-900">+300</span>
                <span className="text-xs tracking-widest text-slate-500 uppercase font-medium mt-1">Obras entregadas</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000"
                alt="Detalle de interiorismo minimalista en salón"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 aspect-square bg-white p-2 shadow-xl hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400"
                alt="Planos arquitectónicos y mesa de trabajo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover border border-slate-100"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
