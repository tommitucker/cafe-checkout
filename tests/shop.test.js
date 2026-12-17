// お店の状態のテスト
const { isOpen, checkCrowd } = require('../src/shop');

describe('営業時間', () => {
  test('朝9時は営業中', () => {
    expect(isOpen(9)).toBe(true);
  });
  test('夜20時は閉店', () => {
    expect(isOpen(20)).toBe(false);
  });
});

describe('混雑状況', () => {
  // ★ 不安定なテスト（flaky test）: 40% の確率で落ちます。プログラムのバグではありません。
  test('混雑状況を取得できる', async () => {
    await expect(checkCrowd()).resolves.toBe('空いています');
  });
});
