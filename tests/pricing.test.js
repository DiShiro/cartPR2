const {
  getSubtotal,
  getQuantityDiscount,
  getCategoryDiscount,
  getBulkDiscount,
  getTotal,
} = require('../src/pricing');

describe('pricing', () => {
  test('getQuantityDiscount: разные пороги количества', () => {
    const baseItem = { id: '1', title: 'X', price: 1000, category: 'clothing' };

    expect(getQuantityDiscount({ ...baseItem, quantity: 2 })).toBe(0);
    expect(getQuantityDiscount({ ...baseItem, quantity: 3 })).toBeCloseTo(150, 5);
    expect(getQuantityDiscount({ ...baseItem, quantity: 4 })).toBeCloseTo(200, 5);
    expect(getQuantityDiscount({ ...baseItem, quantity: 5 })).toBeCloseTo(500, 5);
    expect(getQuantityDiscount({ ...baseItem, quantity: 9 })).toBeCloseTo(900, 5);
    expect(getQuantityDiscount({ ...baseItem, quantity: 10 })).toBeCloseTo(1500, 5);
  });

  test('getCategoryDiscount: 5% на книги и 7% на электронику при subtotal >= 10000', () => {
    const cart = [
      { id: 'b1', title: 'Книга', price: 1000, quantity: 2, category: 'books' },
      { id: 'e1', title: 'Ноутбук', price: 5000, quantity: 2, category: 'electronics' },
    ];

    expect(getSubtotal(cart)).toBe(12000);
    expect(getCategoryDiscount(cart)).toBeCloseTo(800, 5);
  });

  test('getCategoryDiscount: если subtotal < 10000, 7% на электронику не применяется', () => {
    const cart = [
      { id: 'b1', title: 'Книга', price: 1000, quantity: 1, category: 'books' },
      { id: 'e1', title: 'Мышь', price: 3000, quantity: 1, category: 'electronics' },
    ];

    expect(getCategoryDiscount(cart)).toBeCloseTo(50, 5);
  });

  test('getTotal: обычная корзина — итог равен subtotal минус все скидки', () => {
    const cart = [
      { id: 'e1', title: 'Ноутбук', price: 5000, quantity: 5, category: 'electronics' }
    ];

    expect(getSubtotal(cart)).toBe(25000);
    expect(getQuantityDiscount(cart[0])).toBeCloseTo(2500, 5);
    expect(getCategoryDiscount(cart)).toBeCloseTo(1750, 5);
    expect(getBulkDiscount(cart)).toBe(0);
    expect(getTotal(cart)).toBe(20750);
  });

  test('getTotal: не уходит в минус (Math.max(0, ...))', () => {
    const cart = [
      { id: 'e1', title: 'Тест', price: -1000, quantity: 20, category: 'electronics' }
    ];

    expect(getTotal(cart)).toBe(0);
  });
});