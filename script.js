/* ..................PAGE ROUTING */
function showPage(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('heroSection').style.display='none';
  const nav=document.querySelectorAll('.nav-btn');
  if(page==='shop'){
    document.getElementById('shopPage').classList.add('active');
    document.getElementById('heroSection').style.display='block';
    nav[0].classList.add('active');
  }else if(page==='admin'){
    document.getElementById('adminPage').classList.add('active'); nav[1].classList.add('active');
  }else if(page==='checkout'){
    document.getElementById('checkoutPage').classList.add('active'); nav[2].classList.add('active');
    renderOrderSummary();
  }else if(page==='orders'){
    document.getElementById('ordersPage').classList.add('active'); nav[3].classList.add('active');
    renderOrdersStats(); renderOrdersTable();
  }
  window.scrollTo({top:0,behavior:'smooth'});
}

/* .................PRODUCTS */
function renderProducts(){
  const grid=document.getElementById('productGrid');
  document.getElementById('productCount').textContent=products.length+' items';
  grid.innerHTML='';
  if(!products.length){
    grid.innerHTML='<div class="empty-state"><div class="empty-icon">📦</div><p>No products yet.</p></div>'; return;
  }
  products.forEach((p,i)=>{
    const inCart=cart.find(c=>c.id===p.id);
    const card=document.createElement('div');
    card.className='product-card'; card.style.animationDelay=(i*0.07)+'s';
    card.innerHTML=`
      <div class="product-img-wrap">
        <img src="${p.img||'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'" />
        ${p.badge?`<span class="product-badge">${p.badge}</span>`:''}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">₹${p.price.toLocaleString('en-IN')}</div>
          <button class="add-cart-btn ${inCart?'added':''}" id="btn-${p.id}" onclick="addToCart(${p.id})">${inCart?'✓ Added':'+ Cart'}</button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}
function addProduct(){
  const name=document.getElementById('prodName').value.trim();
  const price=parseFloat(document.getElementById('prodPrice').value);
  const category=document.getElementById('prodCategory').value;
  const img=document.getElementById('prodImg').value.trim();
  const desc=document.getElementById('prodDesc').value.trim();
  if(!name){showToast('⚠️ Please enter a product name');return;}
  if(!price||price<=0){showToast('⚠️ Please enter a valid price');return;}
  products.unshift({id:nextId++,name,price,category,img,desc:desc||'A beautiful new addition to our collection.',badge:'New'});
  renderProducts();
  ['prodName','prodPrice','prodImg','prodDesc'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('imgPreview').textContent='No image URL entered';
  document.getElementById('formSuccess').style.display='flex';
  setTimeout(()=>document.getElementById('formSuccess').style.display='none',4000);
  showToast('✦ Product added to store!');
}
function previewImage(url){
  const box=document.getElementById('imgPreview');
  if(url&&url.startsWith('http')) box.innerHTML=`<img src="${url}" alt="Preview" onerror="this.parentElement.textContent='Invalid URL'" />`;
  else box.textContent='No image URL entered';
}

/* ............... CART  */
function toggleCart(){
  const s=document.getElementById('cartSidebar'),o=document.getElementById('cartOverlay');
  const open=s.classList.toggle('open'); o.classList.toggle('open',open);
  if(open) renderCart();
}
function addToCart(id){
  const p=products.find(x=>x.id===id); if(!p) return;
  const ex=cart.find(c=>c.id===id);
  if(ex){ex.qty++;showToast('🛒 Quantity updated!');}
  else{cart.push({...p,qty:1});showToast('✦ Added to cart!');}
  updateCartCount(); renderProducts();
}
function removeFromCart(id){
  cart=cart.filter(c=>c.id!==id);
  updateCartCount(); renderCart(); renderProducts(); showToast('🗑 Item removed');
}
function changeQty(id,delta){
  const item=cart.find(c=>c.id===id); if(!item) return;
  item.qty+=delta;
  if(item.qty<=0){removeFromCart(id);return;}
  updateCartCount(); renderCart();
}
function updateCartCount(){
  const total=cart.reduce((s,c)=>s+c.qty,0);
  const el=document.getElementById('cartCount');
  el.textContent=total; el.classList.add('bump'); setTimeout(()=>el.classList.remove('bump'),300);
  document.getElementById('checkoutSidebarBtn').disabled=total===0;
  document.getElementById('placeOrderBtn').disabled=total===0||!selectedPayment;
}
function renderCart(){
  const container=document.getElementById('cartItems');
  if(!cart.length){
    container.innerHTML='<div class="cart-empty"><div class="empty-icon">🛍️</div><p>Your cart is empty.<br>Add some items to get started!</p></div>';
    document.getElementById('cartTotal').textContent='₹0'; return;
  }
  const total=cart.reduce((s,c)=>s+c.price*c.qty,0);
  container.innerHTML=cart.map(c=>`
    <div class="cart-item">
      <img class="cart-item-img" src="${c.img||'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80'}" alt="${c.name}" onerror="this.src='https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80'" />
      <div class="cart-item-details">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">₹${(c.price*c.qty).toLocaleString('en-IN')}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${c.id},-1)">−</button>
          <span class="qty-num">${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.id},1)">+</button>
        </div>
      </div>
      <button class="remove-item-btn" onclick="removeFromCart(${c.id})">✕</button>
    </div>`).join('');
  document.getElementById('cartTotal').textContent='₹'+total.toLocaleString('en-IN');
}
function goToCheckout(){toggleCart();showPage('checkout');}

/*...............CHECKOUT */
function renderOrderSummary(){
  const c=document.getElementById('orderSummaryItems');
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  if(!cart.length){
    c.innerHTML='<p style="color:var(--muted);font-size:14px;padding:12px 0;">Your cart is empty.</p>';
    document.getElementById('orderTotal').textContent='₹0'; return;
  }
  c.innerHTML=cart.map(i=>`
    <div class="order-summary-item">
      <span class="order-item-name">${i.name}</span>
      <span class="order-item-qty">×${i.qty}</span>
      <span class="order-item-price">₹${(i.price*i.qty).toLocaleString('en-IN')}</span>
    </div>`).join('');
  document.getElementById('orderTotal').textContent='₹'+total.toLocaleString('en-IN');
}
function selectPayment(el,method){
  document.querySelectorAll('.payment-option').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected'); selectedPayment=method;
  document.getElementById('cardFields').className='card-fields'+(method==='card'?' show':'');
  document.getElementById('upiField').className='upi-field'+(method==='upi'?' show':'');
  document.getElementById('placeOrderBtn').disabled=cart.length===0;
}
function placeOrder(){
  if(!selectedPayment||!cart.length) return;
  const name=document.getElementById('custName').value.trim();
  const phone=document.getElementById('custPhone').value.trim();
  const address=document.getElementById('custAddress').value.trim();
  if(!name){showToast('⚠️ Please enter your full name');return;}
  if(!phone){showToast('⚠️ Please enter your phone number');return;}
  if(!address){showToast('⚠️ Please enter a delivery address');return;}
  const orderId='#MSN-'+nextOrderNum++;
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  orders.unshift({id:orderId,customer:name,phone,address,items:cart.map(i=>({...i})),payment:selectedPayment,total,date:daysAgoDate(0),status:'pending'});
  const labels={cod:'🚚 Cash on Delivery',card:'💳 Credit / Debit Card',upi:'📲 UPI Payment'};
  document.getElementById('confirmOrderId').textContent=orderId;
  document.getElementById('confirmMethod').textContent=labels[selectedPayment];
  document.getElementById('confirmModal').classList.add('show');
}
function closeConfirm(){
  document.getElementById('confirmModal').classList.remove('show');
  cart=[]; selectedPayment=null; updateCartCount();
  document.querySelectorAll('.payment-option').forEach(o=>o.classList.remove('selected'));
  document.getElementById('cardFields').className='card-fields';
  document.getElementById('upiField').className='upi-field';
  document.getElementById('placeOrderBtn').disabled=true;
  ['custName','custPhone','custAddress'].forEach(id=>document.getElementById(id).value='');
  renderProducts(); showPage('shop');
}

/*.................ORDERS */
function renderOrdersStats(){
  const total=orders.length;
  const pending=orders.filter(o=>o.status==='pending').length;
  const completed=orders.filter(o=>o.status==='completed').length;
  const revenue=orders.reduce((s,o)=>s+o.total,0);
  document.getElementById('statTotal').textContent=total;
  document.getElementById('statPending').textContent=pending;
  document.getElementById('statCompleted').textContent=completed;
  document.getElementById('statRevenue').textContent=revenue>=100000?'₹'+(revenue/100000).toFixed(1)+'L':revenue>=1000?'₹'+(revenue/1000).toFixed(1)+'K':'₹'+revenue.toLocaleString('en-IN');
  document.getElementById('ordersSubtitle').textContent=total+' orders · '+pending+' pending · '+completed+' completed';
}
function setFilter(f,btn){
  currentFilter=f;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active'); renderOrdersTable();
}
function renderOrdersTable(){
  const search=(document.getElementById('orderSearch').value||'').toLowerCase();
  let list=orders.filter(o=>{
    const mf=currentFilter==='all'||o.status===currentFilter;
    const ms=!search||o.id.toLowerCase().includes(search)||o.customer.toLowerCase().includes(search);
    return mf&&ms;
  });
  const tbody=document.getElementById('ordersTableBody');
  if(!list.length){
    tbody.innerHTML=`<tr class="empty-orders-row"><td colspan="8">🗂️ &nbsp;No orders found matching your criteria.</td></tr>`; return;
  }
  const pi={cod:'🚚',card:'💳',upi:'📲'}, pl={cod:'COD',card:'Card',upi:'UPI'};
  tbody.innerHTML=list.map(o=>`
    <tr onclick="openOrderDetail('${o.id}')">
      <td><span class="order-id-cell">${o.id}</span></td>
      <td><span class="order-customer-cell">${o.customer}</span></td>
      <td><span class="order-items-cell">${o.items.map(i=>i.name+(i.qty>1?' ×'+i.qty:'')).join(', ')}</span></td>
      <td><span class="pay-tag">${pi[o.payment]} ${pl[o.payment]}</span></td>
      <td><span class="order-amount-cell">₹${o.total.toLocaleString('en-IN')}</span></td>
      <td><span class="order-date-cell">${o.date}</span></td>
      <td><span class="status-badge ${o.status}"><span class="status-dot"></span>${o.status==='pending'?'Pending':'Completed'}</span></td>
      <td onclick="event.stopPropagation()">
        ${o.status==='pending'?`<button class="tbl-action-btn complete" onclick="markComplete('${o.id}')">✓ Done</button>`:'<span style="font-size:12px;color:var(--muted)">Delivered</span>'}
        <button class="tbl-action-btn del" onclick="deleteOrder('${o.id}')">✕</button>
      </td>
    </tr>`).join('');
}
function markComplete(id){
  const o=orders.find(x=>x.id===id); if(!o) return;
  o.status='completed';
  renderOrdersStats(); renderOrdersTable();
  showToast('✅ Order '+id+' marked as completed!');
  if(viewingOrderId===id) openOrderDetail(id);
}
function deleteOrder(id){
  if(!confirm('Delete order '+id+'?')) return;
  orders=orders.filter(o=>o.id!==id);
  renderOrdersStats(); renderOrdersTable();
  showToast('🗑 Order '+id+' deleted');
  if(viewingOrderId===id) document.getElementById('orderDetailOverlay').classList.remove('show');
}

/*........................ORDER DETAIL MODAL  */
function openOrderDetail(id){
  const o=orders.find(x=>x.id===id); if(!o) return;
  viewingOrderId=id;
  const pl={cod:'🚚 Cash on Delivery',card:'💳 Credit / Debit Card',upi:'📲 UPI Payment'};
  document.getElementById('mdId').textContent=o.id;
  document.getElementById('mdDate').textContent='📅 '+o.date;
  document.getElementById('mdStatus').innerHTML=`<span class="status-badge ${o.status}"><span class="status-dot"></span>${o.status==='pending'?'Pending':'Completed'}</span>`;
  document.getElementById('mdName').textContent=o.customer;
  document.getElementById('mdPhone').textContent=o.phone;
  document.getElementById('mdAddress').textContent=o.address;
  document.getElementById('mdTotal').textContent='₹'+o.total.toLocaleString('en-IN');
  document.getElementById('mdPayment').innerHTML=`<span class="pay-tag" style="font-size:14px;padding:8px 14px">${pl[o.payment]}</span>`;
  document.getElementById('mdItems').innerHTML=o.items.map(i=>`
    <div class="modal-item">
      <img class="modal-item-img" src="${i.img||''}" alt="${i.name}" onerror="this.src='https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80'" />
      <div>
        <div class="modal-item-name">${i.name}</div>
        <div class="modal-item-meta">${i.category} · Qty: ${i.qty} · ₹${i.price.toLocaleString('en-IN')} each</div>
      </div>
      <div class="modal-item-price">₹${(i.price*i.qty).toLocaleString('en-IN')}</div>
    </div>`).join('');
  document.getElementById('mdFooter').innerHTML=`
    <button class="modal-btn close-modal" onclick="closeOrderDetailModal()">Close</button>
    ${o.status==='pending'
      ?`<button class="modal-btn mark-done" onclick="markComplete('${o.id}')">✓ Mark as Completed</button>`
      :`<button class="modal-btn already-done">✅ Order Delivered</button>`}`;
  document.getElementById('orderDetailOverlay').classList.add('show');
}
function closeOrderDetailModal(){
  document.getElementById('orderDetailOverlay').classList.remove('show');
  viewingOrderId=null;
}
function handleOverlayClick(e){
  if(e.target===document.getElementById('orderDetailOverlay')) closeOrderDetailModal();
}

/*................ UTILS  */
function formatCard(input){
  let v=input.value.replace(/\s+/g,'').replace(/[^0-9]/gi,'');
  const m=v.match(/\d{4,16}/g), match=(m&&m[0])||'', parts=[];
  for(let i=0,l=match.length;i<l;i+=4) parts.push(match.substring(i,i+4));
  input.value=parts.length?parts.join(' '):v;
}
let toastTimer;
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2800);
}

/*..................INIT */
renderProducts();
updateCartCount();
