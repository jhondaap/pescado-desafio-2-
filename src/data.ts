import { MenuItem, ExtraItem, Review, CaliNeighborhood } from './types';

// Import our generated images
import heroImg from './assets/images/hero_fried_fish_1784239072023.jpg';
import comboPersonalImg from './assets/images/combo_personal_1784239083358.jpg';
import comboFamiliarImg from './assets/images/combo_familiar_1784239093706.jpg';
import pataconesImg from './assets/images/adicionales_patacones_1784239105244.jpg';

export const IMAGES = {
  hero: heroImg,
  comboPersonal: comboPersonalImg,
  comboFamiliar: comboFamiliarImg,
  patacones: pataconesImg
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'combo-personal-desafio',
    name: 'Combo Desafío Personal 🐟',
    description: 'Filetes de pescado apanado súper dorados y crujientes, acompañados de porción de papitas fritas crujientes, salsa tártara de la casa y gaseosa fría de 350ml.',
    price: 18900,
    category: 'personales',
    image: IMAGES.comboPersonal,
    highlights: ['Pescado 100% fresco', 'Apanado secreto crocante', 'Listo en 15 mins'],
    badge: 'El Favorito Diario'
  },
  {
    id: 'combo-filete-premium',
    name: 'Combo Filete Gigante Desafío 👑',
    description: 'Un filete premium gigante de pescado blanco apanado de manera artesanal, porción de papas fritas rústicas con sal de limón, doble salsa tártara especial de la casa y bebida fría.',
    price: 22900,
    category: 'personales',
    image: IMAGES.comboPersonal,
    highlights: ['Filete XL extra carnoso', 'Papas rústicas exclusivas', 'Salsa tártara doble'],
    badge: 'Más Vendido'
  },
  {
    id: 'combo-familiar-desafio',
    name: 'Súper Combo Familiar Desafío 👨‍👩‍👧‍👦',
    description: '¡Una montaña de sabor! Abundantes filetes de pescado apanado crocante, porción gigante de papas fritas familiares, canasta de patacones crocantes Cali style, salsas especiales de la casa y gaseosa familiar de 1.5L.',
    price: 49900,
    category: 'compartir',
    image: IMAGES.comboFamiliar,
    highlights: ['Comen 3 a 4 personas', 'Incluye patacones y hogao', 'La mejor relación calidad-precio'],
    badge: 'Súper Económico'
  },
  {
    id: 'combo-duo-marino',
    name: 'Combo Pareja / Dúo Marino ⚓',
    description: 'La opción perfecta para dos: 4 filetes de pescado apanado dorado, porción doble de papas fritas, canasta mediana de patacones crujientes con hogao, salsas tártaras y 2 gaseosas heladas.',
    price: 36900,
    category: 'compartir',
    image: IMAGES.comboFamiliar,
    highlights: ['Perfecto para compartir', 'Patacones con hogao valluno', '2 salsas tártaras'],
    badge: 'Ideal Parejas'
  },
  {
    id: 'extra-patacones-hogao',
    name: 'Patacones Vallunos con Hogao 🥑',
    description: 'Porción extra de 4 patacones gigantes, crujientes, fritos al momento, acompañados de nuestro hogao casero tradicional (sofrito de tomate, cebolla y especias secretas).',
    price: 8500,
    category: 'adicionales',
    image: IMAGES.patacones,
    highlights: ['Receta tradicional valluna', 'Patacón hecho a mano', '100% libre de grasa excesiva']
  },
  {
    id: 'extra-papas-limon',
    name: 'Papitas con Sal de Limón 🍋',
    description: 'Porción generosa de papas fritas corte francés, sazonadas con nuestra mezcla secreta de sal, especias y un toque cítrico de limón.',
    price: 6500,
    category: 'adicionales',
    image: 'https://picsum.photos/seed/papas/400/300'
  },
  {
    id: 'extra-tartara-grande',
    name: 'Salsa Tártara Especial (Grande) 🥣',
    description: 'El alma de la casa en envase de 4oz para los verdaderos amantes del aderezo tártaro artesanal. Receta secreta de Desafío 2.',
    price: 2500,
    category: 'adicionales',
    image: 'https://picsum.photos/seed/sauce/400/300'
  }
];

export const EXTRAS_LIST: ExtraItem[] = [
  { id: 'ext-tartara', name: 'Salsa Tártara extra (+2 oz)', price: 1500, category: 'salsas' },
  { id: 'ext-hogao', name: 'Hogao casero adicional', price: 2000, category: 'salsas' },
  { id: 'ext-papas', name: 'Doble porción de papitas', price: 4000, category: 'acompañantes' },
  { id: 'ext-patacon', name: 'Patacón extra grande', price: 1800, category: 'acompañantes' },
  { id: 'ext-gaseosa', name: 'Cambiar a gaseosa familiar de 1.5L', price: 3500, category: 'bebidas' }
];

export const CALI_NEIGHBORHOODS: CaliNeighborhood[] = [
  { name: 'San Antonio', zone: 'Oeste', shippingCost: 4000, deliveryTime: '25-35 min' },
  { name: 'El Peñón', zone: 'Oeste', shippingCost: 4000, deliveryTime: '25-35 min' },
  { name: 'Granada', zone: 'Norte', shippingCost: 4500, deliveryTime: '30-40 min' },
  { name: 'La Flora', zone: 'Norte', shippingCost: 5000, deliveryTime: '35-45 min' },
  { name: 'El Limonar', zone: 'Sur', shippingCost: 3500, deliveryTime: '20-30 min' },
  { name: 'Ciudad Jardín', zone: 'Sur', shippingCost: 5000, deliveryTime: '30-40 min' },
  { name: 'Valle de Lili', zone: 'Sur', shippingCost: 4500, deliveryTime: '30-40 min' },
  { name: 'El Caney', zone: 'Sur', shippingCost: 4000, deliveryTime: '25-35 min' },
  { name: 'Serranía / Tequendama', zone: 'Sur', shippingCost: 3000, deliveryTime: '15-25 min' },
  { name: 'El Guabal', zone: 'Centro-Sur', shippingCost: 3000, deliveryTime: '20-30 min' },
  { name: 'Otro Barrio (Cali)', zone: 'Otros', shippingCost: 5000, deliveryTime: '35-50 min' }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    name: 'Marcela G.',
    rating: 5,
    comment: 'El pescado apanado es una locura: súper crocante por fuera, jugoso por dentro y nada grasoso. Los combos familiares son gigantescos y las salsas que mandan son deliciosas. La relación calidad-precio es insuperable en Cali. ¡Recomendadísimo para pedir el fin de semana!',
    date: 'Hace 2 días',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    tag: 'Cliente Verificado'
  },
  {
    id: 'rev-2',
    name: 'Andrés Felipe M.',
    rating: 5,
    comment: 'Llegó volando a Ciudad Jardín, todavía quemaba el pescado. Crujiente de verdad, las papitas con sal de limón son un vicio. Excelente servicio.',
    date: 'Hace 5 días',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    tag: 'Cliente VIP'
  },
  {
    id: 'rev-3',
    name: 'Sandra Patricia O.',
    rating: 5,
    comment: 'Los patacones con hogao son deliciosos y los combos familiares resuelven el almuerzo del domingo para toda la casa. Buen precio y porciones abundantes.',
    date: 'Hace 1 semana',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    tag: 'Sabor Caleño'
  }
];
