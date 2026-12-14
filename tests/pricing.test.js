const {
  getSubtotal,
  getQuantityDiscount,
  getCategoryDiscount,
  getBulkDiscount,
  getTotal,
} = require('../src/pricing');

describe('getQuantityDiscount', () => {
  const baseItem = { id: '1', title: 'Товар', price: 1000, category: 'clothing' };

  test('менее 3 шт (2 шт) — скидки нет (0)', () => {
    expect(getQuantityDiscount({ ...baseItem, quantity: 2 })).toBe(0);
  });

  test('граница 3 шт — скидка 5%', () => {
    expect(getQuantityDiscount({ ...baseItem, quantity: 3 })).toBeCloseTo(150, 5);
  });

  test('4 шт — ещё 5%', () => {
    expect(getQuantityDiscount({ ...baseItem, quantity: 4 })).toBeCloseTo(200, 5);
  });

  test('граница 5 шт — скидка 10%', () => {
    expect(getQuantityDiscount({ ...baseItem, quantity: 5 })).toBeCloseTo(500, 5);
  });

  test('9 шт — ещё 10%', () => {
    expect(getQuantityDiscount({ ...baseItem, quantity: 9 })).toBeCloseTo(900, 5);
  });

  test('граница 10 шт — скидка 15%', () => {
    expect(getQuantityDiscount({ ...baseItem, quantity: 10 })).toBeCloseTo(1500, 5);
  });
});

describe('getCategoryDiscount', () => {
  test('5% на книги и 7% на электронику при subtotal >= 10000', () => {
    const cart = [
      { id: 'b1', title: 'Книга', price: 1000, quantity: 2, category: 'books' },        
      { id: 'e1', title: 'Ноутбук', price: 5000, quantity: 2, category: 'electronics' },
    ];

    expect(getSubtotal(cart)).toBe(12000);
    expect(getCategoryDiscount(cart)).toBeCloseTo(800, 5);
  });

  test('если subtotal < 10000, 7% на электронику не применяется (только 5% на книги)', () => {
    const cart = [
      { id: 'b1', title: 'Книга', price: 1000, quantity: 1, category: 'books' },    
      { id: 'e1', title: 'Мышь', price: 3000, quantity: 1, category: 'electronics' }, 
    ];

    expect(getCategoryDiscount(cart)).toBeCloseTo(50, 5);
  });
});

describe('getBulkDiscount', () => {
  test('менее 10 единиц — скидки нет', () => {
    const cart = [{ id: '1', price: 1000, quantity: 9, category: 'clothing' }];
    expect(getBulkDiscount(cart)).toBe(0);
  });

  test('от 10 единиц — 3% от подытога', () => {
    const cart = [{ id: '1', price: 1000, quantity: 10, category: 'clothing' }];
    expect(getBulkDiscount(cart)).toBeCloseTo(300, 5);
  });

  test('от 20 единиц — 5% от подытога', () => {
    const cart = [{ id: '1', price: 1000, quantity: 20, category: 'clothing' }];
    expect(getBulkDiscount(cart)).toBeCloseTo(1000, 5);
  });
});

describe('getTotal', () => {
  test('обычная корзина — итог равен subtotal − сумма всех скидок', () => {
    const cart = [
      { id: 'e1', title: 'Ноутбук', price: 2000, quantity: 10, category: 'electronics' }
    ];

    expect(getSubtotal(cart)).toBe(20000);
    expect(getQuantityDiscount(cart[0])).toBeCloseTo(3000, 5);
    expect(getCategoryDiscount(cart)).toBeCloseTo(1400, 5);
    expect(getBulkDiscount(cart)).toBeCloseTo(600, 5);
    expect(getTotal(cart)).toBe(15000);
  });

  test('не уходит в минус (Math.max(0, ...))', () => {
    const cart = [
      { id: 'e1', title: 'Тест', price: -1000, quantity: 20, category: 'electronics' }
    ];

    expect(getTotal(cart)).toBe(0);
  });
});