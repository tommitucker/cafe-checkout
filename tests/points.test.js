// ポイントのテスト
const { earnPoints, payWithPoints } = require('../src/points');

describe('ポイント', () => {
  test('1,540円の買い物で15ポイント貯まる', () => {
    expect(earnPoints(1540)).toBe(15);
  });
  test('300ポイントで1,540円を払うと、残り1,240円', () => {
    expect(payWithPoints(1540, 300)).toEqual({ toPay: 1240, used: 300, left: 0 });
  });
});
