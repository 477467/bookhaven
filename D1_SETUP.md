# Налаштування Cloudflare D1 Бази Даних

Цей проект використовує Cloudflare D1 для зберігання даних про користувачів, книги та замовлення.

## 📋 Передумови

- [Cloudflare Account](https://dash.cloudflare.com)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- Встановлені залежності проекту (`npm install` або `bun install`)

## 🚀 Етапи налаштування

### 1. Створення D1 бази даних

```bash
# Створити нову D1 базу даних
wrangler d1 create bookstore

# Ви отримаєте ID БД, додайте його в wrangler.jsonc:
[[env.production.d1_databases]]
binding = "DB"
database_name = "bookstore"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

### 2. Ініціалізація схеми

```bash
# Виконати SQL схему для створення таблиць
wrangler d1 execute bookstore --file=./src/server/schema.sql --remote
```

### 3. Заповнення даних (опціонально)

```bash
# Вставити тестові дані
wrangler d1 execute bookstore --command='
INSERT INTO books (title, author, price, old_price, rating, image, color, category) VALUES
("Кобзар", "Тарас Шевченко", 320, 420, 4.9, "https://images.unsplash.com/...", "from-amber-200 to-amber-500", "art"),
("Тигролови", "Іван Багряний", 285, 350, 4.8, "https://images.unsplash.com/...", "from-emerald-200 to-emerald-600", "art");
' --remote
```

## 📝 Структура wrangler.jsonc

```json
{
  "name": "bookstore",
  "type": "app",
  "compatibility_date": "2025-01-01",
  
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "bookstore",
      "database_id": "YOUR_DATABASE_ID"
    }
  ],
  
  "env": {
    "production": {
      "d1_databases": [
        {
          "binding": "DB",
          "database_name": "bookstore",
          "database_id": "YOUR_DATABASE_ID"
        }
      ]
    }
  }
}
```

## 🔧 Функції Workers для D1

Створіть файл `src/server/db.ts` для взаємодії з D1:

```typescript
import type { D1Database } from '@cloudflare/workers-types';

export interface Env {
  DB: D1Database;
}

export async function getBooks(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM books').all();
  return results;
}

export async function getUserByEmail(db: D1Database, email: string) {
  const { results } = await db.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
  return results;
}

export async function createOrder(
  db: D1Database,
  userId: number,
  total: number,
  items: Array<{ book_id: number; quantity: number; price: number }>
) {
  const { success, meta } = await db.prepare(`
    INSERT INTO orders (user_id, total, status)
    VALUES (?, ?, 'pending')
  `).bind(userId, total).run();
  
  if (!success) throw new Error('Failed to create order');
  
  const orderId = meta.last_row_id;
  
  // Insert order items
  for (const item of items) {
    await db.prepare(`
      INSERT INTO order_items (order_id, book_id, quantity, price)
      VALUES (?, ?, ?, ?)
    `).bind(orderId, item.book_id, item.quantity, item.price).run();
  }
  
  return orderId;
}
```

## 📚 SQL Запити

### Отримати всі книги

```sql
SELECT * FROM books ORDER BY created_at DESC;
```

### Отримати замовлення користувача

```sql
SELECT 
  o.id, o.user_id, o.total, o.status, o.created_at,
  oi.id as item_id, oi.book_id, oi.quantity, oi.price
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
WHERE o.user_id = ? AND o.created_at > datetime('now', '-30 days')
ORDER BY o.created_at DESC;
```

### Топ-20 найбільш популярних книг

```sql
SELECT 
  b.*,
  COUNT(oi.id) as purchase_count
FROM books b
LEFT JOIN order_items oi ON b.id = oi.book_id
GROUP BY b.id
ORDER BY purchase_count DESC
LIMIT 20;
```

## 🔐 Безпека

1. **Хешування паролей**: Використовуйте bcrypt для хешування паролів перед зберіганням
2. **JWT токени**: Реалізуйте JWT аутентифікацію для API
3. **Валідація даних**: Завжди валідуйте вхідні дані на серверу
4. **SQL Injection**: Використовуйте параметризовані запити (D1 автоматично це робить)

## 🧪 Тестування локально

```bash
# Запустити з локальною D1 базою
wrangler dev

# Перші запити будуть до локальної БД
# Для синхронізації з remote БД скористайтесь:
wrangler d1 execute bookstore --command='...' --local
```

## 📊 Моніторинг

На [Cloudflare Dashboard](https://dash.cloudflare.com):
1. Перейдіть до вашого проекту
2. Виберіть "D1 Databases"
3. Виберіть базу "bookstore"
4. Переглядайте запити та статистику

## 🆘 Розв'язання проблем

**Problem**: "Database not found"
```bash
# Перевірте ID та прив'язування в wrangler.jsonc
wrangler d1 list
```

**Problem**: "Schema error"
```bash
# Перевірте синтаксис SQL у schema.sql
wrangler d1 execute bookstore --file=./src/server/schema.sql --local
```

---

Детальна документація: [Cloudflare D1 Docs](https://developers.cloudflare.com/d1/)
