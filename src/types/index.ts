export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  old_price: number;
  rating: number;
  image: string;
  color: string;
  description?: string;
  category?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  created_at: string;
}

export interface CartItem {
  book_id: number;
  quantity: number;
}

export interface Order {
  id: number;
  user_id: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  created_at: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  book_id: number;
  quantity: number;
  price: number;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
  token?: string;
}
