// 1日の売上を集計する（閉店後に店長が見るレポート）
(function (root) {
  function dailySales(orders) {
    const total = orders.reduce((sum, o) => sum + o.amount, 0);
    return { count: orders.length, total, average: orders.length ? Math.round(total / orders.length) : 0 };
  }

  const api = { dailySales };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CafeReport = api;
})(typeof window !== 'undefined' ? window : globalThis);
