import { useState } from 'react';
import { MenuItem, ExtraItem } from '../types';
import { MENU_ITEMS, EXTRAS_LIST } from '../data';
import { Plus, Check, ShoppingCart, HelpCircle, Sparkles, Flame } from 'lucide-react';

interface MenuSectionProps {
  onAddCartItem: (item: MenuItem, quantity: number, extras: ExtraItem[]) => void;
}

export default function MenuSection({ onAddCartItem }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'todos' | 'personales' | 'compartir' | 'adicionales'>('todos');
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<ExtraItem[]>([]);
  const [showAddedToast, setShowAddedToast] = useState(false);
  const [addedItemName, setAddedItemName] = useState('');

  // Format currency
  const formatCOP = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Filter items
  const filteredItems = MENU_ITEMS.filter(item => {
    if (activeCategory === 'todos') return true;
    return item.category === activeCategory;
  });

  // Handle open modal
  const openModal = (item: MenuItem) => {
    setSelectedItemForModal(item);
    setQuantity(1);
    setSelectedExtras([]);
  };

  // Handle close modal
  const closeModal = () => {
    setSelectedItemForModal(null);
  };

  // Toggle extra item selection
  const handleToggleExtra = (extra: ExtraItem) => {
    if (selectedExtras.some(e => e.id === extra.id)) {
      setSelectedExtras(selectedExtras.filter(e => e.id !== extra.id));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  // Handle confirm adding item to cart
  const handleConfirmAdd = () => {
    if (!selectedItemForModal) return;
    onAddCartItem(selectedItemForModal, quantity, selectedExtras);
    
    // Show quick toast notification
    setAddedItemName(selectedItemForModal.name);
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 3000);
    
    closeModal();
  };

  // Calculate modal total price
  const calculateModalTotal = () => {
    if (!selectedItemForModal) return 0;
    const basePrice = selectedItemForModal.price;
    const extrasPrice = selectedExtras.reduce((sum, current) => sum + current.price, 0);
    return (basePrice + extrasPrice) * quantity;
  };

  return (
    <section id="menu" className="py-16 md:py-24 px-4 bg-brand-fondo relative">
      
      {/* Toast Notification for adding to cart */}
      {showAddedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-brand-azul-dark text-white border-2 border-brand-dorado rounded-2xl p-4 shadow-2xl flex items-center gap-3 animate-bounce max-w-sm">
          <div className="bg-brand-dorado p-2 rounded-xl text-brand-azul">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-brand-dorado font-bold uppercase block">¡Agregado con Éxito!</span>
            <p className="text-sm font-sans font-bold text-white line-clamp-1">{addedItemName}</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto text-center">
        
        {/* Title */}
        <div className="mb-12">
          <span className="font-sans font-extrabold text-xs md:text-sm text-brand-salsa tracking-wider uppercase block mb-2">
            🍕 Menú Express Desafío 2
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-brand-azul tracking-tight">
            Nuestros Combos Más Vendidos
          </h2>
          <div className="w-24 h-1.5 bg-brand-dorado mx-auto mt-4 rounded-full"></div>
          <p className="font-sans text-sm md:text-base text-gray-600 max-w-2xl mx-auto mt-4 leading-relaxed">
            Seleccionamos y preparamos al instante el pescado apanado más crocante que probarás. Armados con ingredientes frescos y abundante amor caleño.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="category-tabs">
          {[
            { id: 'todos', label: 'Todos los Platos 🍽️' },
            { id: 'personales', label: 'Combos Personales 🐟' },
            { id: 'compartir', label: 'Para Compartir 👨‍👩‍👧‍👦' },
            { id: 'adicionales', label: 'Adicionales & Bebidas 🥤' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-5 py-3 rounded-2xl text-xs md:text-sm font-bold transition-all duration-200 shadow-md cursor-pointer ${
                activeCategory === tab.id 
                  ? 'bg-brand-azul text-white ring-2 ring-brand-dorado' 
                  : 'bg-white text-brand-azul hover:bg-brand-dorado/10 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" id="menu-grid">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl border-2 border-gray-100 hover:border-brand-dorado/30 transition-all duration-300 flex flex-col group relative"
              id={`menu-card-${item.id}`}
            >
              {/* Optional Ribbon Badge */}
              {item.badge && (
                <div className="absolute top-4 left-4 z-10 bg-brand-salsa text-white font-display font-black text-[10px] md:text-xs px-3.5 py-1.5 rounded-xl shadow-lg uppercase tracking-wider animate-pulse">
                  {item.badge}
                </div>
              )}

              {/* Card Image */}
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  {/* Name and price */}
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-display font-bold text-lg md:text-xl text-brand-azul group-hover:text-brand-dorado transition-colors text-left">
                      {item.name}
                    </h3>
                    <span className="font-mono font-black text-sm md:text-base text-brand-dorado-dark shrink-0 bg-brand-dorado/10 px-2.5 py-1 rounded-xl">
                      {formatCOP(item.price)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs md:text-sm text-gray-500 text-left line-clamp-2 mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights checklist */}
                  {item.highlights && (
                    <div className="flex flex-col gap-1.5 mb-6">
                      {item.highlights.map((hl, index) => (
                        <div key={index} className="flex items-center gap-2 text-left">
                          <Check className="w-4 h-4 text-brand-limon shrink-0" />
                          <span className="font-sans text-[11px] md:text-xs text-gray-600 font-medium">{hl}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card CTA button */}
                <button
                  onClick={() => openModal(item)}
                  className="w-full bg-brand-azul hover:bg-brand-azul-dark text-white py-3 md:py-3.5 rounded-full text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md group-hover:shadow-lg shadow-brand-azul/10 hover:scale-[1.02]"
                  id={`btn-add-${item.id}`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Pedir / Personalizar</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Customization Modal */}
      {selectedItemForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div 
            className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-brand-azul/10 flex flex-col animate-scale-in"
            onClick={(e) => e.stopPropagation()}
            id="customize-modal"
          >
            {/* Modal Header */}
            <div className="bg-brand-azul text-white p-5 relative border-b border-brand-azul/10">
              <h3 className="font-display font-extrabold text-lg md:text-xl pr-6 text-left">
                Personaliza tu Combo 🛠️
              </h3>
              <p className="text-[11px] text-brand-dorado font-mono uppercase mt-1 tracking-wider text-left">
                {selectedItemForModal.name}
              </p>
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 h-8 w-8 rounded-full flex items-center justify-center text-lg font-bold cursor-pointer transition-colors"
                title="Cerrar"
                id="btn-close-modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 md:p-6 overflow-y-auto max-h-[60vh] text-left">
              
              {/* Product Info Summary */}
              <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
                <img 
                  src={selectedItemForModal.image} 
                  alt={selectedItemForModal.name} 
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 object-cover rounded-2xl border-2 border-brand-dorado/30"
                />
                <div>
                  <h4 className="font-display font-bold text-base text-brand-azul">{selectedItemForModal.name}</h4>
                  <p className="font-sans text-xs text-gray-500 mt-1 line-clamp-2">{selectedItemForModal.description}</p>
                  <span className="font-mono font-black text-sm text-brand-dorado-dark block mt-1">
                    Precio base: {formatCOP(selectedItemForModal.price)}
                  </span>
                </div>
              </div>

              {/* Customize Section */}
              <div className="mb-6">
                <div className="flex items-center gap-1.5 mb-3">
                  <Sparkles className="w-4 h-4 text-brand-dorado" />
                  <h4 className="font-display font-extrabold text-sm text-brand-azul uppercase tracking-wider">
                    Salsas y Acompañantes Extras (Opcional):
                  </h4>
                </div>
                <p className="text-[11px] text-gray-500 mb-4 font-sans">
                  Agrégale un toque extra de sabor valluno a tu combo para consentir el paladar:
                </p>

                <div className="flex flex-col gap-2.5">
                  {EXTRAS_LIST.map(extra => {
                    const isSelected = selectedExtras.some(e => e.id === extra.id);
                    return (
                      <button
                        key={extra.id}
                        onClick={() => handleToggleExtra(extra)}
                        className={`flex items-center justify-between p-3 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                          isSelected 
                            ? 'bg-brand-dorado/10 border-brand-dorado' 
                            : 'bg-gray-50 border-gray-100 hover:border-gray-200'
                        }`}
                        id={`extra-option-${extra.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-5 w-5 rounded-md flex items-center justify-center border-2 transition-colors ${
                            isSelected ? 'bg-brand-dorado border-brand-dorado text-white' : 'border-gray-300'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[4]" />}
                          </div>
                          <div>
                            <span className="font-sans font-bold text-xs md:text-sm text-brand-azul block">{extra.name}</span>
                            <span className="text-[10px] text-gray-500 capitalize">{extra.category}</span>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-brand-dorado-dark bg-white px-2 py-0.5 rounded-lg shadow-sm border border-gray-100">
                          +{formatCOP(extra.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl">
                <div>
                  <span className="font-display font-extrabold text-sm text-brand-azul block">Cantidad de combos</span>
                  <span className="text-[11px] text-gray-500 font-sans">¿Cuántas personas van a comer?</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-8 w-8 rounded-xl bg-white border border-gray-200 hover:border-brand-dorado flex items-center justify-center font-bold text-brand-azul cursor-pointer hover:bg-gray-50 active:scale-95"
                    id="btn-qty-minus"
                  >
                    -
                  </button>
                  <span className="font-mono font-black text-lg text-brand-azul w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-8 w-8 rounded-xl bg-white border border-gray-200 hover:border-brand-dorado flex items-center justify-center font-bold text-brand-azul cursor-pointer hover:bg-gray-50 active:scale-95"
                    id="btn-qty-plus"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Modal Footer / Summary */}
            <div className="bg-gray-50 p-5 border-t border-gray-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-bold">Total con extras:</span>
                <span className="font-mono font-black text-xl md:text-2xl text-brand-dorado-dark">
                  {formatCOP(calculateModalTotal())}
                </span>
              </div>
              <button
                onClick={handleConfirmAdd}
                className="bg-brand-salsa hover:bg-brand-salsa/95 text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg shadow-red-200 transition-transform active:scale-95 text-xs md:text-sm"
                id="btn-confirm-add"
              >
                <Plus className="w-4 h-4" />
                <span>Agregar al Pedido</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
