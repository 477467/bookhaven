import { createFileRoute } from '@tanstack/react-router';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { BOOKS } from '../data/books';
import type { Book } from '../types';
import { useState, useEffect } from 'react';

export const Route = createFileRoute('/cart')({
  component: CartPage,
});

function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotal } = useCart();
  const [cartItems, setCartItems] = useState<Array<{ book: Book; quantity: number }>>([]);

  useEffect(() => {
    const items_list = Array.from(items.entries())
      .map(([bookId, quantity]) => {
        const book = BOOKS.find((b) => b.id === bookId);
        return { book: book!, quantity };
      })
      .filter((item) => item.book);
    setCartItems(items_list);
  }, [items]);

  const total = getTotal(BOOKS);
  const discount = cartItems.reduce(
    (sum, item) => sum + (item.book.old_price - item.book.price) * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="/" className="flex items-center gap-2 text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-600 text-white">
              📚
            </span>
            <span>BookHub UA</span>
          </a>
          <a href="/" className="text-emerald-600 hover:text-emerald-700 font-medium">
            ← Назад до каталогу
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <h1 className="text-3xl font-bold mb-8">Кошик</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-stone-600 mb-4">Кошик порожній</p>
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
              <a href="/">Повернутися до каталогу</a>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map(({ book, quantity }) => (
                  <div
                    key={book.id}
                    className="bg-white rounded-lg border border-stone-200 p-4 flex gap-4"
                  >
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-24 h-32 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{book.title}</h3>
                      <p className="text-stone-600 text-sm">{book.author}</p>
                      <p className="text-emerald-600 font-bold text-lg mt-2">
                        {book.price}₴
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(book.id, quantity - 1)}
                          className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-100"
                        >
                          −
                        </button>
                        <span className="w-8 text-center">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(book.id, quantity + 1)}
                          className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-100"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(book.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        Видалити
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg border border-stone-200 p-6 sticky top-20">
                <h2 className="text-xl font-bold mb-4">Замовлення</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-stone-600">
                    <span>Сума:</span>
                    <span>{total}₴</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Знижка:</span>
                      <span>-{discount}₴</span>
                    </div>
                  )}
                  <div className="border-t border-stone-200 pt-2 flex justify-between font-bold text-lg">
                    <span>Всього:</span>
                    <span className="text-emerald-600">{total}₴</span>
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full bg-emerald-600 hover:bg-emerald-700 mb-2"
                >
                  <a href="/checkout">Оформити замовлення</a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="w-full"
                >
                  <a href="/">Продовжити покупки</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
