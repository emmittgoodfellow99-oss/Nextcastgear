const CART_KEY='nextCastGearCart';
const products={
'fishing-caddy':{name:'Fishing Caddy',price:25,description:'Keep your fishing essentials together, organized, and easy to carry to your fishing spot.',art:'art-a',number:'01',category:'FISHING'},
'dock-rod-holder':{name:'Dock or Pier Rod Holder',price:10,description:'A handy holder that supports your fishing rod while you fish from a dock or pier.',art:'art-b',number:'02',category:'ROD GEAR'},
'wall-rod-holder':{name:'Wall-Mounted Rod Holder',price:10,description:'Keep fishing rods organized and stored neatly on a wall when they are not in use.',art:'art-c',number:'03',category:'STORAGE'},
'wall-reel-holder':{name:'Wall-Mounted Reel Holder',price:5,description:'A simple storage solution to keep fishing reels organized and off your workbench.',art:'art-d',number:'04',category:'STORAGE'},
'treble-hook-covers':{name:'Treble Hook Covers',price:0.75,description:'Help protect fingers and reduce tangles while storing or transporting lures. Available in multiple sizes.',art:'art-e',number:'05',category:'HOOK CARE',unit:'each'},
'hook-setter':{name:'Hook Setter',price:40,description:'An ice-fishing rod holder that keeps a rod under tension. When a fish pulls the line, the trigger releases the rod and its spring action helps set the hook. Also known as a JawJacker.',art:'art-f',number:'06',category:'TOOLS'},
'ice-skimmer':{name:'Ice Fishing Skimmer',price:15,description:'Scoop slush and loose ice out of an ice-fishing hole to keep the opening clear.',art:'art-g',number:'07',category:'ICE FISHING'},
'auger-blade-cover':{name:'Auger Blade Cover',price:10,description:'Cover and protect an ice-auger blade during storage and transport.',art:'art-h',number:'08',category:'PROTECTION'}
};
const key=new URLSearchParams(location.search).get('item'),p=products[key],root=document.getElementById('productDetail');
const money=n=>'$'+Number(n).toFixed(2)+' CAD';
function cartCount(){try{const c=JSON.parse(localStorage.getItem(CART_KEY)||'{}');document.getElementById('cartCount').textContent=Object.values(c).reduce((s,x)=>s+Number(x.qty||0),0)}catch{}}
if(!p){root.innerHTML='<h1>Product not found</h1><p><a href="index.html">Return to the shop</a></p>'}
else{document.title=p.name+' | Next Cast Gear';root.innerHTML=`<div class="detail-art ${p.art}">${p.number}<span>${p.category}</span><small>PRODUCT PHOTO COMING SOON</small></div><div class="detail-copy"><p class="eyebrow">${p.category}</p><h1>${p.name}</h1><p class="detail-price">${money(p.price)}${p.unit?' '+p.unit:''}</p><p class="detail-description">${p.description}</p><button id="addProduct" class="cta">Add to cart</button><p id="addedMessage" class="checkout-note" role="status"></p></div>`;document.getElementById('addProduct').addEventListener('click',()=>{let c={};try{c=JSON.parse(localStorage.getItem(CART_KEY)||'{}')}catch{};if(!c[p.name])c[p.name]={price:p.price,qty:0};c[p.name].qty++;localStorage.setItem(CART_KEY,JSON.stringify(c));cartCount();document.getElementById('addedMessage').textContent='Added to your cart.'})}
cartCount();
