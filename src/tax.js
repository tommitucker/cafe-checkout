// 消費税を計算する（店内 10%、テイクアウト 8%、1円未満は切り捨て）
(function (root) {
  const RATES = { eatin: 0.1, takeout: 0.08 };

  function tax(amount, mode) {
    const rate = RATES[mode];
    if (rate === undefined) throw new Error('mode は eatin か takeout です');
    return Math.floor(amount * rate);
  }

  function withTax(amount, mode) {
    return amount + tax(amount, mode);
  }

  const api = { tax, withTax };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CafeTax = api;
})(typeof window !== 'undefined' ? window : globalThis);
