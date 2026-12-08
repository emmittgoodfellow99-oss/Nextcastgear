const CART_KEY='nextCastGearCart';
const money=n=>'$'+Number(n).toFixed(2)+' CAD';
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||'{}')}catch{return {}}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCartCount()}
function updateCartCount(){const el=document.getElementById('cartCount');if(el){const c=getCart();el.textContent=Object.values(c).reduce((s,x)=>s+Number(x.qty||0),0)}}
document.querySelectorAll('.product button[data-name]').forEach(button=>button.addEventListener('click',()=>{
 const cart=getCart(),name=button.dataset.name,price=Number(button.dataset.price);
 if(!cart[name])cart[name]={price,qty:0};cart[name].qty++;saveCart(cart);
 const old=button.textContent;button.textContent='Added!';setTimeout(()=>button.textContent=old,900);
}));
updateCartCount();
