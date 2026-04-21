import { motion } from "motion/react";
import { Home, Hammer, Droplets, Zap, Sun, Palette } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Home className="w-6 h-6 text-slate-800" />,
      title: "Construcción",
      items: ["Reformas integrales", "Obra nueva", "Rehabilitación", "Locales comerciales"]
    },
    {
      icon: <Hammer className="w-6 h-6 text-slate-800" />,
      title: "Carpintería y muebles",
      items: ["Muebles a medida", "Armarios empotrados", "Puertas interiores", "Revestimientos de madera"]
    },
    {
      icon: <Droplets className="w-6 h-6 text-slate-800" />,
      title: "Cocinas y baños",
      items: ["Diseño de cocinas", "Reformas de baños", "Instalación de mobiliario"]
    },
    {
      icon: <Zap className="w-6 h-6 text-slate-800" />,
      title: "Instalaciones",
      items: ["Electricidad", "Fontanería", "Climatización"]
    },
    {
      icon: <Sun className="w-6 h-6 text-slate-800" />,
      title: "Energía",
      items: ["Placas solares", "Eficiencia energética"]
    },
    {
      icon: <Palette className="w-6 h-6 text-slate-800" />,
      title: "Interiorismo",
      items: ["Diseño de interiores", "Redistribución de espacios"]
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-[#f8f9fa] border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:flex md:justify-between md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs tracking-widest text-slate-500 uppercase font-medium mb-3 block">Nuestras Disciplinas</span>
            <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight">
              Especialistas en cada fase <br className="hidden md:block"/> del proyecto
            </h2>
          </div>
          <div className="mt-6 md:mt-0 max-w-sm text-slate-600 font-light text-sm">
            Controlamos todas las partidas de la obra con equipos propios para garantizar precisión, calidad constructiva y cumplimiento de plazos.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-sm mb-6 group-hover:bg-slate-900 transition-colors">
                {/* Clone element to change color on group hover */}
                <div className="text-slate-700 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-medium text-slate-900 mb-4">{service.title}</h3>
              <ul className="space-y-3">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-start text-slate-600 font-light text-sm">
                    <span className="mr-2 text-orange-500 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
