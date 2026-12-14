const { formatPrice, pluralizeItems } = require('../src/formatter');

describe('formatPrice', () => {
  test('форматирует число с копейками', () => {
    expect(formatPrice(1234.5)).toBe('1 234,50 ₽');
  });

  test('бросает ошибку для не-числа (строка)', () => {
    expect(() => formatPrice('100')).toThrow('Amount must be a number');
  });

  test('бросает ошибку для NaN', () => {
    expect(() => formatPrice(NaN)).toThrow('Amount must be a number');
  });
});

describe('pluralizeItems', () => {
  test('1 → "1 товар"', () => {
    expect(pluralizeItems(1)).toBe('1 товар');
  });

  test('3 → "3 товара"', () => {
    expect(pluralizeItems(3)).toBe('3 товара');
  });

  test('11 → "11 товаров"', () => {
    expect(pluralizeItems(11)).toBe('11 товаров');
  });

  test('граничные случаи: 2, 5, 21, 22, 25, 101', () => {
    expect(pluralizeItems(2)).toBe('2 товара');
    expect(pluralizeItems(5)).toBe('5 товаров');
    expect(pluralizeItems(21)).toBe('21 товар');
    expect(pluralizeItems(22)).toBe('22 товара');
    expect(pluralizeItems(25)).toBe('25 товаров');
    expect(pluralizeItems(101)).toBe('101 товар');
  });
});