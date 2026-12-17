// 小計のテスト
const { subtotal } = require('../src/price');

describe('小計', () => {
  test('コーヒー2杯＋ケーキ1個は1,400円', () => {
    expect(subtotal([{ price: 450, qty: 2 }, { price: 500, qty: 1 }])).toBe(1400);
  });
  test('何も注文していなければ0円', () => {
    expect(subtotal([])).toBe(0);
  });
  test('サンド3個は2,040円', () => {
    expect(subtotal([{ price: 680, qty: 3 }])).toBe(2040);
  });
});
