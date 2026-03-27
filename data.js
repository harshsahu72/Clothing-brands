let products = [
  {id:1,name:"Oversized Cotton T-Shirt",price:999,category:"T-Shirts",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",desc:"Premium quality oversized cotton t-shirt. Breathable and perfect for everyday wear.",badge:"Best Seller"},
  {id:2,name:"Graphic Print T-Shirt",price:1299,category:"T-Shirts",img:"https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",desc:"Unique graphic print on soft fabric. A staple for casual outings.",badge:"New"},
  {id:3,name:"Classic Zip-Up Hoodie",price:1999,category:"Hoodies",img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",desc:"Comfortable zip-up hoodie for layering on chilly days.",badge:""},
  {id:4,name:"Heavyweight Fleece Hoodie",price:2499,category:"Hoodies",img:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",desc:"Warm, heavyweight fleece hoodie designed for ultimate comfort and style.",badge:"Top Rated"},
  {id:5,name:"Performance Gym Shorts",price:899,category:"Gym Wear",img:"https://images.unsplash.com/photo-1533681431006-0d196f7c8f1e?w=600&q=80",desc:"Moisture-wicking shorts for high-intensity boys gym wear.",badge:"New Arrival"},
  {id:6,name:"Vintage Wash T-Shirt",price:1199,category:"T-Shirts",img:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80",desc:"Comfortable vintage washed t-shirt for a retro look.",badge:"Trending"},
  {id:7,name:"Long Sleeve Basics T-Shirt",price:899,category:"T-Shirts",img:"https://images.unsplash.com/photo-1618517351616-38fb9c52ce37?w=600&q=80",desc:"Essential long sleeve t-shirt, perfect for layering.",badge:""},
  {id:8,name:"V-Neck Premium T-Shirt",price:1099,category:"T-Shirts",img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",desc:"Classic v-neck style t-shirt crafted with premium cotton.",badge:"Best Value"}
];
let cart=[], orders=[], selectedPayment=null, nextId=10, nextOrderNum=1001, currentFilter='all', viewingOrderId=null;

/* .............SEED DEMO ORDERS  */
function daysAgoDate(n){
  const d=new Date(); d.setDate(d.getDate()-n);
  return d.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})+' · '+d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
}
(function seedOrders(){
  const demo=[
    {id:'#MSN-1001',customer:'Priya Sharma',phone:'+91 98765 00001',address:'12 Lodhi Colony, New Delhi – 110003',items:[{...products[0],qty:1},{...products[2],qty:2}],payment:'upi',date:daysAgoDate(5),status:'completed'},
    {id:'#MSN-1002',customer:'Arjun Mehta',phone:'+91 98765 00002',address:'7 MG Road, Bengaluru – 560001',items:[{...products[1],qty:3}],payment:'card',date:daysAgoDate(4),status:'completed'},
    {id:'#MSN-1003',customer:'Neha Gupta',phone:'+91 98765 00003',address:'45 Park Street, Kolkata – 700016',items:[{...products[4],qty:1},{...products[3],qty:1}],payment:'cod',date:daysAgoDate(2),status:'pending'},
    {id:'#MSN-1004',customer:'Rohit Joshi',phone:'+91 98765 00004',address:'22 FC Road, Pune – 411004',items:[{...products[5],qty:1}],payment:'upi',date:daysAgoDate(1),status:'pending'},
    {id:'#MSN-1005',customer:'Divya Nair',phone:'+91 98765 00005',address:'8 Anna Salai, Chennai – 600002',items:[{...products[0],qty:2},{...products[1],qty:1}],payment:'card',date:daysAgoDate(3),status:'completed'},
    {id:'#MSN-1006',customer:'Sameer Khan',phone:'+91 98765 00006',address:'3 Civil Lines, Jaipur – 302006',items:[{...products[2],qty:1},{...products[3],qty:2}],payment:'cod',date:daysAgoDate(0),status:'pending'}
  ];
  demo.forEach(o=>{ o.total=o.items.reduce((s,i)=>s+i.price*i.qty,0); });
  orders=demo; nextOrderNum=1007;
})();
