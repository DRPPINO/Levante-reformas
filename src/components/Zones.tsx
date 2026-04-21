import { motion } from "motion/react";
import { MapPin } from "lucide-react";

export default function Zones() {
  return (
    <section id="zonas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 overflow-hidden relative">
          {/* Subtle architectural background texture pattern */}
          <div className="absolute inset-0 opacity-10 mix-blend-overlay">
            <img 
              src="https://images.unsplash.com/photo-1596766468759-dd5f1d1aa204?auto=format&fit=crop&q=80&w=2000" 
              alt="Plano textura" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <span className="text-xs tracking-widest text-slate-400 uppercase font-medium mb-3 block flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-500" />
                Ámbito de Actuación
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-6">
                Presencia en todo el <span className="font-semibold">Levante Español</span>
              </h2>
              <div className="space-y-4 text-slate-300 font-light leading-relaxed mb-8">
                <p>
                  Trabajamos en toda la zona del Levante, ofreciendo un servicio de proximidad y alta capacidad de respuesta logística. Ejecutamos proyectos de reformas e interiorismo incluyendo <strong>Castellón</strong> y toda la <strong>provincia de Tarragona</strong> con desplazamiento garantizado de nuestros equipos.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-white font-medium mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                    Castellón
                  </h3>
                  <ul className="space-y-2 text-slate-400 font-light text-sm">
                    <li>Castellón de la Plana</li>
                    <li>Villarreal</li>
                    <li>Benicàssim</li>
                    <li>Onda</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                    Tarragona
                  </h3>
                  <ul className="space-y-2 text-slate-400 font-light text-sm">
                    <li>Tarragona ciudad</li>
                    <li>Reus</li>
                    <li>Tortosa</li>
                    <li>Amposta</li>
                    <li>Cambrils</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="h-64 lg:h-auto bg-slate-800 relative">
               <img 
                src="https://images.unsplash.com/photo-1542458428-fb627bd3ac4d?auto=format&fit=crop&q=80&w=1000" 
                alt="Provincia interiorismo" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
