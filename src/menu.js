// メニュー表（商品名と値段）
(function (root) {
  const MENU = [
    { id: 'coffee', name: 'ブレンドコーヒー', price: 450 },
    { id: 'latte', name: 'カフェラテ', price: 520 },
    { id: 'cake', name: 'チーズケーキ', price: 500 },
    { id: 'sandwich', name: 'たまごサンド', price: 680 },
  ];

  function findItem(id) {
    return MENU.find((item) => item.id === id) || null;
  }

  const api = { MENU, findItem };
  if (typeof module === 'object' && module.exports) module.exports = api; // テスト（Jest）用
  else root.CafeMenu = api; // ブラウザ用
})(typeof window !== 'undefined' ? window : globalThis);
