// ===================== DATA =====================
const firstNames = ['Ravi','Priya','Amit','Sneha','Kiran','Meera','Arjun','Lakshmi','Rahul','Deepa','Vijay','Pooja','Sanjay','Divya','Suresh','Kavitha','Mohan','Nisha','Arun','Geeta','Harish','Sunita','Prakash','Latha','Venkat','Rekha','Ganesh','Shanthi','Ramesh','Usha','Balaji','Saranya','Dinesh','Kavya','Manoj','Padma','Rajesh','Ananya','Suresh','Mythili','Vinod','Bhavana','Naresh','Revathi','Gopal','Sowmya','Ashok','Yamini','Santosh','Chitra'];
const lastNames  = ['Kumar','Sharma','Reddy','Iyer','Nair','Patel','Singh','Rao','Verma','Joshi','Pillai','Gupta','Menon','Shah','Murugan','Krishnan','Bose','Das','Mishra','Chandra','Rajan','Subramaniam','Balakrishnan','Venkatesh','Sundaram','Natarajan','Govindaraj','Chandrasekar','Raghavan','Lakshman'];
const cities     = ['Chennai','Mumbai','Delhi','Bengaluru','Hyderabad','Pune','Kolkata','Ahmedabad','Jaipur','Surat'];
const states     = {'Chennai':'Tamil Nadu','Mumbai':'Maharashtra','Delhi':'Delhi','Bengaluru':'Karnataka','Hyderabad':'Telangana','Pune':'Maharashtra','Kolkata':'West Bengal','Ahmedabad':'Gujarat','Jaipur':'Rajasthan','Surat':'Gujarat'};
const segments   = ['Premium','Regular','New','Regular','Regular','Premium','New'];
const genders    = ['M','F','M','F','M','F','M','F'];
const channels   = ['Online','App','Store','Online','Online','App'];
const statuses   = ['Delivered','Shipped','Processing','Cancelled','Delivered','Delivered','Shipped'];
const brands     = ['Apple','Samsung','Sony','LG','Xiaomi','HP','Dell','Lenovo','Asus','OnePlus'];
const carriers   = ['BlueDart','FedEx','DHL','India Post','Delhivery','Ekart'];
const payMethods = ['Credit Card','Debit Card','UPI','Net Banking','Wallet','COD'];
const payStatus  = ['Success','Success','Success','Failed','Refunded','Success','Success'];

function rnd(arr) { return arr[Math.floor(Math.random()*arr.length)]; }
function rndInt(a,b) { return Math.floor(Math.random()*(b-a+1))+a; }
function rndDec(a,b) { return +(Math.random()*(b-a)+a).toFixed(2); }
function dateStr(y,m,d) { return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }
function rndDate(sy,ey) { const y=rndInt(sy,ey),m=rndInt(1,12),d=rndInt(1,28); return dateStr(y,m,d); }

// Generate data
const customers=[], products=[], employees=[], suppliers=[];
const orders=[], orderItems=[], payments=[], shipments=[];
const categories=[
  {category_id:1,category_name:'Electronics',parent_category:'Root',description:'Electronic gadgets and devices'},
  {category_id:2,category_name:'Mobile Phones',parent_category:'Electronics',description:'Smartphones and feature phones'},
  {category_id:3,category_name:'Laptops',parent_category:'Electronics',description:'Laptops and notebooks'},
  {category_id:4,category_name:'Clothing',parent_category:'Root',description:'Men and women apparel'},
  {category_id:5,category_name:'Footwear',parent_category:'Clothing',description:'Shoes, sandals, sneakers'},
  {category_id:6,category_name:'Home Appliances',parent_category:'Root',description:'Kitchen and home devices'},
  {category_id:7,category_name:'Books',parent_category:'Root',description:'Fiction, non-fiction, textbooks'},
  {category_id:8,category_name:'Sports',parent_category:'Root',description:'Sports equipment and accessories'},
  {category_id:9,category_name:'Furniture',parent_category:'Root',description:'Home and office furniture'},
  {category_id:10,category_name:'Accessories',parent_category:'Electronics',description:'Cases, cables, chargers'},
];
const regions=[
  {region_id:1,region_name:'South India',zone:'South',country:'India',currency:'INR'},
  {region_id:2,region_name:'North India',zone:'North',country:'India',currency:'INR'},
  {region_id:3,region_name:'West India',zone:'West',country:'India',currency:'INR'},
  {region_id:4,region_name:'East India',zone:'East',country:'India',currency:'INR'},
  {region_id:5,region_name:'Central India',zone:'Central',country:'India',currency:'INR'},
];
const cityRegion = {'Chennai':1,'Hyderabad':1,'Bengaluru':1,'Mumbai':3,'Pune':3,'Ahmedabad':3,'Surat':3,'Delhi':2,'Jaipur':2,'Kolkata':4};

const productData = [
  {n:'iPhone 15 Pro',c:2,b:'Apple',up:134999,cp:90000,w:0.2},
  {n:'Samsung Galaxy S24',c:2,b:'Samsung',up:89999,cp:60000,w:0.19},
  {n:'OnePlus 12',c:2,b:'OnePlus',up:64999,cp:42000,w:0.21},
  {n:'Xiaomi 14',c:2,b:'Xiaomi',up:59999,cp:38000,w:0.18},
  {n:'Dell XPS 15',c:3,b:'Dell',up:149999,cp:100000,w:1.8},
  {n:'HP Pavilion 15',c:3,b:'HP',up:79999,cp:52000,w:1.9},
  {n:'Lenovo ThinkPad X1',c:3,b:'Lenovo',up:129999,cp:86000,w:1.3},
  {n:'Asus ZenBook 14',c:3,b:'Asus',up:89999,cp:60000,w:1.4},
  {n:'Sony WH-1000XM5',c:1,b:'Sony',up:29999,cp:18000,w:0.25},
  {n:'Samsung 55\" QLED TV',c:1,b:'Samsung',up:89999,cp:62000,w:18.5},
  {n:'LG 8kg Washing Machine',c:6,b:'LG',up:45999,cp:30000,w:42},
  {n:'Whirlpool Refrigerator',c:6,b:'Whirlpool',up:38999,cp:25000,w:55},
  {n:'Men\'s Formal Shirt',c:4,b:'Arrow',up:1499,cp:600,w:0.3},
  {n:'Women\'s Kurta Set',c:4,b:'Biba',up:2499,cp:900,w:0.4},
  {n:'Nike Running Shoes',c:5,b:'Nike',up:8999,cp:4500,w:0.8},
  {n:'Adidas Ultraboost',c:5,b:'Adidas',up:12999,cp:7000,w:0.9},
  {n:'Atomic Habits Book',c:7,b:'Penguin',up:399,cp:120,w:0.35},
  {n:'Rich Dad Poor Dad',c:7,b:'Plata',up:299,cp:90,w:0.3},
  {n:'Cricket Bat SG',c:8,b:'SG',up:4999,cp:2200,w:1.2},
  {n:'Yoga Mat Premium',c:8,b:'Decathlon',up:1999,cp:700,w:1.0},
  {n:'USB-C Charging Cable',c:10,b:'Anker',up:999,cp:300,w:0.1},
  {n:'Phone Case iPhone 15',c:10,b:'Spigen',up:1499,cp:400,w:0.1},
  {n:'Wireless Mouse',c:1,b:'Logitech',up:2999,cp:1200,w:0.12},
  {n:'Mechanical Keyboard',c:1,b:'Corsair',up:9999,cp:5500,w:0.95},
  {n:'Monitor 27\" 4K',c:1,b:'LG',up:35999,cp:24000,w:5.5},
  {n:'TWS Earbuds',c:10,b:'Boat',up:2999,cp:900,w:0.05},
  {n:'Power Bank 20000mAh',c:10,b:'Mi',up:2499,cp:800,w:0.45},
  {n:'Smart Watch',c:1,b:'Apple',up:45999,cp:28000,w:0.04},
  {n:'Gaming Chair',c:9,b:'Green Soul',up:22999,cp:12000,w:20},
  {n:'Study Table',c:9,b:'Nilkamal',up:7999,cp:3500,w:25},
  {n:'Women\'s Leggings',c:4,b:'Jockey',up:799,cp:250,w:0.2},
  {n:'Men\'s Jeans',c:4,b:'Levi\'s',up:3499,cp:1500,w:0.7},
  {n:'Blender 750W',c:6,b:'Bajaj',up:2799,cp:1100,w:2.1},
  {n:'Air Fryer',c:6,b:'Philips',up:8999,cp:4500,w:3.2},
  {n:'Pressure Cooker',c:6,b:'Hawkins',up:1999,cp:700,w:1.8},
  {n:'Samsung Tab S9',c:1,b:'Samsung',up:74999,cp:48000,w:0.49},
  {n:'iPad 10th Gen',c:1,b:'Apple',up:44999,cp:29000,w:0.48},
  {n:'USB Hub 7-Port',c:10,b:'Anker',up:2499,cp:900,w:0.25},
  {n:'Laptop Bag 15\"',c:4,b:'Safari',up:2999,cp:900,w:0.8},
  {n:'Water Bottle Steel',c:8,b:'Cello',up:699,cp:200,w:0.4},
  {n:'Badminton Racket',c:8,b:'Yonex',up:3999,cp:1800,w:0.09},
  {n:'Football',c:8,b:'Nivia',up:1299,cp:450,w:0.45},
  {n:'Speaker Bluetooth',c:1,b:'JBL',up:6999,cp:3200,w:0.85},
  {n:'Wall Clock',c:9,b:'Ajanta',up:799,cp:250,w:0.6},
  {n:'Table Fan 400mm',c:6,b:'Havells',up:3499,cp:1600,w:3.8},
  {n:'LED Bulb 12W Pack',c:6,b:'Philips',up:499,cp:150,w:0.2},
  {n:'Protein Powder 1kg',c:8,b:'MuscleBlaze',up:3299,cp:1400,w:1.0},
  {n:'Sunglasses UV400',c:4,b:'Fastrack',up:1999,cp:600,w:0.08},
  {n:'Toothbrush Electric',c:6,b:'Oral-B',up:3999,cp:1800,w:0.3},
  {n:'Perfume Spray 100ml',c:4,b:'Fogg',up:699,cp:200,w:0.15},
];

for(let i=0;i<50;i++){
  const city=rnd(cities);
  const dob=rndDate(1975,2000);
  const pts=rndInt(0,8000);
  customers.push({
    customer_id:1001+i,
    first_name:firstNames[i],
    last_name:rnd(lastNames),
    email:`${firstNames[i].toLowerCase()}${1001+i}@mail.com`,
    phone:`9${rndInt(100000000,999999999)}`,
    city,state:states[city],country:'India',
    pincode:`${rndInt(400001,999999)}`,
    segment:rnd(segments),
    registered_date:rndDate(2020,2023),
    loyalty_points:pts,
    gender:rnd(genders),
    dob
  });
}

const supplierNames=['TechWorld Pvt Ltd','FashionHub India','HomeEssentials Co','BookBazaar Ltd','SportsPro India','GadgetZone Pvt','ApparelIndia Ltd','KitchenKraft Co','FitnessFirst Ltd','ElectroSource Pvt','SwiftSupply Co','PrimeParts India','QuickStock Ltd','ValueVend Pvt','MegaMart Supply'];
for(let i=0;i<15;i++){
  suppliers.push({
    supplier_id:501+i,
    supplier_name:supplierNames[i],
    contact_name:rnd(firstNames)+' '+rnd(lastNames),
    country:'India',
    city:rnd(cities),
    phone:`0${rndInt(100000000,999999999)}`,
    email:`contact@sup${501+i}.com`,
    contract_start:rndDate(2018,2021),
    rating:rndDec(3.0,5.0)
  });
}

for(let i=0;i<50;i++){
  const pd=productData[i];
  products.push({
    product_id:2001+i,
    product_name:pd.n,
    category_id:pd.c,
    supplier_id:rnd(suppliers).supplier_id,
    unit_price:pd.up,
    cost_price:pd.cp,
    stock_qty:rndInt(5,200),
    brand:pd.b,
    weight_kg:pd.w,
    status:i<45?'active':'discontinued',
    launch_date:rndDate(2020,2023),
    sku:`SKU-${pd.b.substr(0,3).toUpperCase()}-${2001+i}`
  });
}

const depts=['Sales','Operations','Logistics','Sales','Sales','Operations','Sales'];
const roles=['Sales Manager','Sales Executive','Operations Lead','Sales Executive','Sales Executive','Logistics Exec','Sales Executive'];
for(let i=0;i<20;i++){
  const d=rndInt(0,depts.length-1);
  const city=rnd(cities);
  employees.push({
    employee_id:101+i,
    full_name:rnd(firstNames)+' '+rnd(lastNames),
    department:depts[d],
    role:roles[d],
    region_id:cityRegion[city]||1,
    hire_date:rndDate(2018,2023),
    salary:rndInt(25000,120000),
    manager_id:i<5?null:rndInt(101,105),
    email:`emp${101+i}@retailco.com`
  });
}

let itemCounter=5001;
for(let i=0;i<50;i++){
  const cust=customers[rndInt(0,49)];
  const emp=employees[rndInt(0,19)];
  const odate=rndDate(2023,2024);
  const status=rnd(statuses);
  const discPct=rndInt(0,20);
  orders.push({
    order_id:3001+i,
    customer_id:cust.customer_id,
    employee_id:emp.employee_id,
    order_date:odate,
    order_status:status,
    channel:rnd(channels),
    total_amount:0, // filled after items
    discount_pct:discPct,
    coupon_code:discPct>10?`SAVE${discPct}`:null,
    notes:null
  });
}

for(let i=0;i<50;i++){
  const order=orders[i];
  const nItems=rndInt(1,4);
  let total=0;
  for(let j=0;j<nItems;j++){
    const prod=products[rndInt(0,49)];
    const qty=rndInt(1,5);
    const disc=+(prod.unit_price*qty*order.discount_pct/100).toFixed(2);
    const lt=+(prod.unit_price*qty-disc).toFixed(2);
    total+=lt;
    orderItems.push({
      item_id:itemCounter++,
      order_id:order.order_id,
      product_id:prod.product_id,
      qty,
      unit_price:prod.unit_price,
      discount_amt:disc,
      line_total:lt
    });
  }
  order.total_amount=+total.toFixed(2);
}
// cap at 60
while(orderItems.length>60) orderItems.pop();

for(let i=0;i<50;i++){
  const order=orders[i];
  payments.push({
    payment_id:7001+i,
    order_id:order.order_id,
    payment_date:order.order_date,
    payment_method:rnd(payMethods),
    amount:order.total_amount,
    status:rnd(payStatus),
    gateway_ref:`TXN${7001+i}${rndInt(100,999)}`,
    currency:'INR'
  });
}

for(let i=0;i<50;i++){
  const order=orders[i];
  const cust=customers.find(c=>c.customer_id===order.customer_id);
  const sdate=order.order_date;
  const ddays=rndInt(2,10);
  const sd=new Date(sdate); sd.setDate(sd.getDate()+1);
  const dd=new Date(sdate); dd.setDate(dd.getDate()+ddays);
  const fmt=d=>d.toISOString().substr(0,10);
  shipments.push({
    shipment_id:8001+i,
    order_id:order.order_id,
    ship_date:fmt(sd),
    delivery_date:fmt(dd),
    carrier:rnd(carriers),
    tracking_no:`TRACK${rndInt(100000,999999)}`,
    ship_city:cust?cust.city:'Chennai',
    ship_state:cust?cust.state:'Tamil Nadu',
    ship_country:'India',
    ship_cost:rndInt(40,250),
    status:order.order_status==='Delivered'?'Delivered':order.order_status==='Cancelled'?'Cancelled':'In Transit'
  });
}

// ===================== GOLD LAYER DATA =====================
// Dim_Customer
const dimCustomer = customers.map((c,i)=>{
  const age=2024-parseInt(c.dob.substr(0,4));
  const ageBand=age<26?'18-25':age<36?'26-35':age<46?'36-45':'46+';
  const tier=c.loyalty_points>=5000?'Gold':c.loyalty_points>=1000?'Silver':'Bronze';
  return {
    customer_sk:1001+i,
    customer_nk:c.customer_id,
    full_name:c.first_name+' '+c.last_name,
    email:c.email,
    city:c.city,
    state:c.state,
    country:c.country,
    segment:c.segment,
    gender:c.gender,
    age,age_band:ageBand,
    loyalty_points:c.loyalty_points,
    loyalty_tier:tier,
    registered_date:c.registered_date,
    effective_start_date:'2024-01-01',
    effective_end_date:null,
    is_current:true
  };
});

// Dim_Product
const dimProduct = products.map((p,i)=>{
  const cat=categories.find(c=>c.category_id===p.category_id);
  const sup=suppliers.find(s=>s.supplier_id===p.supplier_id);
  const margin=+((p.unit_price-p.cost_price)/p.unit_price*100).toFixed(1);
  const pBand=p.unit_price>50000?'Premium':p.unit_price>10000?'Mid':'Budget';
  return {
    product_sk:2001+i,
    product_nk:p.product_id,
    product_name:p.product_name,
    sku:p.sku,
    brand:p.brand,
    category_name:cat?cat.category_name:'Unknown',
    parent_category:cat?cat.parent_category:'Root',
    supplier_name:sup?sup.supplier_name:'Unknown',
    supplier_country:sup?sup.country:'India',
    unit_price:p.unit_price,
    cost_price:p.cost_price,
    margin_pct:margin,
    price_band:pBand,
    weight_kg:p.weight_kg,
    status:p.status,
    launch_date:p.launch_date,
    effective_start_date:'2024-01-01',
    effective_end_date:null,
    is_current:true
  };
});

// Dim_Date (sample)
const dimDateSample=[];
for(let m=1;m<=12;m++){
  const d=new Date(2024,m-1,1);
  const qn=Math.ceil(m/3);
  const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const seasons={1:'Winter',2:'Winter',3:'Summer',4:'Summer',5:'Summer',6:'Monsoon',7:'Monsoon',8:'Monsoon',9:'Monsoon',10:'Autumn',11:'Autumn',12:'Winter'};
  dimDateSample.push({
    date_sk:20240000+m*100+1,
    full_date:`2024-${String(m).padStart(2,'0')}-01`,
    month_name:monthNames[m-1],
    month_num:m,
    quarter:`Q${qn}`,
    fiscal_quarter:`FQ${qn}`,
    year:2024,
    is_weekend:false,
    is_holiday:m===8||m===1,
    season:seasons[m]
  });
}

// Dim_Employee
const dimEmployee=employees.map((e,i)=>{
  const reg=regions.find(r=>r.region_id===e.region_id);
  const hire=parseInt(e.hire_date.substr(0,4));
  return {
    employee_sk:101+i,
    employee_nk:e.employee_id,
    full_name:e.full_name,
    department:e.department,
    role:e.role,
    region_name:reg?reg.region_name:'Unknown',
    hire_date:e.hire_date,
    years_of_service:2024-hire
  };
});

// Fact_Sales
const factSales=[];
let fsk=1;
orderItems.forEach(oi=>{
  const order=orders.find(o=>o.order_id===oi.order_id);
  if(!order) return;
  const cust=customers.find(c=>c.customer_id===order.customer_id);
  const prod=products.find(p=>p.product_id===oi.product_id);
  const emp=employees.find(e=>e.employee_id===order.employee_id);
  const dc=dimCustomer.find(d=>d.customer_nk===order.customer_id);
  const dp=dimProduct.find(d=>d.product_nk===oi.product_id);
  const de=dimEmployee.find(d=>d.employee_nk===order.employee_id);
  const m=parseInt(order.order_date.substr(5,2));
  const dateSk=20240000+m*100+parseInt(order.order_date.substr(8,2));
  const geoSk=cityRegion[cust?cust.city:'Chennai']||1;
  const costTotal=+(oi.qty*(prod?prod.cost_price:0)).toFixed(2);
  const gp=+(oi.line_total-costTotal).toFixed(2);
  factSales.push({
    sales_sk:fsk++,
    date_sk:dateSk,
    customer_sk:dc?dc.customer_sk:-1,
    product_sk:dp?dp.product_sk:-1,
    employee_sk:de?de.employee_sk:-1,
    geo_sk:geoSk,
    order_id:order.order_id,
    item_id:oi.item_id,
    channel:order.channel,
    qty:oi.qty,
    unit_price:oi.unit_price,
    discount_amt:oi.discount_amt,
    line_total:oi.line_total,
    cost_total:costTotal,
    gross_profit:gp,
    discount_pct:order.discount_pct,
    month:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1],
    customer_name:dc?dc.full_name:'Unknown',
    product_name:dp?dp.product_name:'Unknown',
    category_name:dp?dp.category_name:'Unknown',
    segment:dc?dc.segment:'Unknown',
    city:dc?dc.city:'Unknown',
    sales_rep:de?de.full_name:'Unknown'
  });
});


export {
  customers,
  products,
  employees,
  suppliers,
  orders,
  orderItems,
  payments,
  shipments,
  categories,
  regions,
  dimCustomer,
  dimProduct,
  dimDateSample,
  dimEmployee,
  factSales
};
