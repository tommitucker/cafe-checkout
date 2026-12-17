// ポイント（100円で1ポイント、1ポイント=1円で支払いに使える）
(function (root) {
  function earnPoints(amount) {
    return Math.floor(amount / 100);
  }

  function payWithPoints(amount, points) {
    const used = Math.min(amount, points);
    return { toPay: amount - used, used, left: points - used };
  }

  const api = { earnPoints, payWithPoints };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CafePoints = api;
})(typeof window !== 'undefined' ? window : globalThis);
