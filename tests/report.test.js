// 売上レポートのテスト（大量データの集計を想定して、わざと 4 秒ずつ待っています）
const { dailySales } = require('../src/report');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const orders = Array.from({ length: 10000 }, () => ({ amount: 1540 }));

describe('売上レポート', () => {
  test('注文1万件の件数を数えられる', async () => {
    await wait(4000);
    expect(dailySales(orders).count).toBe(10000);
  }, 10000);
  test('注文1万件の売上合計は1,540万円', async () => {
    await wait(4000);
    expect(dailySales(orders).total).toBe(15400000);
  }, 10000);
  test('注文が0件なら平均は0円', async () => {
    await wait(4000);
    expect(dailySales([]).average).toBe(0);
  }, 10000);
});
