const products=[
{id:"caddy",name:"Fishing Caddy",price:25},
{id:"dock-rod",name:"Dock or Pier Rod Holder",price:10},
{id:"wall-rod",name:"Wall-Mounted Rod Holder",price:10},
{id:"wall-reel",name:"Wall-Mounted Reel Holder",price:5},
{id:"hook-covers",name:"Treble Hook Covers",price:0.75},
{id:"hook-setter",name:"Hook Setter (Jaw Jacker style)",price:40},
{id:"skimmer",name:"Ice Fishing Skimmer",price:15},
{id:"auger-cover",name:"Auger Blade Cover",price:10}
];
const money=n=>"$"+Number(n).toFixed(2)+" CAD";
let cart={};try{cart=JSON.parse(localStorage.getItem("ncg_cart")||"{}");}catch(e){}
const list=document.getElementById("checkoutItems"),subtotalEl=document.getElementById("checkoutSubtotal"),msg=document.getElementById("checkoutMessage");
let total=0,quantity=0;
const rows=Object.entries(cart).filter(([id,item])=>item&&item.qty>0).map(([id,item])=>{
 const p=products.find(x=>x.id===id);if(!p)return "";const q=Number(item.qty)||0;quantity+=q;total+=p.price*q;
 return `<div class="checkout-line"><span>${p.name} × ${q}</span><strong>${money(p.price*q)}</strong></div>`;
}).join("");
list.innerHTML=rows||"Your cart is empty.";
subtotalEl.textContent=money(total);
const form=document.getElementById("shippingForm");
form.addEventListener("submit",e=>{
 e.preventDefault();
 if(!quantity){msg.textContent="Your cart is empty. Go back to the store and add an item first.";return;}
 msg.textContent="PayPal is not connected yet. Your shipping details have not been sent or saved. Please wait until checkout is connected.";
});
