import { customers, products, employees, suppliers, orders, orderItems, payments, shipments, categories, regions, dimCustomer, dimProduct, dimDateSample, dimEmployee, factSales } from './data.js';

const allTables = {
  customers, products, employees, suppliers, orders,
  order_items:orderItems, payments, shipments, categories, regions,
  fact_sales:factSales,
  dim_customer:dimCustomer,
  dim_product:dimProduct,
  dim_date:dimDateSample,
  dim_employee:dimEmployee,
};

function parseSimpleSQL(sql) {
  try {
    sql=sql.trim();
    // Extract table name
    const fromMatch=sql.match(/FROM\s+(\w+)/i);
    if(!fromMatch) return {error:'Could not parse FROM clause'};
    const tblName=fromMatch[1].toLowerCase();
    let data=allTables[tblName];
    if(!data) return {error:`Table "${tblName}" not found. Available: ${Object.keys(allTables).join(', ')}`};
    
    // WHERE clause
    const whereMatch=sql.match(/WHERE\s+(.+?)(?:\s+GROUP BY|\s+ORDER BY|\s+LIMIT|$)/i);
    if(whereMatch) {
      const cond=whereMatch[1].trim();
      // Handle simple conditions
      const gtMatch=cond.match(/(\w+)\s*>\s*(['\"]?)([^'\"]+)\2/i);
      const ltMatch=cond.match(/(\w+)\s*<\s*(['\"]?)([^'\"]+)\2/i);
      const eqMatch=cond.match(/(\w+)\s*=\s*(['\"]?)([^'\"]+)\2/i);
      const likeMatch=cond.match(/(\w+)\s+LIKE\s+['\"]%?([^%'\"]+)%?['\"]$/i);
      const inMatch=cond.match(/(\w+)\s+IN\s*\(([^)]+)\)/i);
      
      if(gtMatch) {
        const [,col,,val]=gtMatch;
        data=data.filter(r=>Number(r[col])>Number(val));
      } else if(ltMatch) {
        const [,col,,val]=ltMatch;
        data=data.filter(r=>Number(r[col])<Number(val));
      } else if(eqMatch) {
        const [,col,,val]=eqMatch;
        data=data.filter(r=>String(r[col]).toLowerCase()===val.toLowerCase());
      } else if(likeMatch) {
        const [,col,val]=likeMatch;
        data=data.filter(r=>String(r[col]||'').toLowerCase().includes(val.toLowerCase()));
      } else if(inMatch) {
        const [,col,vals]=inMatch;
        const vlist=vals.split(',').map(v=>v.trim().replace(/['"]/g,'').toLowerCase());
        data=data.filter(r=>vlist.includes(String(r[col]||'').toLowerCase()));
      }
    }

    // GROUP BY + aggregation
    const groupMatch=sql.match(/GROUP BY\s+(.+?)(?:\s+ORDER BY|\s+LIMIT|$)/i);
    const selectMatch=sql.match(/SELECT\s+(.+?)\s+FROM/i);
    
    if(groupMatch && selectMatch) {
      const groupCols=groupMatch[1].split(',').map(c=>c.trim());
      const selStr=selectMatch[1];
      
      // Parse aggregations
      const aggRe=/(\w+)\((\w+|\*)\)\s+AS\s+(\w+)/gi;
      const aggs=[];
      let m;
      while((m=aggRe.exec(selStr))!==null) aggs.push({fn:m[1].toUpperCase(),col:m[2],alias:m[3]});
      
      const groups={};
      data.forEach(row=>{
        const key=groupCols.map(c=>row[c]).join('||');
        if(!groups[key]) { groups[key]={_rows:[],_key:groupCols.reduce((a,c)=>({...a,[c]:row[c]}),{})}; }
        groups[key]._rows.push(row);
      });
      
      data=Object.values(groups).map(g=>{
        const r={...g._key};
        aggs.forEach(a=>{
          if(a.fn==='COUNT') r[a.alias]=g._rows.length;
          else if(a.fn==='SUM') r[a.alias]=+g._rows.reduce((s,x)=>s+(Number(x[a.col])||0),0).toFixed(2);
          else if(a.fn==='AVG') r[a.alias]=+(g._rows.reduce((s,x)=>s+(Number(x[a.col])||0),0)/g._rows.length).toFixed(2);
          else if(a.fn==='MAX') r[a.alias]=Math.max(...g._rows.map(x=>Number(x[a.col])||0));
          else if(a.fn==='MIN') r[a.alias]=Math.min(...g._rows.map(x=>Number(x[a.col])||0));
        });
        return r;
      });
    }

    // ORDER BY
    const orderMatch=sql.match(/ORDER BY\s+(\w+)(?:\s+(ASC|DESC))?/i);
    if(orderMatch) {
      const col=orderMatch[1]; const dir=(orderMatch[2]||'ASC').toUpperCase();
      data.sort((a,b)=>{
        const av=a[col],bv=b[col];
        const n=typeof av==='number'||!isNaN(av);
        const cmp=n?Number(av)-Number(bv):String(av||'').localeCompare(String(bv||''));
        return dir==='DESC'?-cmp:cmp;
      });
    }
    
    // LIMIT
    const limitMatch=sql.match(/LIMIT\s+(\d+)/i);
    if(limitMatch) data=data.slice(0,parseInt(limitMatch[1]));

    // SELECT columns
    if(selectMatch) {
      const selStr=selectMatch[1].trim();
      if(selStr!=='*') {
        const cols=selStr.split(',').map(c=>{
          const alias=c.match(/AS\s+(\w+)$/i);
          const baseCol=c.replace(/AS\s+\w+$/i,'').trim();
          // If it has an aggregation it's already computed in groupBy
          if(alias && data.length>0 && data[0].hasOwnProperty(alias[1])) return alias[1];
          // Plain column
          const plainCol=baseCol.match(/^(\w+)$/);
          return plainCol?plainCol[1]:null;
        }).filter(Boolean);
        if(cols.length>0 && data.length>0) {
          const validCols=cols.filter(c=>data[0].hasOwnProperty(c));
          if(validCols.length>0) data=data.map(r=>{const o={};validCols.forEach(c=>o[c]=r[c]);return o;});
        }
      }
    }
    
    return {data};
  } catch(e) {
    return {error:e.message};
  }
}

function renderResult(containerId, result, sql) {
  const cont=document.getElementById(containerId);
  if(result.error) {
    cont.innerHTML=`<div class="error-msg">❌ Error: ${result.error}</div>`;
    return;
  }
  const data=result.data;
  if(!data||data.length===0){cont.innerHTML='<div class="result-meta">0 rows returned</div>';return;}
  const cols=Object.keys(data[0]);
  const elapsed=rndInt(12,89);
  cont.innerHTML=`
    <div class="result-meta">✅ ${data.length} rows · ${elapsed}ms · Query executed successfully</div>
    <div class="tbl-wrap">
      <table>
        <thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead>
        <tbody>${data.map(row=>`<tr>${cols.map(c=>`<td>${row[c]===null||row[c]===undefined?'<span style="color:var(--text3)">NULL</span>':row[c]}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;
}

function runOLTPQuery() {
  const sql=document.getElementById('oltp-query').value.trim();
  if(!sql){document.getElementById('oltp-result').innerHTML='<div class="error-msg">Please enter a query</div>';return;}
  renderResult('oltp-result',parseSimpleSQL(sql),sql);
}

function runOLAPQuery() {
  const sql=document.getElementById('olap-query').value.trim();
  if(!sql){document.getElementById('olap-result').innerHTML='<div class="error-msg">Please enter a query</div>';return;}
  renderResult('olap-result',parseSimpleSQL(sql),sql);
}

const oltpPresets = {
  all_customers:`SELECT * FROM customers LIMIT 20`,
  all_products:`SELECT * FROM products LIMIT 20`,
  all_orders:`SELECT * FROM orders LIMIT 20`,
  orders_by_status:`SELECT order_status, COUNT(order_id) AS total_orders FROM orders GROUP BY order_status ORDER BY total_orders DESC`,
  top_products:`SELECT product_name, brand, unit_price, stock_qty FROM products WHERE unit_price > 10000 ORDER BY unit_price DESC`,
  orders_channel:`SELECT channel, COUNT(order_id) AS total FROM orders GROUP BY channel ORDER BY total DESC`,
  customer_premium:`SELECT customer_id, first_name, city, loyalty_points FROM customers WHERE segment = 'Premium' ORDER BY loyalty_points DESC`,
  payments_success:`SELECT payment_method, COUNT(payment_id) AS count, SUM(amount) AS total_amount FROM payments WHERE status = 'Success' GROUP BY payment_method ORDER BY total_amount DESC`,
  shipment_delivered:`SELECT carrier, COUNT(shipment_id) AS deliveries, AVG(ship_cost) AS avg_cost FROM shipments WHERE status = 'Delivered' GROUP BY carrier ORDER BY deliveries DESC`,
  emp_sales:`SELECT full_name, role, department FROM employees WHERE department = 'Sales'`
};

const olapPresets = {
  dim_customer:`SELECT customer_sk, customer_nk, full_name, city, segment, age_band, loyalty_tier, is_current FROM dim_customer LIMIT 20`,
  dim_product:`SELECT product_sk, product_name, brand, category_name, price_band, unit_price, margin_pct FROM dim_product LIMIT 20`,
  dim_date_sample:`SELECT * FROM dim_date`,
  fact_sales:`SELECT sales_sk, order_id, customer_name, product_name, qty, unit_price, line_total, gross_profit FROM fact_sales LIMIT 20`,
  revenue_by_month:`SELECT month, COUNT(sales_sk) AS transactions, SUM(qty) AS total_units, SUM(line_total) AS total_revenue, SUM(gross_profit) AS total_profit FROM fact_sales GROUP BY month ORDER BY total_revenue DESC`,
  revenue_by_category:`SELECT category_name, COUNT(sales_sk) AS transactions, SUM(qty) AS units, SUM(line_total) AS revenue, SUM(gross_profit) AS profit FROM fact_sales GROUP BY category_name ORDER BY revenue DESC`,
  revenue_by_segment:`SELECT segment, COUNT(sales_sk) AS orders, SUM(line_total) AS revenue, AVG(line_total) AS avg_order_value FROM fact_sales GROUP BY segment ORDER BY revenue DESC`,
  top_products_sales:`SELECT product_name, category_name, SUM(qty) AS units_sold, SUM(line_total) AS revenue FROM fact_sales GROUP BY product_name, category_name ORDER BY revenue DESC LIMIT 10`,
  revenue_by_city:`SELECT city, COUNT(sales_sk) AS orders, SUM(line_total) AS revenue FROM fact_sales GROUP BY city ORDER BY revenue DESC`,
  employee_performance:`SELECT sales_rep, COUNT(sales_sk) AS transactions, SUM(line_total) AS revenue, SUM(gross_profit) AS profit FROM fact_sales GROUP BY sales_rep ORDER BY revenue DESC LIMIT 10`,
  payment_method:`SELECT payment_method, COUNT(payment_id) AS count, SUM(amount) AS total FROM payments GROUP BY payment_method ORDER BY total DESC`,
  delivery_analysis:`SELECT carrier, COUNT(shipment_id) AS shipments, AVG(ship_cost) AS avg_cost, SUM(ship_cost) AS total_cost FROM shipments GROUP BY carrier ORDER BY shipments DESC`,
  profit_analysis:`SELECT category_name, SUM(line_total) AS revenue, SUM(cost_total) AS cost, SUM(gross_profit) AS profit, AVG(discount_pct) AS avg_discount FROM fact_sales GROUP BY category_name ORDER BY profit DESC`,
  monthly_trend:`SELECT month, SUM(line_total) AS revenue, SUM(gross_profit) AS profit, COUNT(sales_sk) AS transactions FROM fact_sales GROUP BY month ORDER BY revenue DESC`,
};


export {
  parseSimpleSQL,
  oltpPresets,
  olapPresets
};
