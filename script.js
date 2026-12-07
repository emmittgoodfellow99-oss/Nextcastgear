const cart={};const money=n=>'$'+n.toFixed(2)+' CAD';const countEl=document.getElementById('cartCount'),itemsEl=document.getElementById('cartItems'),subtotalEl=document.getElementById('subtotal'),checkout=document.getElementById('checkout');function render(){let count=0,total=0;const names=Object.keys(cart);if(!names.length)itemsEl.textContent='Your cart is empty.';else itemsEl.innerHTML=names.map(n=>{const q=cart[n].qty,p=cart[n].price;count+=q;total+=q*p;return `<div class="cart-line"><span>${n} × ${q}</span><strong>${money(q*p)}</strong></div>`}).join('');countEl.textContent=count;subtotalEl.textContent=money(total);checkout.disabled=!count}document.querySelectorAll('.product button').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.name,p=Number(b.dataset.price);cart[n]??={price:p,qty:0};cart[n].qty++;render()}));checkout.addEventListener('click',()=>alert('Checkout is not connected in this preview. A live store needs a payment provider and Canada Post shipping setup.'));render();

// Admin access gate for the static storefront preview.
// This code is client-side and is NOT secure for real private data or changes.
const ADMIN_CODE = '889262';
const adminDialog = document.getElementById('adminDialog');
const adminOpen = document.getElementById('adminOpen');
const adminClose = document.getElementById('adminClose');
const adminLogin = document.getElementById('adminLogin');
const adminCodeInput = document.getElementById('adminCode');
const adminError = document.getElementById('adminError');
const adminUnlocked = document.getElementById('adminUnlocked');
const adminLock = document.getElementById('adminLock');
function showAdminDialog() {
  adminDialog.hidden = false;
  adminCodeInput.value = '';
  adminError.hidden = true;
  adminLogin.hidden = false;
  adminUnlocked.hidden = true;
  adminCodeInput.focus();
}
function closeAdminDialog() { adminDialog.hidden = true; }
adminOpen.addEventListener('click', showAdminDialog);
adminClose.addEventListener('click', closeAdminDialog);
adminDialog.addEventListener('click', event => { if (event.target === adminDialog) closeAdminDialog(); });
adminLogin.addEventListener('submit', event => {
  event.preventDefault();
  if (adminCodeInput.value === ADMIN_CODE) {
    adminError.hidden = true;
    adminLogin.hidden = true;
    adminUnlocked.hidden = false;
  } else {
    adminError.hidden = false;
    adminCodeInput.select();
  }
});
adminLock.addEventListener('click', showAdminDialog);
