import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import OrderOptimizer from './components/OrderOptimizer';
import SocialReviews from './components/SocialReviews';
import Footer from './components/Footer';
import { MenuItem, ExtraItem, CartItem } from './types';
import { IMAGES } from './data';
import { ShoppingCart, Trash2, ArrowRight, X, Fish, Minus, Plus } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Load initial cart from localStorage if present
    const savedCart = localStorage.getItem('desafio_cart_v2');
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (e) {
        console.error('Error parsing saved cart', e);
      }
    }
    return [];
  });
  
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('desafio_cart_v2', JSON.stringify(cart));
  }, [cart]);

  // Handle adding an item to the cart with optional extras
  const handleAddCartItem = (menuItem: MenuItem, quantity: number, extras: ExtraItem[]) => {
    // Generate a unique ID based on item + sorted extras
    const sortedExtraIds = extras.map(e => e.id).sort().join('-');
    const cartItemId = sortedExtraIds ? `${menuItem.id}-${sortedExtraIds}` : menuItem.id;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.id === cartItemId);
      if (existingIndex > -1) {
        // Increment quantity
        const updatedCart = [...prevCart];
        updatedCart[existingIndex].quantity += quantity;
        return updatedCart;
      } else {
        // Add new unique item
        return [...prevCart, {
          id: cartItemId,
          menuItem,
          quantity,
          selectedExtras: extras
        }];
      }
    });
  };

  // Update quantity of an item in the cart
  const handleUpdateQty = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(cartItemId);
    } else {
      setCart(prevCart => 
        prevCart.map(item => item.id === cartItemId ? { ...item, quantity: newQty } : item)
      );
    }
  };

  // Remove an item from the cart
  const handleRemoveItem = (cartItemId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== cartItemId));
  };

  // Empty the entire cart
  const handleClearCart = () => {
    setCart([]);
  };

  // Smooth scroll helper
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // Close cart drawer if open
    setIsCartDrawerOpen(false);
  };

  // Calculate total items count in cart
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Calculate total price of cart items
  const cartTotal = cart.reduce((total, item) => {
    const base = item.menuItem.price;
    const extras = item.selectedExtras.reduce((sum, e) => sum + e.price, 0);
    return total + (base + extras) * item.quantity;
  }, 0);

  // Currency Formatter
  const formatCOP = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-brand-fondo text-gray-800 font-sans flex flex-col justify-between selection:bg-brand-dorado selection:text-brand-azul-dark">
      
      {/* Sticky header */}
      <Header 
        cartItemCount={cartItemCount}
        onOpenCart={() => setIsCartDrawerOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero 
          onScrollToSection={handleScrollToSection}
          heroImage={IMAGES.hero}
        />

        {/* Floating Cart Indicator for Mobile */}
        {cartItemCount > 0 && !isCartDrawerOpen && (
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="fixed bottom-6 left-6 z-40 md:hidden bg-brand-salsa text-white p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 ring-4 ring-brand-dorado hover:scale-105 active:scale-95 animate-bounce cursor-pointer border border-red-800"
            id="floating-cart-mobile"
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="font-mono font-black text-xs bg-white text-brand-salsa px-2 py-0.5 rounded-full">
              {cartItemCount}
            </span>
          </button>
        )}

        {/* Menu Section */}
        <MenuSection 
          onAddCartItem={handleAddCartItem}
        />

        {/* Social Reviews & Testimonials Section */}
        <SocialReviews />

        {/* Step-by-Step Delivery Order Optimizer */}
        <OrderOptimizer 
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onScrollToSection={handleScrollToSection}
        />

      </main>

      {/* Footer Section */}
      <Footer 
        onScrollToSection={handleScrollToSection}
      />

      {/* Slide-over Right Cart Drawer (Sidebar/Modal) */}
      {isCartDrawerOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-fade-in"
          onClick={() => setIsCartDrawerOpen(false)}
        >
          <div 
            className="bg-white w-full max-w-md h-full shadow-2xl border-l-2 border-brand-dorado flex flex-col justify-between animate-slide-in"
            onClick={(e) => e.stopPropagation()}
            id="cart-drawer-sidebar"
          >
            {/* Drawer Header */}
            <div className="bg-brand-azul text-white p-5 flex items-center justify-between border-b border-brand-dorado">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-brand-dorado" />
                <h3 className="font-display font-extrabold text-base md:text-lg">Tu Orden de Combos</h3>
              </div>
              <button 
                onClick={() => setIsCartDrawerOpen(false)}
                className="text-white/70 hover:text-white bg-white/10 hover:bg-white/20 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                id="btn-close-cart-drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Items Body */}
            <div className="p-5 flex-grow overflow-y-auto space-y-4 text-left">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="bg-brand-dorado/10 p-3 rounded-full text-brand-dorado mb-3">
                    <Fish className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-brand-azul">¡Aún no hay comida aquí!</h4>
                  <p className="text-xs text-gray-400 mt-1 max-w-xs">
                    Regresa al menú de combos y añade tus filetes crujientes preferidos.
                  </p>
                  <button
                    onClick={() => handleScrollToSection('menu')}
                    className="mt-4 bg-brand-azul hover:bg-brand-azul-dark text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer shadow-md"
                  >
                    🔍 Ver Combos
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-gray-100 pb-2">
                    <span>Producto</span>
                    <span>Subtotal</span>
                  </div>
                  
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 py-3 border-b border-gray-50 items-start">
                      <img 
                        src={item.menuItem.image} 
                        alt={item.menuItem.name} 
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover rounded-xl border border-gray-100 shrink-0"
                      />
                      <div className="flex-grow min-w-0">
                        <h4 className="font-display font-bold text-xs text-brand-azul truncate">{item.menuItem.name}</h4>
                        {item.selectedExtras.length > 0 && (
                          <span className="text-[10px] text-brand-dorado-dark block truncate mt-0.5">
                            + {item.selectedExtras.map(e => e.name).join(', ')}
                          </span>
                        )}
                        
                        {/* Qty controller inside drawer */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => handleUpdateQty(item.id, item.quantity - 1)}
                            className="p-0.5 rounded bg-gray-100 text-brand-azul hover:bg-gray-200"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs font-extrabold w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQty(item.id, item.quantity + 1)}
                            className="p-0.5 rounded bg-gray-100 text-brand-azul hover:bg-gray-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="text-right shrink-0">
                        <span className="font-mono text-xs font-black text-brand-dorado-dark">
                          {formatCOP((item.menuItem.price + item.selectedExtras.reduce((sum, e)=>sum+e.price, 0)) * item.quantity)}
                        </span>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-[10px] text-brand-salsa hover:underline block mt-1 font-bold text-right ml-auto cursor-pointer"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer summary / Proceed CTA */}
            {cart.length > 0 && (
              <div className="bg-gray-50 p-5 border-t border-gray-100 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal Combos:</span>
                    <span className="font-mono">{formatCOP(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Envío a domicilio:</span>
                    <span>Se calcula en el paso 2</span>
                  </div>
                  <div className="pt-2 border-t border-gray-200 flex justify-between text-sm font-bold text-brand-azul">
                    <span>Total del Carrito:</span>
                    <span className="font-mono text-base font-black text-brand-dorado-dark">{formatCOP(cartTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={handleClearCart}
                    className="border-2 border-brand-salsa/20 text-brand-salsa hover:bg-brand-salsa/5 font-bold py-3 rounded-xl text-xs cursor-pointer transition-all active:scale-95"
                  >
                    Vaciar Carrito 🗑️
                  </button>
                  <button
                    onClick={() => handleScrollToSection('optimizer')}
                    className="bg-brand-salsa hover:bg-brand-salsa/90 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-brand-salsa/20 transition-all active:scale-95"
                    id="btn-drawer-proceed"
                  >
                    <span>Proceder al Envío</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
