import React, { useState } from "react";
import { Phone, Mail, Clock, ArrowRight } from "lucide-react";

export default function ContactFooter() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Solicitud enviada correctamente. Contactaremos contigo en menos de 24h.");
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <footer id="contacto" className="bg-slate-50 pt-24 pb-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info */}
          <div>
            <span className="text-xs tracking-widest text-slate-500 uppercase font-medium mb-3 block">Contacto</span>
            <h2 className="text-3xl font-light text-slate-900 tracking-tight mb-8">
              Empecemos a <span className="font-semibold">planificar tu obra.</span>
            </h2>
            
            <div className="space-y-6 mb-10">
              <a href="tel:+34600000000" className="flex items-start gap-4 p-4 border border-slate-100 bg-white hover:border-orange-500 hover:shadow-sm transition-all group">
                <div className="bg-slate-50 p-3 rounded group-hover:bg-orange-50 transition-colors shrink-0">
                  <Phone className="w-6 h-6 text-slate-600 group-hover:text-orange-500" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-900 text-sm">Llámanos</h3>
                  <p className="text-slate-500 text-sm font-light mt-1">+34 600 000 000</p>
                </div>
              </a>
              
              <div className="flex items-start gap-4 p-4 border border-slate-100 bg-white group">
                <div className="bg-slate-50 p-3 rounded shrink-0">
                  <Clock className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-900 text-sm">Respuesta rápida</h3>
                  <p className="text-slate-500 text-sm font-light mt-1">Garantizamos respuesta a tu solicitud en &lt; 24h laborables.</p>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-slate-500 font-light">
              Zonas de actuación: Castellón (capital, Villarreal, Benicàssim, Onda) y toda la provincia de Tarragona (Reus, Tortosa, Amposta, Cambrils).
            </p>
          </div>

          {/* Form */}
          <div className="bg-white p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-medium text-slate-900 mb-6">Solicitar Presupuesto</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-slate-700 uppercase tracking-wide mb-1">Nombre</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="block w-full rounded border-slate-200 px-4 py-3 text-slate-900 focus:border-orange-500 focus:ring-orange-500 border outline-none bg-slate-50 focus:bg-white transition-colors"
                  placeholder="Tu nombre completo"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-slate-700 uppercase tracking-wide mb-1">Teléfono</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="block w-full rounded border-slate-200 px-4 py-3 text-slate-900 focus:border-orange-500 focus:ring-orange-500 border outline-none bg-slate-50 focus:bg-white transition-colors"
                    placeholder="+34 XXXXXXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="location" className="block text-xs font-medium text-slate-700 uppercase tracking-wide mb-1">Ubicación</label>
                  <input
                    type="text"
                    id="location"
                    required
                    className="block w-full rounded border-slate-200 px-4 py-3 text-slate-900 focus:border-orange-500 focus:ring-orange-500 border outline-none bg-slate-50 focus:bg-white transition-colors"
                    placeholder="Ej: Castellón o Tarragona"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-slate-700 uppercase tracking-wide mb-1">MÁS DETALLES DE LA OBRA / REFORMA</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  className="block w-full rounded border-slate-200 px-4 py-3 text-slate-900 focus:border-orange-500 focus:ring-orange-500 border outline-none bg-slate-50 focus:bg-white transition-colors resize-none"
                  placeholder="Cuéntanos qué necesitas..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-orange-600 text-white font-medium py-4 px-4 rounded transition-colors flex items-center justify-center gap-2 group disabled:opacity-70"
              >
                {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
                {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          </div>
          
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-semibold text-xl tracking-tight text-slate-900">
             LEVANTE <span className="font-light text-slate-500">REFORMAS</span>
          </div>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Levante Reformas. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-slate-900 text-sm transition-colors">Aviso Legal</a>
            <a href="#" className="text-slate-400 hover:text-slate-900 text-sm transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
