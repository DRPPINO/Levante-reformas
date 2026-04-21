import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Servicios", href: "#servicios" },
    { name: "Metodología", href: "#metodo" },
    { name: "Zonas", href: "#zonas" },
    { name: "Proyectos", href: "#portfolio" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-semibold text-xl tracking-tight text-slate-900 group">
              LEVANTE <span className="font-light text-slate-500 group-hover:text-orange-500 transition-colors">REFORMAS</span>
            </a>
          </div>
          <div className="hidden md:flex ml-10 space-x-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center">
            <a
              href="tel:+34600000000"
              className="text-sm font-medium text-slate-900 mr-6 hover:text-orange-500 transition-colors flex items-center gap-2"
            >
              Llamar: 600 000 000
            </a>
            <a
              href="#contacto"
              className="bg-slate-900 text-white px-5 py-2.5 rounded hover:bg-orange-600 hover:text-white transition-all text-sm font-medium shadow-sm hover:shadow-md"
            >
              Presupuesto
            </a>
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-orange-500 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-gray-50 rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-3 px-3">
                <a href="tel:+34600000000" className="w-full text-center py-3 border border-slate-200 rounded text-slate-700 font-medium">
                  Llamar: 600 000 000
                </a>
                <a href="#contacto" onClick={() => setIsOpen(false)} className="w-full text-center py-3 bg-slate-900 text-white rounded font-medium">
                  Pedir Presupuesto
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
