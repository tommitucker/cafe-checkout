// お店の状態（営業時間・混雑状況）
(function (root) {
  // 営業時間は 8時〜20時（20時ちょうどは閉店）
  function isOpen(hour) {
    return hour >= 8 && hour < 20;
  }

  // 混雑状況を「外部サービス」に問い合わせる、という想定の関数。
  // 本物の通信の代わりに、40% の確率で「通信エラー」になるようにしてある。
  // → プログラムは正しいのに、たまにテストが落ちる「不安定なテスト（flaky test）」を再現するため。
  function checkCrowd() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() < 0.4) reject(new Error('混雑状況サービスに接続できませんでした'));
        else resolve('空いています');
      }, 300);
    });
  }

  const api = { isOpen, checkCrowd };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CafeShop = api;
})(typeof window !== 'undefined' ? window : globalThis);
