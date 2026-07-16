export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'personales' | 'compartir' | 'adicionales';
  image: string;
  highlights?: string[];
  badge?: string;
}

export interface ExtraItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

export interface CartItem {
  id: string; // Unique ID for cart item (menuItemId + serialized extras to allow duplicates with different extras)
  menuItem: MenuItem;
  quantity: number;
  selectedExtras: ExtraItem[];
}

export interface ShippingData {
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  notes: string;
  paymentMethod: 'efectivo' | 'transferencia' | 'datafono';
  cashAmount?: string; // If paying with cash, how much change is needed
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  tag?: string;
}

export interface CaliNeighborhood {
  name: string;
  zone: string;
  shippingCost: number;
  deliveryTime: string;
}
