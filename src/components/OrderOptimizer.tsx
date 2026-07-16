import { useState, useMemo } from 'react';
import { CartItem, ShippingData, CaliNeighborhood, MenuItem, ExtraItem } from '../types';
import { CALI_NEIGHBORHOODS, EXTRAS_LIST } from '../data';
import { ShoppingCart, MapPin, CreditCard, Send, Trash2, Plus, Minus, ArrowRight, ArrowLeft, Clock, Info } from 'lucide-react';

interface OrderOptimizerProps {
  cart: CartItem[];
  onUpdateQty: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onScrollToSection: (id: string) => void;
}

export default function OrderOptimizer({ 
  cart, 
  onUpdateQty, 
  onRemoveItem, 
  onClearCart, 
  onScrollToSection 
}: OrderOptimizerProps) {
  // Wizard steps: 1 = Review, 2 = Shipping, 3 = Payment & Send
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  
  // Shipping form state
  const [shipping, setShipping] = useState<ShippingData>({
    name: '',
    phone: '',
    address: '',
    neighborhood: 'Serranía / Tequendama', // Default neighborhood
    notes: '',
    paymentMethod: 'efectivo',
    cashAmount: ''
  });

  const selectedNeighborhood = useMemo(() => {
    return CALI_NEIGHBORHOODS.find(n => n.name === shipping.neighborhood) || CALI_NEIGHBORHOODS[0];
  }, [shipping.neighborhood]);

  // Format COP Currency helper
  const formatCOP = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Calculate cart subtotal
  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const basePrice = item.menuItem.price;
      const extrasPrice = item.selectedExtras.reduce((sum, current) => sum + current.price, 0);
      return total + (basePrice + extrasPrice) * item.quantity;
    }, 0);
  }, [cart]);

  // Calculate grand total
  const grandTotal = useMemo(() => {
    return subtotal + (cart.length > 0 ? selectedNeighborhood.shippingCost : 0);
  }, [subtotal, selectedNeighborhood, cart]);

  // Validate Step 2 shipping details
  const isShippingValid = useMemo(() => {
    return (
      shipping.name.trim().length >= 3 &&
      shipping.phone.trim().length >= 7 &&
      shipping.address.trim().length >= 5
    );
  }, [shipping]);

  // Compile final WhatsApp Message
  const compiledWhatsAppText = useMemo(() => {
    if (cart.length === 0) return '';
    
    let text = `*🔥 NUEVO PEDIDO - DESAFÍO 2 🐟*\n`;
    text += `--------------------------------------\n`;
    text += `*Cliente:* ${shipping.name}\n`;
    text += `*Teléfono:* ${shipping.phone}\n`;
    text += `*Dirección:* ${shipping.address}\n`;
    text += `*Barrio:* ${shipping.neighborhood} (${selectedNeighborhood.zone})\n`;
    if (shipping.notes.trim()) {
      text += `*Indicaciones:* ${shipping.notes}\n`;
    }
    text += `--------------------------------------\n\n`;
    
    text += `*🛒 DETALLE DEL PEDIDO:*\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. x${item.quantity} *${item.menuItem.name}* (${formatCOP(item.menuItem.price)})\n`;
      if (item.selectedExtras.length > 0) {
        text += `   _Adicionales:_ ${item.selectedExtras.map(e => `${e.name} (+${formatCOP(e.price)})`).join(', ')}\n`;
      }
      text += `\n`;
    });
    
    text += `--------------------------------------\n`;
    text += `*Subtotal:* ${formatCOP(subtotal)}\n`;
    text += `*Domicilio (${selectedNeighborhood.name}):* ${formatCOP(selectedNeighborhood.shippingCost)}\n`;
    text += `*💰 TOTAL A PAGAR:* ${formatCOP(grandTotal)}\n`;
    text += `--------------------------------------\n`;
    
    const paymentLabels = {
      efectivo: 'Efectivo 💵',
      transferencia: 'Transferencia (Nequi/Daviplata) 📱',
      datafono: 'Datáfono en domicilio 💳'
    };
    
    text += `*Forma de Pago:* ${paymentLabels[shipping.paymentMethod]}\n`;
    if (shipping.paymentMethod === 'efectivo' && shipping.cashAmount) {
      text += `*Paga con:* ${formatCOP(Number(shipping.cashAmount) || 0)} (Llevar cambio)\n`;
    }
    
    text += `\n_Pedido enviado desde la web de Desafío 2. ¡Por favor confirmar para iniciar la fritura! 🐟💨_`;
    return text;
  }, [cart, shipping, selectedNeighborhood, subtotal, grandTotal]);

  // Handle WhatsApp Click
  const handleSendWhatsApp = () => {
    const encodedText = encodeURIComponent(compiledWhatsAppText);
    // Real-world sales phone for "Pescados Apanados Desafío 2" (fictional default +57 Cali, or standard template action)
    const whatsappUrl = `https://api.whatsapp.com/send?phone=573165219955&text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="optimizer" className="py-16 md:py-24 px-4 bg-gradient-to-b from-brand-fondo to-white relative">
      
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-10">
          <span className="font-sans font-extrabold text-xs md:text-sm text-brand-salsa tracking-wider uppercase block mb-2">
            ⚡ Optimizador de Domicilios
          </span>
          <h2 className="font-display font-extrabold text-2xl md:text-4xl text-brand-azul tracking-tight">
            Envía tu Orden Express
          </h2>
          <div className="w-16 h-1.5 bg-brand-dorado mx-auto mt-3 rounded-full"></div>
          <p className="font-sans text-xs md:text-sm text-gray-500 max-w-xl mx-auto mt-3">
            Arma tu combo con salsas extra, calcula el domicilio exacto según tu barrio en Cali y mándalo por WhatsApp en un segundo.
          </p>
        </div>

        {/* Wizard Progress Steps Indicator */}
        <div className="flex items-center justify-between max-w-lg mx-auto mb-10 relative" id="wizard-steps">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 z-0"></div>
          
          {/* Step 1 Circle */}
          <button 
            onClick={() => cart.length > 0 && setCurrentStep(1)}
            className={`h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center font-display font-bold text-xs md:text-sm transition-all z-10 cursor-pointer ${
              currentStep === 1 
                ? 'bg-brand-azul text-white ring-4 ring-brand-dorado' 
                : 'bg-white text-brand-azul border-2 border-gray-300'
            }`}
          >
            1
          </button>
          
          {/* Step 2 Circle */}
          <button 
            disabled={cart.length === 0}
            onClick={() => cart.length > 0 && setCurrentStep(2)}
            className={`h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center font-display font-bold text-xs md:text-sm transition-all z-10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              currentStep === 2 
                ? 'bg-brand-azul text-white ring-4 ring-brand-dorado' 
                : currentStep > 2 
                  ? 'bg-brand-dorado text-brand-azul border-2 border-brand-dorado'
                  : 'bg-white text-brand-azul border-2 border-gray-300'
            }`}
          >
            2
          </button>

          {/* Step 3 Circle */}
          <button 
            disabled={!isShippingValid || cart.length === 0}
            onClick={() => isShippingValid && cart.length > 0 && setCurrentStep(3)}
            className={`h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center font-display font-bold text-xs md:text-sm transition-all z-10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              currentStep === 3 
                ? 'bg-brand-azul text-white ring-4 ring-brand-dorado' 
                : 'bg-white text-brand-azul border-2 border-gray-300'
            }`}
          >
            3
          </button>
        </div>

        {/* Wizard Main Panel */}
        <div className="bg-white rounded-3xl border-2 border-gray-100 shadow-2xl p-5 md:p-8 relative overflow-hidden" id="wizard-card-body">
          
          {/* Step 1 content: Cart Review */}
          {currentStep === 1 && (
            <div className="space-y-6" id="step-1-review">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-brand-azul" />
                  <h3 className="font-display font-extrabold text-base md:text-lg text-brand-azul">
                    Tus Combos Seleccionados ({cart.length})
                  </h3>
                </div>
                {cart.length > 0 && (
                  <button 
                    onClick={onClearCart}
                    className="text-xs text-brand-salsa hover:underline font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Vaciar orden</span>
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                /* Empty state */
                <div className="text-center py-12 px-4 flex flex-col items-center">
                  <div className="bg-brand-dorado/10 p-4 rounded-full text-brand-dorado mb-4 animate-bounce">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-bold text-base text-brand-azul">¡Tu canasta está vacía!</h4>
                  <p className="font-sans text-xs text-gray-500 max-w-xs mt-2">
                    Aún no has agregado ninguno de nuestros combos dorados de pescado apanado.
                  </p>
                  <button
                    onClick={() => onScrollToSection('menu')}
                    className="mt-6 bg-brand-azul hover:bg-brand-azul-dark text-white font-bold text-xs px-5 py-3 rounded-xl cursor-pointer shadow-md transition-transform active:scale-95"
                  >
                    👉 Ver Menú y Agregar Combo
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                <div className="space-y-4">
                  <div className="max-h-[300px] overflow-y-auto pr-1 space-y-3">
                    {cart.map((item) => (
                      <div 
                        key={item.id}
                        className="flex items-center justify-between p-3 md:p-4 rounded-2xl bg-gray-50 border border-gray-100 gap-3 text-left"
                      >
                        <img 
                          src={item.menuItem.image} 
                          alt={item.menuItem.name} 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 object-cover rounded-xl border border-gray-200 shrink-0"
                        />
                        <div className="flex-grow min-w-0">
                          <h4 className="font-display font-bold text-xs md:text-sm text-brand-azul truncate">
                            {item.menuItem.name}
                          </h4>
                          {item.selectedExtras.length > 0 && (
                            <span className="text-[10px] text-brand-dorado-dark font-sans block truncate mt-0.5">
                              + {item.selectedExtras.map(e => e.name).join(', ')}
                            </span>
                          )}
                          <span className="font-mono text-[11px] font-bold text-brand-azul/80 block mt-0.5">
                            {formatCOP(item.menuItem.price + item.selectedExtras.reduce((sum, current) => sum + current.price, 0))} c/u
                          </span>
                        </div>

                        {/* Qty Manager */}
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                            className="p-1 rounded-lg bg-white border border-gray-200 text-brand-azul hover:bg-gray-100 cursor-pointer active:scale-90"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-xs font-extrabold text-brand-azul w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                            className="p-1 rounded-lg bg-white border border-gray-200 text-brand-azul hover:bg-gray-100 cursor-pointer active:scale-90"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Delete Item */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1.5 text-gray-400 hover:text-brand-salsa hover:bg-brand-salsa/10 rounded-lg cursor-pointer transition-colors"
                          title="Eliminar combo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>
                    ))}
                  </div>

                  {/* Summary Pricing */}
                  <div className="p-4 rounded-2xl bg-brand-dorado/10 border border-brand-dorado/20 space-y-2">
                    <div className="flex justify-between items-center text-xs md:text-sm text-brand-azul font-semibold">
                      <span>Subtotal de Combos:</span>
                      <span className="font-mono font-black text-brand-azul">{formatCOP(subtotal)}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs md:text-sm text-brand-azul/80">
                      <span>Barrio de envío predeterminado:</span>
                      <span className="font-medium text-brand-azul">{shipping.neighborhood}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs md:text-sm text-brand-azul/80">
                      <span>Costo de domicilio aprox:</span>
                      <span className="font-mono font-bold text-brand-azul">{formatCOP(selectedNeighborhood.shippingCost)}</span>
                    </div>
                    <div className="pt-2 border-t border-brand-dorado/30 flex justify-between items-center">
                      <span className="font-display font-extrabold text-sm text-brand-azul uppercase">Total Estimado:</span>
                      <span className="font-mono font-black text-base md:text-lg text-brand-dorado-dark">{formatCOP(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Next Step Button */}
                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="bg-brand-azul hover:bg-brand-azul-dark text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 cursor-pointer transition-transform active:scale-95 text-xs md:text-sm shadow-md"
                      id="btn-goto-shipping"
                    >
                      <span>Ingresar Datos de Envío</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* Step 2 content: Shipping details */}
          {currentStep === 2 && (
            <div className="space-y-6" id="step-2-shipping">
              <div className="flex items-center gap-2 pb-4 border-b border-gray-100 text-left">
                <MapPin className="w-5 h-5 text-brand-azul" />
                <h3 className="font-display font-extrabold text-base md:text-lg text-brand-azul">
                  Información para el Domicilio 🛵
                </h3>
              </div>

              {/* Delivery Data Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-brand-azul uppercase tracking-wider">Tu Nombre Completo *</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Juan Pérez"
                    value={shipping.name}
                    onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                    className="p-3 border-2 border-gray-200 rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm transition-colors"
                    id="input-name"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-brand-azul uppercase tracking-wider">WhatsApp de Contacto *</label>
                  <input 
                    type="tel" 
                    placeholder="Ej. 3165219955"
                    value={shipping.phone}
                    onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    className="p-3 border-2 border-gray-200 rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm transition-colors"
                    id="input-phone"
                    required
                  />
                </div>

                {/* Neighborhood Selector */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-brand-azul uppercase tracking-wider">Barrio de Cali *</label>
                  <select
                    value={shipping.neighborhood}
                    onChange={(e) => setShipping({ ...shipping, neighborhood: e.target.value })}
                    className="p-3 border-2 border-gray-200 bg-white rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm transition-colors cursor-pointer"
                    id="select-neighborhood"
                  >
                    {CALI_NEIGHBORHOODS.map(n => (
                      <option key={n.name} value={n.name}>
                        {n.name} ({n.zone})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Exact Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-brand-azul uppercase tracking-wider">Dirección Exacta (Calle, Nro, Apto) *</label>
                  <input 
                    type="text" 
                    placeholder="Ej. Calle 5 # 44-23 Torre 2 Apto 402"
                    value={shipping.address}
                    onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                    className="p-3 border-2 border-gray-200 rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm transition-colors"
                    id="input-address"
                    required
                  />
                </div>

                {/* Delivery Notes */}
                <div className="md:col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-brand-azul uppercase tracking-wider">Indicaciones / Notas para el Domiciliario</label>
                  <textarea 
                    placeholder="Ej. Portería principal, golpear duro, traer cambio de $50 mil pesos, etc."
                    value={shipping.notes}
                    onChange={(e) => setShipping({ ...shipping, notes: e.target.value })}
                    className="p-3 border-2 border-gray-200 rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm transition-colors h-20 resize-none"
                    id="input-notes"
                  />
                </div>

              </div>

              {/* Dynamic Shipping Rate & Time Card */}
              <div className="p-4 rounded-2xl bg-gray-50 border-2 border-brand-dorado/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                <div className="flex items-center gap-3">
                  <div className="bg-brand-dorado text-brand-azul p-2.5 rounded-xl">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm text-brand-azul">
                      Estimación para {selectedNeighborhood.name}
                    </h4>
                    <p className="font-sans text-[11px] text-gray-500 mt-0.5">
                      Zona {selectedNeighborhood.zone} • Tu pescado se fríe justo antes del despacho.
                    </p>
                  </div>
                </div>
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-200">
                  <span className="font-mono font-black text-brand-dorado-dark text-base">
                    {formatCOP(selectedNeighborhood.shippingCost)}
                  </span>
                  <span className="bg-brand-limon/10 text-brand-limon font-sans font-bold text-[10px] px-2.5 py-1 rounded-full uppercase mt-1">
                    ⏱️ {selectedNeighborhood.deliveryTime}
                  </span>
                </div>
              </div>

              {/* Navigation Actions */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="bg-transparent border-2 border-gray-200 hover:border-gray-300 text-gray-600 font-bold px-5 py-3 rounded-full flex items-center gap-2 cursor-pointer transition-colors text-xs md:text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Atrás</span>
                </button>
                <button
                  onClick={() => isShippingValid && setCurrentStep(3)}
                  disabled={!isShippingValid}
                  className="bg-brand-azul hover:bg-brand-azul-dark text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs md:text-sm shadow-md"
                  id="btn-goto-payment"
                >
                  <span>Forma de Pago</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* Step 3 content: Payment & Send */}
          {currentStep === 3 && (
            <div className="space-y-6" id="step-3-payment">
              <div className="flex items-center gap-2 pb-4 border-b border-gray-100 text-left">
                <CreditCard className="w-5 h-5 text-brand-azul" />
                <h3 className="font-display font-extrabold text-base md:text-lg text-brand-azul">
                  Método de Pago y Confirmación Final 💸
                </h3>
              </div>

              {/* Payment Methods Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                
                {/* Cash */}
                <button
                  type="button"
                  onClick={() => setShipping({ ...shipping, paymentMethod: 'efectivo' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-start gap-1.5 ${
                    shipping.paymentMethod === 'efectivo' 
                      ? 'border-brand-dorado bg-brand-dorado/5' 
                      : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                  }`}
                  id="btn-pay-cash"
                >
                  <span className="text-xl">💵</span>
                  <span className="font-display font-bold text-xs md:text-sm text-brand-azul">Efectivo</span>
                  <span className="text-[10px] text-gray-500 font-sans">Pagas al domiciliario al recibir</span>
                </button>

                {/* Transfer */}
                <button
                  type="button"
                  onClick={() => setShipping({ ...shipping, paymentMethod: 'transferencia' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-start gap-1.5 ${
                    shipping.paymentMethod === 'transferencia' 
                      ? 'border-brand-dorado bg-brand-dorado/5' 
                      : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                  }`}
                  id="btn-pay-transfer"
                >
                  <span className="text-xl">📱</span>
                  <span className="font-display font-bold text-xs md:text-sm text-brand-azul">Nequi / Daviplata</span>
                  <span className="text-[10px] text-gray-500 font-sans">Transfieres antes del envío</span>
                </button>

                {/* Card Reader */}
                <button
                  type="button"
                  onClick={() => setShipping({ ...shipping, paymentMethod: 'datafono' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-start gap-1.5 ${
                    shipping.paymentMethod === 'datafono' 
                      ? 'border-brand-dorado bg-brand-dorado/5' 
                      : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                  }`}
                  id="btn-pay-card"
                >
                  <span className="text-xl">💳</span>
                  <span className="font-display font-bold text-xs md:text-sm text-brand-azul">Datáfono</span>
                  <span className="text-[10px] text-gray-500 font-sans">Llevamos datáfono a tu casa</span>
                </button>

              </div>

              {/* Conditional Inputs: Cash amount for change */}
              {shipping.paymentMethod === 'efectivo' && (
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                  <div>
                    <h4 className="font-display font-bold text-xs md:text-sm text-brand-azul">¿Con cuánto vas a pagar?</h4>
                    <p className="text-[10px] text-gray-500 font-sans">Para que el domiciliario te lleve el cambio exacto</p>
                  </div>
                  <input 
                    type="number" 
                    placeholder="Ej. 50000"
                    value={shipping.cashAmount}
                    onChange={(e) => setShipping({ ...shipping, cashAmount: e.target.value })}
                    className="p-2.5 border-2 border-gray-200 bg-white rounded-xl focus:border-brand-dorado outline-none font-mono text-xs md:text-sm w-full sm:w-44 text-right font-bold"
                    id="input-cash-amount"
                  />
                </div>
              )}

              {/* Conditional Info: Transfer details */}
              {shipping.paymentMethod === 'transferencia' && (
                <div className="p-4 rounded-2xl bg-brand-azul/5 border-2 border-brand-azul/20 text-left space-y-2.5">
                  <div className="flex items-center gap-1.5 text-brand-azul">
                    <Info className="w-4 h-4 shrink-0" />
                    <h4 className="font-display font-extrabold text-xs md:text-sm uppercase tracking-wider">Cuentas Autorizadas para Desafío 2</h4>
                  </div>
                  <p className="text-[11px] text-gray-600 font-sans">
                    Envía el soporte de pago al enviar el pedido por WhatsApp. Tu pedido se fríe al verificar.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-purple-600 uppercase block">📱 NEQUI</span>
                      <span className="font-mono font-black text-xs md:text-sm text-brand-azul block mt-0.5">316 521 9955</span>
                      <span className="text-[9px] text-gray-400 block">Titular: Desafío Pesqueros SAS</span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <span className="text-[10px] font-bold text-red-600 uppercase block">❤️ DAVIPLATA</span>
                      <span className="font-mono font-black text-xs md:text-sm text-brand-azul block mt-0.5">316 521 9955</span>
                      <span className="text-[9px] text-gray-400 block">Titular: Desafío Pesqueros SAS</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Total Summary Details Checkout */}
              <div className="p-5 rounded-3xl bg-brand-azul-dark text-brand-fondo text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 h-full w-24 bg-brand-dorado opacity-5 -skew-x-12"></div>
                <h4 className="font-display font-extrabold text-xs md:text-sm uppercase tracking-widest text-brand-dorado mb-3">
                  Resumen de tu Orden
                </h4>
                
                <div className="space-y-2 text-xs md:text-sm border-b border-white/10 pb-3">
                  {cart.map((item, i) => (
                    <div key={i} className="flex justify-between items-start gap-3">
                      <span className="text-white/80 line-clamp-1">
                        x{item.quantity} {item.menuItem.name} 
                        {item.selectedExtras.length > 0 && ` (+ ${item.selectedExtras.map(e=>e.name).join(', ')})`}
                      </span>
                      <span className="font-mono font-semibold shrink-0">
                        {formatCOP((item.menuItem.price + item.selectedExtras.reduce((sum, e)=>sum+e.price, 0)) * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 space-y-2 text-xs md:text-sm text-white/90">
                  <div className="flex justify-between items-center text-white/70">
                    <span>Subtotal Combos:</span>
                    <span className="font-mono">{formatCOP(subtotal)}</span>
                  </div>
                  <div className="flex justify-between items-center text-white/70">
                    <span>Domicilio ({selectedNeighborhood.name}):</span>
                    <span className="font-mono">{formatCOP(selectedNeighborhood.shippingCost)}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                    <span className="font-display font-extrabold text-sm md:text-base text-brand-dorado uppercase tracking-wider">Total a Pagar en Entrega:</span>
                    <span className="font-mono font-black text-lg md:text-xl text-brand-dorado">{formatCOP(grandTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Navigation & MAIN CONVERTING CTA BUTTON */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-transparent border-2 border-gray-200 hover:border-gray-300 text-gray-600 font-bold px-6 py-3.5 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors text-xs md:text-sm w-full sm:w-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Atrás</span>
                </button>
                
                {/* Pulse Green WhatsApp Button */}
                <button
                  onClick={handleSendWhatsApp}
                  className="bg-brand-limon hover:bg-brand-limon/95 text-white font-black px-8 py-4 rounded-full flex items-center justify-center gap-2.5 cursor-pointer shadow-xl shadow-emerald-200 transition-transform active:scale-95 animate-pulse w-full sm:w-auto text-sm md:text-base"
                  id="btn-whatsapp-submit"
                >
                  <Send className="w-5 h-5 fill-white" />
                  <span>¡Pedir por WhatsApp! 🚀</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
