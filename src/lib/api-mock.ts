// Mock API responses for testing
// In production, replace these with actual API calls to your backend

export async function mockLogin(email: string, password: string) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Mock validation
  if (!email || !password) {
    throw new Error('Email та пароль обов\'язкові');
  }

  if (password.length < 6) {
    throw new Error('Пароль має містити щонайменше 6 символів');
  }

  // Mock user data
  return {
    user: {
      id: 1,
      email,
      name: email.split('@')[0],
      created_at: new Date().toISOString(),
    },
    token: 'mock-token-' + Date.now(),
  };
}

export async function mockRegister(
  email: string,
  password: string,
  name: string
) {
  await new Promise(resolve => setTimeout(resolve, 500));

  if (!email || !password || !name) {
    throw new Error('Всі поля обов\'язкові');
  }

  if (password.length < 6) {
    throw new Error('Пароль має містити щонайменше 6 символів');
  }

  // Check if email already exists
  if (email === 'existing@example.com') {
    throw new Error('Цей email вже використовується');
  }

  return {
    user: {
      id: Math.floor(Math.random() * 10000),
      email,
      name,
      created_at: new Date().toISOString(),
    },
    token: 'mock-token-' + Date.now(),
  };
}

export async function mockPlaceOrder(
  items: Array<{ book_id: number; quantity: number }>,
  total: number,
  phone: string,
  address: string,
  city: string,
  notes: string,
  paymentMethod: string
) {
  await new Promise(resolve => setTimeout(resolve, 800));

  if (!items.length) {
    throw new Error('Кошик порожній');
  }

  if (!phone || !address || !city) {
    throw new Error('Всі поля для доставки обов\'язкові');
  }

  return {
    order: {
      id: Math.floor(Math.random() * 100000),
      status: 'pending',
      total,
      created_at: new Date().toISOString(),
      items,
    },
  };
}

export async function mockGetUserOrders(userId: number) {
  await new Promise(resolve => setTimeout(resolve, 300));

  return {
    orders: [
      {
        id: 1001,
        user_id: userId,
        total: 650,
        status: 'delivered',
        created_at: '2026-06-01T10:00:00Z',
        items: [
          { book_id: 1, quantity: 2, price: 320 },
          { book_id: 3, quantity: 1, price: 240 },
        ],
      },
    ],
  };
}
