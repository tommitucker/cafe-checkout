// 画面の動き: ボタンを押すたびに、お会計プログラムで合計を計算し直して表示する
const qty = {};
const TODAY = new Date().toISOString().slice(0, 10);

function render() {
  const menuEl = document.getElementById('menu');
  menuEl.innerHTML = '';
  CafeMenu.MENU.forEach((item) => {
    qty[item.id] = qty[item.id] || 0;
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.name}（${item.price}円）</span>
      <span><button data-id="${item.id}" data-d="-1">−</button>
      <span class="qty">${qty[item.id]}</span>
      <button data-id="${item.id}" data-d="1">＋</button></span>`;
    menuEl.appendChild(li);
  });
  calc();
}

function calc() {
  const items = CafeMenu.MENU.map((m) => ({ price: m.price, qty: qty[m.id] }));
  const mode = document.querySelector('input[name="mode"]:checked').value;
  const sub = CafePrice.subtotal(items);
  const taxed = CafeTax.withTax(sub, mode);
  const toPay = CafeCoupon.applyCoupon(taxed, document.getElementById('coupon').value, TODAY);
  document.getElementById('subtotal').textContent = sub.toLocaleString();
  document.getElementById('withTax').textContent = taxed.toLocaleString();
  document.getElementById('toPay').textContent = toPay.toLocaleString();
  document.getElementById('points').textContent = CafePoints.earnPoints(toPay);
}

document.addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  qty[id] = Math.max(0, qty[id] + Number(e.target.dataset.d));
  render();
});
document.addEventListener('change', calc);
render();
