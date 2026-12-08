const cart={};
const money=n=>'$'+n.toFixed(2)+' CAD';
const countEl=document.getElementById('cartCount');
const itemsEl=document.getElementById('cartItems');
const subtotalEl=document.getElementById('subtotal');
const paypalContainer=document.getElementById('paypal-button-container');
const statusEl=document.getElementById('paypal-status');

function getCountAndTotal(){
  let count=0,total=0;
  Object.values(cart).forEach(item=>{count+=item.qty;total+=item.qty*item.price;});
  return {count,total};
}
function render(){
  const {count,total}=getCountAndTotal();
  const names=Object.keys(cart);
  if(!names.length) itemsEl.textContent='Your cart is empty.';
  else itemsEl.innerHTML=names.map(n=>{
    const q=cart[n].qty,p=cart[n].price;
    return `<div class="cart-line"><span>${n} × ${q}</span><strong>${money(q*p)}</strong></div>`;
  }).join('');
  countEl.textContent=count;
  subtotalEl.textContent=money(total);
  if(statusEl && !count) statusEl.textContent='Add an item to your cart to enable a Sandbox test payment.';
}
document.querySelectorAll('.product button').forEach(b=>b.addEventListener('click',()=>{
  const n=b.dataset.name,p=Number(b.dataset.price);
  cart[n]??={price:p,qty:0};
  cart[n].qty++;
  render();
}));

if(window.paypal && paypalContainer){
  paypal.Buttons({
    style:{layout:'vertical',shape:'rect',label:'paypal'},
    onClick:(data,actions)=>{
      const {count,total}=getCountAndTotal();
      if(!count || total<=0){
        statusEl.textContent='Please add an item to your cart first.';
        return actions.reject();
      }
      statusEl.textContent='Continue with your PayPal Sandbox test account.';
      return actions.resolve();
    },
    createOrder:(data,actions)=>{
      const {total}=getCountAndTotal();
      return actions.order.create({
        purchase_units:[{
          description:'Next Cast Gear test order',
          amount:{currency_code:'CAD',value:total.toFixed(2)}
        }]
      });
    },
    onApprove:(data,actions)=>{
      statusEl.textContent='Completing Sandbox test payment…';
      return actions.order.capture().then(details=>{
        const name=details?.payer?.name?.given_name || 'Test buyer';
        statusEl.textContent=`Sandbox test payment completed for ${name}. This is not a real payment.`;
        paypalContainer.innerHTML='';
        render();
      });
    },
    onCancel:()=>{statusEl.textContent='Sandbox checkout cancelled. No payment was captured.';},
    onError:err=>{
      console.error('PayPal Sandbox checkout error:',err);
      statusEl.textContent='PayPal Sandbox checkout had an error. Check that the app is in Sandbox and try again.';
    }
  }).render('#paypal-button-container');
}else if(statusEl){
  statusEl.textContent='PayPal SDK did not load. Check your internet connection and the Sandbox Client ID.';
}
render();
