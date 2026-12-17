// クーポンを適用する（期限切れは無効。値引き後は0円より下がらない）
(function (root) {
  const COUPONS = {
    YEN100: { type: 'yen', value: 100, expires: '2099-12-31' },
    OFF10: { type: 'percent', value: 10, expires: '2099-12-31' },
    OLD50: { type: 'yen', value: 50, expires: '2020-01-31' },
  };

  function applyCoupon(amount, code, today) {
    const coupon = COUPONS[code];
    if (!coupon) return amount; // 存在しないクーポンは無視
    if (today > coupon.expires) return amount; // 期限切れ
    const discount =
      coupon.type === 'yen' ? coupon.value : Math.floor((amount * coupon.value) / 100);
    return Math.max(0, amount - discount);
  }

  const api = { COUPONS, applyCoupon };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CafeCoupon = api;
})(typeof window !== 'undefined' ? window : globalThis);
