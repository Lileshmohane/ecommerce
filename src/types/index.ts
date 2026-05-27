export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  sku: string;
  description: string;
  sizes: string[];
  features: string[];
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  total: number;
}
