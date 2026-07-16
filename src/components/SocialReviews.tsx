import React, { useState } from 'react';
import { Review } from '../types';
import { REVIEWS_DATA } from '../data';
import { Star, MessageSquare, PenTool, CheckCircle, Flame } from 'lucide-react';

export default function SocialReviews() {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS_DATA);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: '',
    tag: 'Cliente Satisfecho'
  });
  const [submitted, setSubmitted] = useState(false);

  // Calculate stats
  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const submittedReview: Review = {
      id: `rev-custom-${Date.now()}`,
      name: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: 'Hace un momento',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', // standard high quality avatar fallback
      tag: newReview.tag
    };

    setReviews([submittedReview, ...reviews]);
    setSubmitted(true);
    setNewReview({ name: '', rating: 5, comment: '', tag: 'Cliente Satisfecho' });
    
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 3500);
  };

  return (
    <section id="reviews" className="py-16 md:py-24 px-4 bg-brand-azul text-brand-fondo relative overflow-hidden">
      
      {/* Decorative ocean light ray bubble blur */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-brand-dorado/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-salsa/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Title */}
        <div className="text-center mb-12">
          <span className="font-sans font-extrabold text-xs md:text-sm text-brand-dorado tracking-wider uppercase block mb-2">
            ⭐ ¿Qué dicen en Cali?
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white">
            La Gente Confirma la Crocancia
          </h2>
          <div className="w-20 h-1.5 bg-brand-dorado mx-auto mt-4 rounded-full"></div>
          <p className="font-sans text-sm md:text-base text-brand-fondo/80 max-w-xl mx-auto mt-4 leading-relaxed">
            Nuestros comensales confirman que enviamos todo caliente, crujiente y abundante. ¡Prueba social 100% valluna!
          </p>
        </div>

        {/* Aggregated Rating summary block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Aggregated score card */}
          <div className="md:col-span-4 bg-brand-azul-dark/60 border border-brand-dorado/30 rounded-3xl p-6 md:p-8 text-center flex flex-col items-center justify-center">
            <span className="font-display font-black text-6xl text-brand-dorado mb-2">{averageRating}</span>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-brand-dorado text-brand-dorado" />
              ))}
            </div>
            <span className="font-sans font-bold text-sm text-brand-fondo/90">Calificación Promedio</span>
            <span className="font-mono text-xs text-brand-fondo/60 mt-1">Basado en {reviews.length} opiniones de Cali</span>
            
            <button
              onClick={() => setShowForm(!showForm)}
              className="mt-6 w-full bg-brand-dorado hover:bg-brand-dorado-dark text-brand-azul-dark font-black text-xs px-5 py-3 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-dorado/15 transition-all"
              id="btn-toggle-review-form"
            >
              <PenTool className="w-4 h-4" />
              <span>Dejar Mi Opinión ✍️</span>
            </button>
          </div>

          {/* Review List cards */}
          <div className="md:col-span-8 flex flex-col gap-5">
            {reviews.map((rev) => (
              <div 
                key={rev.id}
                className="bg-brand-azul-dark/45 border border-white/5 rounded-3xl p-5 md:p-6 text-left hover:border-brand-dorado/20 transition-all flex flex-col sm:flex-row gap-4 items-start"
                id={`review-${rev.id}`}
              >
                {/* User avatar */}
                <img 
                  src={rev.avatar} 
                  alt={rev.name} 
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-brand-dorado/30 shrink-0"
                />
                
                {/* Review info */}
                <div className="flex-grow">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-display font-bold text-sm md:text-base text-white">{rev.name}</h4>
                      <div className="flex gap-0.5 mt-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-brand-dorado text-brand-dorado" />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-brand-dorado/15 text-brand-dorado font-bold px-2 py-0.5 rounded-full">
                        {rev.tag || 'Caleño'}
                      </span>
                      <span className="text-[10px] text-brand-fondo/50 font-sans">{rev.date}</span>
                    </div>
                  </div>
                  <p className="font-sans text-xs md:text-sm text-brand-fondo/80 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Interactive write a review form overlay/section */}
        {showForm && (
          <div className="mt-8 bg-brand-azul-dark border-2 border-brand-dorado rounded-3xl p-6 md:p-8 text-left animate-scale-in" id="add-review-panel">
            {submitted ? (
              <div className="text-center py-8 flex flex-col items-center">
                <div className="bg-brand-limon/20 p-4 rounded-full text-brand-limon mb-4">
                  <CheckCircle className="w-10 h-10 animate-bounce" />
                </div>
                <h4 className="font-display font-extrabold text-lg text-white">¡Gracias por tu opinión valluna!</h4>
                <p className="text-sm text-brand-fondo/80 mt-1 max-w-sm">
                  Hemos agregado tu recomendación. Los caleños te lo agradecen.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display font-black text-lg text-brand-dorado flex items-center gap-2">
                  <Flame className="w-5 h-5 text-brand-dorado fill-brand-dorado" />
                  <span>Cuéntale a Cali qué tal te pareció Desafío 2</span>
                </h3>
                <p className="text-xs text-brand-fondo/60">
                  Tu reseña social ayuda a que más caleños prueben el pescado más crocante de la ciudad.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-bold text-brand-dorado uppercase tracking-wider">Tu Nombre / Apodo *</label>
                    <input 
                      type="text" 
                      placeholder="Ej. Carlos H."
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      className="p-3 bg-brand-azul-dark/80 border-2 border-white/10 rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm text-white"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-bold text-brand-dorado uppercase tracking-wider">Calificación *</label>
                    <div className="flex items-center gap-1.5 h-12">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="text-brand-dorado hover:scale-125 transition-transform cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${newReview.rating >= star ? 'fill-brand-dorado' : 'text-brand-fondo/30'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-brand-dorado uppercase tracking-wider">¿Qué te encantó? (Porción, Crocancia, Salsas) *</label>
                  <textarea 
                    placeholder="Escribe tu opinión honesta aquí..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="p-3 bg-brand-azul-dark/80 border-2 border-white/10 rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm text-white h-24 resize-none"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-brand-dorado uppercase tracking-wider">¿En qué barrio estás? (Para el tag de origen)</label>
                  <select
                    value={newReview.tag}
                    onChange={(e) => setNewReview({ ...newReview, tag: e.target.value })}
                    className="p-3 bg-brand-azul-dark/80 border-2 border-white/10 rounded-xl focus:border-brand-dorado outline-none text-xs md:text-sm text-white cursor-pointer"
                  >
                    <option value="Vecino de San Antonio">Vecino de San Antonio 🏡</option>
                    <option value="Cliente VIP Ciudad Jardín">Cliente VIP Ciudad Jardín 🌴</option>
                    <option value="Sabor Caleño Flora">Sabor Caleño Flora 🌸</option>
                    <option value="Limonar Fiel">Limonar Fiel 🐟</option>
                    <option value="Cliente Satisfecho">Cliente Satisfecho ⭐</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-5 py-2.5 rounded-xl border-2 border-white/10 text-brand-fondo hover:bg-white/5 font-bold text-xs cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-brand-dorado hover:bg-brand-dorado-dark text-brand-azul-dark font-black text-xs rounded-xl shadow-lg shadow-brand-dorado/15 cursor-pointer"
                  >
                    Publicar Mi Opinión 🚀
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
