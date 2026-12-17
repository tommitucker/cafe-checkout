// クーポンのテスト
const { applyCoupon } = require('../src/coupon');
const TODAY = '2026-12-17';

describe('クーポン', () => {
  test('100円引きクーポンで1,540円 → 1,440円', () => {
    expect(applyCoupon(1540, 'YEN100', TODAY)).toBe(1440);
  });
  test('10%オフクーポンで1,540円 → 1,386円', () => {
    expect(applyCoupon(1540, 'OFF10', TODAY)).toBe(1386);
  });
  test('期限切れクーポンは割引されない', () => {
    expect(applyCoupon(1540, 'OLD50', TODAY)).toBe(1540);
  });
  test('値引きしても0円より下がらない', () => {
    expect(applyCoupon(80, 'YEN100', TODAY)).toBe(0);
  });
});
