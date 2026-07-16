import { Fish, ShoppingBag, PhoneCall, HelpCircle } from 'lucide-react';

interface HeaderProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Header({ cartItemCount, onOpenCart, onScrollToSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full h-20 bg-white border-b border-brand-azul/10 px-4 md:px-10 flex items-center justify-between shrink-0 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => onScrollToSection('hero')} 
          className="flex items-center gap-3 cursor-pointer group"
          id="header-logo"
        >
          <div className="w-10 h-10 bg-brand-dorado-dark rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
            <span className="text-white font-display font-black text-lg">D2</span>
          </div>
          <div>
            <span className="font-display font-black text-lg md:text-xl text-brand-azul tracking-tighter block leading-none">
              DESAFÍO 2
            </span>
            <span className="font-sans font-semibold text-[10px] text-brand-azul/70 tracking-widest uppercase block mt-0.5">
              Pescados Apanados
            </span>
          </div>
        </div>

        {/* Navigation Links for Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-brand-azul/85" id="header-nav">
          <button 
            onClick={() => onScrollToSection('menu')} 
            className="hover:text-brand-dorado transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-dorado after:transition-all hover:after:w-full"
          >
            Menú
          </button>
          <button 
            onClick={() => onScrollToSection('reviews')} 
            className="hover:text-brand-dorado transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-dorado after:transition-all hover:after:w-full"
          >
            Opiniones
          </button>
          <button 
            onClick={() => onScrollToSection('optimizer')} 
            className="hover:text-brand-dorado transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-dorado after:transition-all hover:after:w-full"
          >
            ¿Cómo pedir?
          </button>
        </nav>

        {/* CTAs and Interactive Elements */}
        <div className="flex items-center gap-3 md:gap-5" id="header-actions">
          {/* Cart Icon Toggle */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full bg-brand-azul/5 hover:bg-brand-azul/10 text-brand-azul transition-all duration-200 cursor-pointer active:scale-95 group"
            title="Ver mi orden"
            id="btn-cart-toggle"
          >
            <ShoppingBag className="w-5 h-5 md:w-5.5 md:h-5.5 group-hover:text-brand-dorado transition-colors" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-salsa text-[10px] font-bold text-white ring-2 ring-white animate-bounce">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Sticky CTA - Pedir Domicilio */}
          <button
            onClick={() => onScrollToSection('optimizer')}
            className="bg-brand-salsa hover:bg-brand-salsa/95 active:scale-95 text-white text-xs md:text-sm font-bold px-6 py-2.5 rounded-full shadow-lg shadow-red-200 hover:scale-[1.03] transition-all cursor-pointer"
            id="btn-header-order"
          >
            <span className="hidden sm:inline">Pedir Domicilio</span>
            <span> 🛵</span>
          </button>
        </div>

      </div>
    </header>
  );
}
