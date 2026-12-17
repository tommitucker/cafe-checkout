// 消費税のテスト
const { tax, withTax } = require('../src/tax');

describe('消費税', () => {
  test('店内で1,400円なら、税込1,540円', () => {
    expect(withTax(1400, 'eatin')).toBe(1540);
  });
  test('テイクアウトで1,400円なら、税込1,512円', () => {
    expect(withTax(1400, 'takeout')).toBe(1512);
  });
  test('1円未満は切り捨て（455円・店内の税は45円）', () => {
    expect(tax(455, 'eatin')).toBe(45);
  });
  test('店内でもテイクアウトでもない指定はエラー', () => {
    expect(() => tax(100, 'delivery')).toThrow();
  });
});
