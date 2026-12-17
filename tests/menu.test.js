// メニュー表のテスト（読み込みに少し時間がかかる想定で、わざと 2 秒ずつ待っています）
const { MENU, findItem } = require('../src/menu');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

describe('メニュー表', () => {
  test('メニューは4品ある', async () => {
    await wait(2000);
    expect(MENU.length).toBe(4);
  });
  test('コーヒーは450円', async () => {
    await wait(2000);
    expect(findItem('coffee').price).toBe(450);
  });
  test('メニューにない商品は null になる', async () => {
    await wait(2000);
    expect(findItem('pizza')).toBeNull();
  });
});
