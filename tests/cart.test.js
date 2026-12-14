const {
  createCart,
  addItem,
  removeItem,
  countItems,
} = require('../src/cart');

describe('cart', () => {
  test('createCart возвращает пустой массив', () => {
    const cart = createCart();
    expect(cart).toEqual([]);
    expect(cart).toHaveLength(0);
  });

  test('addItem добавляет новый товар в пустую корзину', () => {
    const item = {
      id: 'p1',
      title: 'Ноутбук',
      price: 1000,
      quantity: 1,
      category: 'electronics',
    };
    const cart = addItem(createCart(), item);

    expect(cart).toHaveLength(1);
    expect(cart[0]).toEqual(item);
  });

  test('addItem увеличивает количество существующего товара', () => {
    const item = {
      id: 'p1',
      title: 'Ноутбук',
      price: 1000,
      quantity: 2,
      category: 'electronics',
    };
    const cart1 = addItem([], item);
    const cart2 = addItem(cart1, { ...item, quantity: 3 });

    expect(cart2).toHaveLength(1);
    expect(cart2[0].quantity).toBe(5);
  });

  test('removeItem удаляет товар по id', () => {
    const cart = [
      { id: 'p1', title: 'A', price: 100, quantity: 1, category: 'books' },
      { id: 'p2', title: 'B', price: 200, quantity: 1, category: 'electronics' },
    ];
    const result = removeItem(cart, 'p1');

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('p2');
  });

  test('countItems считает общее количество единиц', () => {
    const cart = [
      { id: 'p1', quantity: 2 },
      { id: 'p2', quantity: 3 },
      { id: 'p3', quantity: 5 },
    ];
    expect(countItems(cart)).toBe(10);
  });
});