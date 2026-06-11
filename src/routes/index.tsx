import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { BOOKS } from "../data/books";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BookHub UA — Онлайн-магазин книжок №1 в Україні" },
      {
        name: "description",
        content:
          "BookHub UA — онлайн-магазин книжок з понад 120 000 видань. Швидка доставка, оплата онлайн, безкоштовний самовивіз.",
      },
      { property: "og:title", content: "BookHub UA — Онлайн-магазин книжок" },
      {
        property: "og:description",
        content: "Купуйте книжки онлайн: художня, бізнес, дитяча література, навчальні видання.",
      },
    ],
  }),
  component: Home,
});

const CATEGORIES = [
  { id: "art", name: "Художня література", count: 18420, icon: "📖" },
  { id: "biz", name: "Бізнес і саморозвиток", count: 6210, icon: "💼" },
  { id: "kid", name: "Дитячі книжки", count: 9870, icon: "🧸" },
  { id: "edu", name: "Навчальна література", count: 12340, icon: "🎓" },
  { id: "sci", name: "Наука й технології", count: 4180, icon: "🔬" },
  { id: "ukr", name: "Українські автори", count: 7820, icon: "🇺🇦" },
];

function Home() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const { items: cartItems, addToCart } = useCart();
  const { user, isAuthenticated } = useAuth();

  const filtered = useMemo(() => 
    BOOKS.filter(
      (b) =>
        (cat === "all" || b.id % 3 === (cat === "art" ? 0 : 1)) &&
        (b.title.toLowerCase().includes(query.toLowerCase()) ||
          b.author.toLowerCase().includes(query.toLowerCase())),
    ),
    [cat, query]
  );

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="/" className="flex items-center gap-2 text-lg font-bold md:text-xl">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-600 text-white">
              📚
            </span>
            <span>BookHub UA</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex">
            <a href="#catalog" className="hover:text-emerald-700">
              Каталог
            </a>
            <a href="#categories" className="hover:text-emerald-700">
              Категорії
            </a>
            <a href="#promo" className="hover:text-emerald-700">
              Акції
            </a>
            <a href="#contact" className="hover:text-emerald-700">
              Контакти
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a 
              href="/cart"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-stone-100 hover:bg-stone-200">
              🛒
              {cartItems.size > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {cartItems.size}
                </span>
              )}
            </a>
            {isAuthenticated ? (
              <a 
                href="/auth/login"
                className="hidden rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 md:block">
                {user?.name || 'Акаунт'}
              </a>
            ) : (
              <a 
                href="/auth/login"
                className="hidden rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 md:block">
                Увійти
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                ⭐ Книгарня №1 в Україні
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                Знайди свою <span className="text-emerald-700">наступну книжку</span> за хвилину
              </h1>
              <p className="mt-4 max-w-xl text-base text-stone-600 md:text-lg">
                Понад 120 000 видань: художня, бізнес, дитяча, наукова література. Безкоштовна
                доставка від 500 грн.
              </p>

              {/* Search */}
              <div className="mt-6 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg shadow-emerald-900/5 ring-1 ring-stone-200 sm:flex-row">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Назва книги, автор або ISBN…"
                  className="flex-1 rounded-xl px-4 py-3 text-sm outline-none placeholder:text-stone-400"
                />
                <button
                  onClick={() => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })}
                  className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Шукати
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-stone-500">
                <span className="rounded-full bg-white px-3 py-1 ring-1 ring-stone-200">
                  Шевченко
                </span>
                <span className="rounded-full bg-white px-3 py-1 ring-1 ring-stone-200">Жадан</span>
                <span className="rounded-full bg-white px-3 py-1 ring-1 ring-stone-200">
                  Бізнес-бестселери
                </span>
              </div>
            </div>

            {/* Hero books stack */}
            <div className="relative hidden h-80 lg:block">
              {BOOKS.slice(0, 3).map((book, i) => (
                <img
                  key={book.id}
                  src={book.image}
                  alt={book.title}
                  className={`absolute h-64 w-44 rounded-lg object-cover shadow-2xl ring-1 ring-black/10 ${
                    i === 0 ? "left-10 top-4 rotate-[-8deg]" :
                    i === 1 ? "left-44 top-0 h-72 w-48 rotate-[4deg]" :
                    "left-80 top-8 rotate-[-3deg]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["120K+", "книжок"],
              ["4.9★", "рейтинг"],
              ["24 год", "доставка"],
              ["350K+", "клієнтів"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-white p-4 ring-1 ring-stone-200">
                <div className="text-2xl font-bold text-emerald-700">{v}</div>
                <div className="text-xs text-stone-500">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <h2 className="text-2xl font-bold md:text-3xl">Категорії</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`group rounded-xl p-4 text-left ring-1 transition ${
                cat === c.id
                  ? "bg-emerald-600 text-white ring-emerald-600"
                  : "bg-white ring-stone-200 hover:ring-emerald-400"
              }`}
            >
              <div className="text-2xl">{c.icon}</div>
              <div className="mt-2 text-sm font-semibold">{c.name}</div>
              <div className={`text-xs ${cat === c.id ? "text-emerald-100" : "text-stone-500"}`}>
                {c.count.toLocaleString("uk-UA")} книжок
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold md:text-3xl">Популярне</h2>
          <button
            onClick={() => {
              setCat("all");
              setQuery("");
            }}
            className="text-sm font-medium text-emerald-700 hover:underline"
          >
            Скинути фільтри
          </button>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {(filtered.length ? filtered : BOOKS).map((b) => (
            <article
              key={b.id}
              className="overflow-hidden rounded-xl bg-white ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
                <img 
                  src={b.image} 
                  alt={b.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='400'%3E%3Crect fill='%23${Math.floor(Math.random()*16777215).toString(16)}' width='300' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='20' fill='white' text-anchor='middle' dominant-baseline='middle' font-family='Arial' font-weight='bold'%3E${b.title}%3C/text%3E%3C/svg%3E`;
                  }}
                />
                <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-xs font-bold backdrop-blur">
                  -{Math.round(((b.old_price - b.price) / b.old_price) * 100)}%
                </div>
              </div>
              <div className="p-3">
                <div className="line-clamp-1 text-sm font-semibold">{b.title}</div>
                <div className="text-xs text-stone-500">{b.author}</div>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <div className="text-base font-bold text-emerald-700">{b.price} ₴</div>
                    <div className="text-xs text-stone-400 line-through">{b.old_price} ₴</div>
                  </div>
                  <div className="text-xs text-amber-600">★ {b.rating}</div>
                </div>
                <button
                  onClick={() => addToCart(b.id)}
                  className="mt-3 w-full rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  У кошик
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Promo strip */}
      <section id="promo" className="bg-emerald-700 py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["🚚", "Швидка доставка", "Нова Пошта 1–2 дні по Україні"],
              ["💳", "Безпечна оплата", "LiqPay, картки Visa/MC, Apple Pay"],
              ["↩️", "14 днів на повернення", "Без зайвих запитань"],
            ].map(([i, t, d]) => (
              <div key={t} className="rounded-xl bg-emerald-800/40 p-5">
                <div className="text-3xl">{i}</div>
                <div className="mt-2 text-base font-bold">{t}</div>
                <div className="text-sm text-emerald-100">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-sm text-stone-500 md:flex md:items-center md:justify-between md:px-6">
          <div>© 2026 BookHub UA · Полтава · Україна</div>
          <div className="mt-2 flex gap-4 md:mt-0">
            <a href="#" className="hover:text-emerald-700">
              Допомога
            </a>
            <a href="#" className="hover:text-emerald-700">
              Доставка
            </a>
            <a href="#" className="hover:text-emerald-700">
              Конфіденційність
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
