const factorial = require('./factorial');

describe('Функция factorial', () => {
  test('факториал 0 равен 1', () => {
    expect(factorial(0)).toBe(1);
  });

  test('факториал 5 равен 120', () => {
    expect(factorial(5)).toBe(120);
  });

  test('отрицательное число возвращает null', () => {
    expect(factorial(-5)).toBeNull();
  });

  test('строка возвращает null', () => {
    expect(factorial('привет')).toBeNull();
  });
});