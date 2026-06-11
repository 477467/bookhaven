import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { mockPlaceOrder } from '../lib/api-mock';
import { BOOKS } from '../data/books';

export const Route = createFileRoute('/checkout')({
  component: CheckoutPage,
});

function CheckoutPage() {
  const { user, isAuthenticated } = useAuth();
  const { items, getTotal, clearCart } = useCart();
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Київ');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState('');

  const cartItems = Array.from(items.entries())
    .map(([bookId, quantity]) => {
      const book = BOOKS.find((b) => b.id === bookId);
      return { book: book!, quantity };
    })
    .filter((item) => item.book);

  const total = getTotal(BOOKS);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-lg border border-stone-200 p-8 max-w-md w-full text-center">
          <p className="text-lg mb-4">Потрібно увійти для оформлення замовлення</p>
          <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700">
            <a href="/auth/login">Увійти</a>
          </Button>
          <Button asChild variant="outline" className="w-full mt-2">
            <a href="/auth/register">Зареєструватися</a>
          </Button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-lg border border-stone-200 p-8 max-w-md w-full text-center">
          <p className="text-lg mb-4">Кошик порожній</p>
          <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700">
            <a href="/">Повернутися до каталогу</a>
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsProcessing(true);

    try {
      const orderItems = Array.from(items.entries()).map(([bookId, quantity]) => {
        const book = BOOKS.find((b) => b.id === bookId);
        return {
          book_id: bookId,
          quantity,
          price: book?.price || 0,
        };
      });

      await mockPlaceOrder(
        orderItems,
        total,
        phone,
        address,
        city,
        notes,
        paymentMethod
      );

      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Помилка при оформленні замовлення');
    } finally {
      setIsProcessing(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-lg border border-stone-200 p-8 max-w-md w-full text-center">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-4">Замовлення успішно оформлено!</h1>
          <p className="text-stone-600 mb-2">
            Дякуємо за вашу покупку!
          </p>
          <p className="text-stone-600 mb-6 text-sm">
            Деталі замовлення були надіслані на {user?.email}
          </p>
          <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700">
            <a href="/">Повернутися до каталогу</a>
          </Button>
        </div>
      </div>
    );
  }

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
          <a href="/cart" className="text-emerald-600 hover:text-emerald-700 font-medium">
            ← Назад до кошика
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <h1 className="text-3xl font-bold mb-8">Оформлення замовлення</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Delivery Info */}
              <div className="bg-white rounded-lg border border-stone-200 p-6">
                <h2 className="text-xl font-bold mb-4">Доставка</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="phone">Номер телефону</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+380 XX XXX XX XX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="city">Місто</Label>
                    <Input
                      id="city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address">Адреса доставки</Label>
                    <Textarea
                      id="address"
                      placeholder="Вулиця, будинок, квартира"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="mt-1"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes">Примітки до замовлення</Label>
                    <Textarea
                      id="notes"
                      placeholder="Додаткові вказівки для кур'єра (необов'язково)"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1"
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-lg border border-stone-200 p-6">
                <h2 className="text-xl font-bold mb-4">Спосіб оплати</h2>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-stone-200 rounded cursor-pointer hover:bg-stone-50">
                    <input
                      type="radio"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>Картка</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-stone-200 rounded cursor-pointer hover:bg-stone-50">
                    <input
                      type="radio"
                      value="transfer"
                      checked={paymentMethod === 'transfer'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>Банківський переказ</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-stone-200 rounded cursor-pointer hover:bg-stone-50">
                    <input
                      type="radio"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>При отриманні (Cash on Delivery)</span>
                  </label>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-emerald-600 hover:bg-emerald-700 py-3 text-lg"
              >
                {isProcessing ? 'Обробка...' : `Оплатити ${total}₴`}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-stone-200 p-6 sticky top-20">
              <h2 className="text-xl font-bold mb-4">Ваше замовлення</h2>
              <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
                {cartItems.map(({ book, quantity }) => (
                  <div key={book.id} className="text-sm">
                    <div className="flex justify-between">
                      <span className="font-medium">{book.title}</span>
                      <span className="text-stone-600">x{quantity}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>{book.price}₴</span>
                      <span>{book.price * quantity}₴</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-stone-200 pt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Всього:</span>
                  <span className="text-emerald-600">{total}₴</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
