// 小計（税抜き）を計算する
(function (root) {
  // items の例: [{ price: 450, qty: 2 }, { price: 500, qty: 1 }]
  function subtotal(items) {
    return items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  const api = { subtotal };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CafePrice = api;
})(typeof window !== 'undefined' ? window : globalThis);
