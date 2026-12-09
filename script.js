const PRODUCTS=[
{id:"fishing-caddy",name:"Fishing Caddy",price:25,description:"Keep your fishing essentials organized and ready to go."},
{id:"dock-rod-holder",name:"Dock or Pier Rod Holder",price:10,description:"A handy rod holder for fishing from a dock or pier."},
{id:"wall-rod-holder",name:"Wall-Mounted Rod Holder",price:10,description:"Store your fishing rods neatly on the wall."},
{id:"reel-holder",name:"Wall-Mounted Reel Holder",price:5,description:"A simple wall-mounted holder to keep reels organized."},
{id:"treble-hook-covers",name:"Treble Hook Covers",price:0.75,description:"Help cover treble hooks for safer tackle storage. Sold individually."},
{id:"hook-setter",name:"Hook Setter",price:40,description:"An ice-fishing rod holder that keeps a rod under tension. When a fish pulls the line, the trigger releases the rod and its spring action helps set the hook."},
{id:"ice-skimmer",name:"Ice Fishing Skimmer",price:15,description:"Clear slush and ice chips from your fishing hole."},
{id:"auger-blade-cover",name:"Auger Blade Cover",price:10,description:"A protective cover for ice-auger blades during storage and transport."}];
const money=n=>"$"+Number(n).toFixed(2)+" CAD";
function getCart(){try{return JSON.parse(localStorage.getItem("ncg-cart")||"{}")}catch(e){return {}}}
function saveCart(c){localStorage.setItem("ncg-cart",JSON.stringify(c));updateCount()}
function addToCart(id,qty=1){let c=getCart();c[id]=(c[id]||0)+qty;saveCart(c);alert("Added to cart!")}
function updateCount(){let c=getCart(),n=Object.values(c).reduce((a,b)=>a+Number(b),0),el=document.getElementById("cart-count");if(el)el.textContent=n}
function renderProducts(){let grid=document.getElementById("product-grid");if(!grid)return;grid.innerHTML=PRODUCTS.map(p=>`<article class="product-card"><a class="product-photo" href="product.html?item=${p.id}">Product photo coming soon</a><div class="product-card-body"><h3>${p.name}</h3><p>${p.description}</p><div class="price">${money(p.price)}</div><div class="card-actions"><a class="quick-view" href="product.html?item=${p.id}">Quick View</a><button class="add-button" onclick="addToCart('${p.id}')">Add to Cart</button></div></div></article>`).join("")}
document.addEventListener("DOMContentLoaded",()=>{renderProducts();updateCount();let y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear()});