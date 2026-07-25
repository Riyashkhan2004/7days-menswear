export interface Product {
  id: string;
  name: string;
  category: 'shirts' | 'trousers' | 'ethnic' | 'denim' | 'footwear' | 'accessories';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  tag?: string;
  colors: string[];
  sizes: string[];
  image: string;
  secondaryImage: string;
  description: string;
  details: string[];
  isNewArrival?: boolean;
  isBestseller?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  itemCount: string;
  image: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  season: string;
  image: string;
  aspectRatio: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  comment: string;
  rating: number;
}
