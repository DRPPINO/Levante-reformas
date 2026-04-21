import { motion } from "motion/react";

export default function Portfolio() {
  const projects = [
    {
      title: "Cocina Moderna Minimalista",
      category: "Reforma Integral",
      image: "https://images.unsplash.com/photo-1556910103-1c02745a80fa?auto=format&fit=crop&q=80&w=1200",
      alt: "Reforma cocina moderna"
    },
    {
      title: "Baño Premium",
      category: "Interiorismo & Obra",
      image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=1200",
      alt: "Baño interior minimalista"
    },
    {
      title: "Salón con Iluminación Natural",
      category: "Interiorismo Minimalista",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
      alt: "Interior minimalista luz natural"
    },
    {
      title: "Armariada y Panelados",
      category: "Carpintería a Medida",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1200",
      alt: "Carpintería a medida interior"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:flex md:justify-between md:items-end">
          <div className="max-w-xl">
            <span className="text-xs tracking-widest text-slate-500 uppercase font-medium mb-3 block">Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-light text-slate-900 tracking-tight">
              Precisión <span className="font-semibold">arquitectónica.</span>
            </h2>
          </div>
          <div className="mt-6 md:mt-0">
            <a href="#contacto" className="text-sm font-medium text-slate-900 border-b border-slate-900 pb-1 hover:text-orange-500 hover:border-orange-500 transition-colors">
              Ver más en persona
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index % 2 === 0 ? 0 : 0.2 }}
              className={`group cursor-pointer ${index === 1 || index === 2 ? 'md:mt-16' : ''}`}
            >
              <div className="overflow-hidden aspect-[4/3] bg-slate-200 mb-6">
                <img 
                  src={project.image} 
                  alt={project.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-widest mb-2 block">{project.category}</span>
                <h3 className="text-lg font-medium text-slate-900 group-hover:text-orange-600 transition-colors">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
