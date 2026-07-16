import { ArrowDown, Flame, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (id: string) => void;
  heroImage: string;
}

export default function Hero({ onScrollToSection, heroImage }: HeroProps) {
  return (
    <section id="hero" className="relative bg-gradient-to-b from-brand-azul to-brand-azul-dark text-white py-12 md:py-20 px-4 overflow-hidden">
      {/* Decorative ambient ocean waves / rays backgrounds */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path fill="#FCF8F2" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,122.7C960,117,1056,171,1152,186.7C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
        
        {/* Left Column: Sales Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 md:space-y-8 text-left" id="hero-text-content">
          
          {/* Quick Quality Tag */}
          <div className="inline-flex items-center gap-2 bg-brand-dorado/20 border border-brand-dorado/30 rounded-full px-4 py-1.5 text-xs md:text-sm text-brand-dorado font-bold">
            <Flame className="w-4 h-4 text-brand-dorado fill-brand-dorado animate-bounce" />
            <span>El Secreto de la Cali Coqueta: Recién Frito & Calientito</span>
          </div>

          {/* Main Title */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-brand-fondo leading-tight tracking-tight">
            El apanado más <span className="text-brand-dorado underline decoration-brand-salsa decoration-wavy decoration-3">crocante</span> y delicioso de Cali.
          </h1>

          {/* Subtext */}
          <p className="font-sans text-base md:text-lg text-brand-fondo/80 max-w-2xl leading-relaxed">
            Combos personales y familiares listos para disfrutar en casa. Calientes, rápidos, abundantes y con nuestra inigualable salsa tártara artesanal. ¡Tu antojo de fin de semana resuelto en 1 clic!
          </p>

          {/* Highlight Points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-2" id="hero-bullet-points">
            <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl p-3">
              <Zap className="w-5 h-5 text-brand-dorado shrink-0" />
              <div>
                <span className="font-bold text-xs block text-brand-fondo">Envío Express</span>
                <span className="text-[11px] text-brand-fondo/70">Cali zona urbana</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl p-3">
              <Flame className="w-5 h-5 text-brand-salsa shrink-0" />
              <div>
                <span className="font-bold text-xs block text-brand-fondo">Crocancia Real</span>
                <span className="text-[11px] text-brand-fondo/70">Apanado anti-grasa</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl p-3">
              <ShieldCheck className="w-5 h-5 text-brand-limon shrink-0" />
              <div>
                <span className="font-bold text-xs block text-brand-fondo">Salsa de la Casa</span>
                <span className="text-[11px] text-brand-fondo/70">Fórmula de autor</span>
              </div>
            </div>
          </div>

          {/* Interactive CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
            <button
              onClick={() => onScrollToSection('menu')}
              className="bg-brand-dorado hover:bg-brand-dorado-dark text-brand-azul-dark text-base font-black px-8 py-4 rounded-2xl shadow-xl shadow-brand-dorado/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
              id="hero-btn-menu"
            >
              <span>Ver Combos y Promos</span>
              <ArrowDown className="w-5 h-5 animate-bounce" />
            </button>
            <button
              onClick={() => onScrollToSection('optimizer')}
              className="bg-transparent border-2 border-brand-fondo/20 hover:border-brand-dorado hover:bg-white/5 text-brand-fondo text-base font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              id="hero-btn-order"
            >
              <span>¡Pedir Domicilio Ya! 🛵</span>
            </button>
          </div>

        </div>

        {/* Right Column: Visual Showcase */}
        <div className="lg:col-span-5 relative" id="hero-image-showcase">
          {/* Main Hero Image */}
          <div className="relative rounded-3xl overflow-hidden border-4 border-brand-dorado shadow-2xl shadow-brand-dorado/10 aspect-video lg:aspect-square group">
            <img 
              src={heroImage} 
              alt="Pescado apanado súper crujiente Desafío 2" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-azul-dark/80 via-transparent to-transparent"></div>
            
            {/* Embedded Floating Testimonial snippet */}
            <div className="absolute bottom-4 left-4 right-4 bg-brand-azul-dark/95 border border-brand-dorado/30 rounded-2xl p-3 shadow-xl backdrop-blur-sm animate-fade-in">
              <p className="text-xs italic text-brand-fondo/90 font-sans">
                "El pescado es una locura: súper crocante por fuera, jugoso por dentro y nada grasoso."
              </p>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                <span className="text-[10px] font-bold text-brand-dorado">⭐⭐⭐⭐⭐ Marcela G.</span>
                <span className="text-[10px] bg-brand-salsa/20 text-brand-salsa px-2 py-0.5 rounded-full font-bold">Reseña Real</span>
              </div>
            </div>
          </div>

          {/* Absolute decorative food elements overlays */}
          <div className="absolute -top-4 -right-4 bg-brand-dorado text-brand-azul-dark font-display font-black text-xs md:text-sm px-4 py-2 rounded-2xl shadow-lg rotate-12 select-none border-2 border-brand-azul animate-bounce">
            🔥 ¡RECIÉN HECHO!
          </div>
          <div className="absolute -bottom-2 -left-4 bg-brand-salsa text-white font-display font-black text-xs px-3 py-1.5 rounded-xl shadow-lg -rotate-6 select-none border-2 border-brand-azul">
            🛵 ENVÍOS A TODO CALI
          </div>
        </div>

      </div>
    </section>
  );
}
