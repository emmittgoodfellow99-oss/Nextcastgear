const CART_KEY='nextCastGearCart';
const money=n=>'$'+Number(n).toFixed(2)+' CAD';
const items=document.getElementById('checkoutItems'),subtotal=document.getElementById('checkoutSubtotal');
function readCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||'{}')}catch{return {}}}
function writeCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));render()}
function render(){
 const cart=readCart(),names=Object.keys(cart);let total=0;
 if(!names.length){items.innerHTML='<p>Your cart is empty. <a href="index.html">Browse the products</a>.</p>';}
 else {items.innerHTML=names.map(name=>{const p=Number(cart[name].price),q=Number(cart[name].qty);total+=p*q;return `<div class="checkout-line"><div><strong>${name}</strong><span>${money(p)} each</span></div><div class="quantity-controls"><button data-action="minus" data-name="${name.replaceAll('&','&amp;').replaceAll('"','&quot;')}">−</button><span>${q}</span><button data-action="plus" data-name="${name.replaceAll('&','&amp;').replaceAll('"','&quot;')}">+</button><button class="remove-button" data-action="remove" data-name="${name.replaceAll('&','&amp;').replaceAll('"','&quot;')}">Remove</button></div><strong>${money(p*q)}</strong></div>`}).join('')}
 subtotal.textContent=money(total);
 items.querySelectorAll('button[data-action]').forEach(b=>b.addEventListener('click',()=>{const c=readCart(),n=b.dataset.name;if(!c[n])return;if(b.dataset.action==='plus')c[n].qty++;if(b.dataset.action==='minus')c[n].qty--;if(b.dataset.action==='remove'||c[n].qty<=0)delete c[n];writeCart(c)}));
}
document.getElementById('clearCart').addEventListener('click',()=>writeCart({}));
render();
