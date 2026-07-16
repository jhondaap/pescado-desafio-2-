import { Fish, MapPin, Clock, Phone, Heart } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (id: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  return (
    <footer className="bg-brand-azul-dark text-white pt-12 pb-6 px-4 border-t-4 border-brand-dorado">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-8 text-left">
        
        {/* Branch / Brand Info */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onScrollToSection('hero')}>
            <div className="bg-brand-dorado p-1.5 rounded-xl text-brand-azul shadow-md">
              <Fish className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-black text-xl text-white tracking-tight block">
                DESAFÍO <span className="text-brand-dorado">2</span>
              </span>
              <span className="font-sans text-[10px] text-brand-dorado tracking-wider uppercase block">
                Pescados Apanados
              </span>
            </div>
          </div>
          <p className="font-sans text-xs text-brand-fondo/60 leading-relaxed max-w-sm">
            Los filetes de pescado más crujientes, sabrosos y calientes de Cali. Preparados al instante con nuestra receta familiar de rebozado crocante anti-grasa.
          </p>
          <div className="flex items-center gap-2 text-xs text-brand-dorado font-bold">
            <Heart className="w-4 h-4 fill-brand-salsa text-brand-salsa animate-pulse" />
            <span>Orgullo Valluno • Cali, Colombia</span>
          </div>
        </div>

        {/* Quick links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-dorado">Navegación</h4>
          <ul className="space-y-2 text-xs text-brand-fondo/70">
            <li>
              <button onClick={() => onScrollToSection('hero')} className="hover:text-brand-dorado transition-colors cursor-pointer">
                Inicio 🏠
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('menu')} className="hover:text-brand-dorado transition-colors cursor-pointer">
                Nuestros Combos 🐟
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('reviews')} className="hover:text-brand-dorado transition-colors cursor-pointer">
                Opiniones de Clientes ⭐
              </button>
            </li>
            <li>
              <button onClick={() => onScrollToSection('optimizer')} className="hover:text-brand-dorado transition-colors cursor-pointer">
                Pedir Domicilio 🛵
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Info / Address */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-dorado">Sabor Local</h4>
          <ul className="space-y-3 text-xs text-brand-fondo/70">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-dorado shrink-0 mt-0.5" />
              <span>Sede Principal: Avenida Guadalupe #3-20, Tequendama, Cali</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="w-4 h-4 text-brand-dorado shrink-0 mt-0.5" />
              <span>Domicilios Cali: +57 316 521 9955</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-dorado">Horarios ⏱️</h4>
          <div className="space-y-2 text-xs text-brand-fondo/70">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-brand-dorado shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-white">Miércoles a Domingo</span>
                <span className="text-[11px] block mt-0.5">11:00 AM - 10:00 PM</span>
              </div>
            </div>
            <div className="text-[10px] text-brand-dorado font-bold">
              * Festivos Abiertos 🇨🇴
            </div>
          </div>
        </div>

      </div>

      {/* Trademark bottom bar */}
      <div className="border-t border-white/5 pt-6 text-center text-[11px] text-brand-fondo/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span>
          &copy; {new Date().getFullYear()} Pescados Apanados Desafío 2. Todos los derechos reservados.
        </span>
        <span className="flex items-center gap-1">
          Hecho con mucho <Heart className="w-3.5 h-3.5 text-brand-salsa fill-brand-salsa" /> y crocancia en Santiago de Cali 🌴
        </span>
      </div>
    </footer>
  );
}
