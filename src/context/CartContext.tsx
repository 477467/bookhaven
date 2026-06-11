import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Book } from '../types';

interface CartContextType {
  items: Map<number, number>; // book_id -> quantity
  addToCart: (bookId: number, quantity?: number) => void;
  removeFromCart: (bookId: number) => void;
  updateQuantity: (bookId: number, quantity: number) => void;
  clearCart: () => void;
  getCartItems: (books: Book[]) => Array<{ book: Book; quantity: number }>;
  getTotal: (books: Book[]) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Map<number, number>>(new Map());

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setItems(new Map(Object.entries(parsed).map(([k, v]) => [parseInt(k), v as number])));
      } catch (error) {
        console.error('Failed to load cart:', error);
      }
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    const obj = Object.fromEntries(items);
    localStorage.setItem('cart', JSON.stringify(obj));
  }, [items]);

  const addToCart = (bookId: number, quantity = 1) => {
    setItems((prev) => {
      const newItems = new Map(prev);
      newItems.set(bookId, (newItems.get(bookId) || 0) + quantity);
      return newItems;
    });
  };

  const removeFromCart = (bookId: number) => {
    setItems((prev) => {
      const newItems = new Map(prev);
      newItems.delete(bookId);
      return newItems;
    });
  };

  const updateQuantity = (bookId: number, quantity: number) => {
    setItems((prev) => {
      const newItems = new Map(prev);
      if (quantity <= 0) {
        newItems.delete(bookId);
      } else {
        newItems.set(bookId, quantity);
      }
      return newItems;
    });
  };

  const clearCart = () => {
    setItems(new Map());
  };

  const getCartItems = (books: Book[]) => {
    return Array.from(items.entries())
      .map(([bookId, quantity]) => {
        const book = books.find((b) => b.id === bookId);
        return { book: book!, quantity };
      })
      .filter((item) => item.book);
  };

  const getTotal = (books: Book[]) => {
    return Array.from(items.entries()).reduce((sum, [bookId, quantity]) => {
      const book = books.find((b) => b.id === bookId);
      return sum + (book?.price || 0) * quantity;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartItems,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
