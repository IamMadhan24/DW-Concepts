import React from 'react';

function Mapping({ setActiveSection }) {
  return (
    <div id="mapping" className="section active">
      <h2>🗺️ Complete Column Mapping Matrix</h2>

  <div className="justify">
    <strong>What is a Column Mapping?</strong> A column mapping document (also called a field mapping or transformation spec) shows exactly where each column in the OLAP model comes from, what transformation is applied, and what the business rule is. This is the document ETL developers use to write their code.
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">📋</span> Mapping Legend</div>
    <div className="pill-row">
      <span className="pill pill-orange">Direct — copied as-is</span>
      <span className="pill pill-purple">Derived — calculated/formula</span>
      <span className="pill pill-blue">Lookup — joined from another table</span>
      <span className="pill pill-green">Generated — system created (SK, timestamps)</span>
    </div>
  </div>

  <div className="card">
    <div className="card-title">Dim_Customer — Column Mapping</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Target Column</th><th>Source Table</th><th>Source Column</th><th>Transform Type</th><th>Transformation / Rule</th></tr></thead>
        <tbody>
          <tr><td className="sk">customer_sk</td><td>—</td><td>—</td><td><span className="pill pill-green" style={{fontSize: "0.7rem"}}>Generated</span></td><td>ROW_NUMBER() OVER (ORDER BY customer_id)</td></tr>
          <tr><td>customer_nk</td><td>customers</td><td>customer_id</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>As-is, natural key preserved</td></tr>
          <tr><td>first_name</td><td>customers</td><td>first_name</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>TRIM(UPPER(first_name))</td></tr>
          <tr><td>last_name</td><td>customers</td><td>last_name</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>TRIM(UPPER(last_name))</td></tr>
          <tr><td>full_name</td><td>customers</td><td>first_name, last_name</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>CONCAT(first_name, ' ', last_name)</td></tr>
          <tr><td>email</td><td>customers</td><td>email</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>LOWER(TRIM(email))</td></tr>
          <tr><td>age</td><td>customers</td><td>dob</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>DATEDIFF('year', dob, CURRENT_DATE)</td></tr>
          <tr><td>age_band</td><td>customers</td><td>dob</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>CASE WHEN age &lt; 26 THEN '18-25' WHEN age &lt; 36 THEN '26-35' ... END</td></tr>
          <tr><td>loyalty_tier</td><td>customers</td><td>loyalty_points</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>WHEN pts &gt;= 5000 THEN 'Gold' WHEN pts &gt;= 1000 THEN 'Silver' ELSE 'Bronze'</td></tr>
          <tr><td>effective_start_date</td><td>—</td><td>—</td><td><span className="pill pill-green" style={{fontSize: "0.7rem"}}>Generated</span></td><td>CURRENT_DATE (date of load)</td></tr>
          <tr><td>effective_end_date</td><td>—</td><td>—</td><td><span className="pill pill-green" style={{fontSize: "0.7rem"}}>Generated</span></td><td>NULL for new/current rows; SET to load date - 1 when SCD2 expires</td></tr>
          <tr><td>is_current</td><td>—</td><td>—</td><td><span className="pill pill-green" style={{fontSize: "0.7rem"}}>Generated</span></td><td>TRUE for new inserts; FALSE when expired by SCD2</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div className="card">
    <div className="card-title">Fact_Sales — Column Mapping</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Target Column</th><th>Source Table(s)</th><th>Source Column(s)</th><th>Transform</th><th>Rule</th></tr></thead>
        <tbody>
          <tr><td className="sk">sales_sk</td><td>—</td><td>—</td><td><span className="pill pill-green" style={{fontSize: "0.7rem"}}>Generated</span></td><td>Auto-increment PK</td></tr>
          <tr><td className="fk">date_sk</td><td>orders, dim_date</td><td>order_date → date_sk</td><td><span className="pill pill-blue" style={{fontSize: "0.7rem"}}>Lookup</span></td><td>FORMAT(order_date, 'YYYYMMDD')::INT — matches Dim_Date.date_sk</td></tr>
          <tr><td className="fk">customer_sk</td><td>orders, dim_customer</td><td>customer_id → customer_sk</td><td><span className="pill pill-blue" style={{fontSize: "0.7rem"}}>Lookup</span></td><td>JOIN dim_customer ON customer_nk AND is_current=TRUE; use -1 if not found</td></tr>
          <tr><td className="fk">product_sk</td><td>order_items, dim_product</td><td>product_id → product_sk</td><td><span className="pill pill-blue" style={{fontSize: "0.7rem"}}>Lookup</span></td><td>JOIN dim_product ON product_nk AND is_current=TRUE</td></tr>
          <tr><td className="fk">employee_sk</td><td>orders, dim_employee</td><td>employee_id → employee_sk</td><td><span className="pill pill-blue" style={{fontSize: "0.7rem"}}>Lookup</span></td><td>JOIN dim_employee ON employee_nk; if NULL → use -1 (online order)</td></tr>
          <tr><td className="fk">geo_sk</td><td>customers, dim_geography</td><td>city+state+country → geo_sk</td><td><span className="pill pill-blue" style={{fontSize: "0.7rem"}}>Lookup</span></td><td>JOIN dim_geography ON city AND state AND country</td></tr>
          <tr><td>order_id</td><td>orders</td><td>order_id</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>Degenerate dimension — kept as-is for traceability</td></tr>
          <tr><td>qty</td><td>order_items</td><td>qty</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>As-is</td></tr>
          <tr><td>unit_price</td><td>order_items</td><td>unit_price</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>Price at time of sale (snapshot)</td></tr>
          <tr><td>line_total</td><td>order_items</td><td>line_total</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>As-is or recalculate: qty * unit_price - discount_amt</td></tr>
          <tr><td>cost_total</td><td>order_items, products</td><td>qty, cost_price</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>qty * products.cost_price (joined from silver)</td></tr>
          <tr><td>gross_profit</td><td>—</td><td>line_total, cost_total</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>line_total - cost_total</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div className="card">
    <div className="card-title">Fact_Shipments — Column Mapping</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Target Column</th><th>Source</th><th>Source Column</th><th>Transform</th><th>Rule</th></tr></thead>
        <tbody>
          <tr><td className="fk">ship_date_sk</td><td>shipments</td><td>ship_date</td><td><span className="pill pill-blue" style={{fontSize: "0.7rem"}}>Lookup</span></td><td>FORMAT(ship_date, 'YYYYMMDD')::INT</td></tr>
          <tr><td className="fk">delivery_date_sk</td><td>shipments</td><td>delivery_date</td><td><span className="pill pill-blue" style={{fontSize: "0.7rem"}}>Lookup</span></td><td>FORMAT(delivery_date, 'YYYYMMDD')::INT (role-playing same dim)</td></tr>
          <tr><td>ship_cost</td><td>shipments</td><td>ship_cost</td><td><span className="pill pill-orange" style={{fontSize: "0.7rem"}}>Direct</span></td><td>As-is</td></tr>
          <tr><td>delivery_days</td><td>shipments</td><td>ship_date, delivery_date</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>DATEDIFF('day', ship_date, delivery_date)</td></tr>
          <tr><td>is_on_time</td><td>shipments</td><td>delivery_days</td><td><span className="pill pill-purple" style={{fontSize: "0.7rem"}}>Derived</span></td><td>CASE WHEN delivery_days &lt;= 5 THEN 1 ELSE 0 END</td></tr>
        </tbody>
      </table>
    </div>
  </div>
    </div>
  );
}

export default Mapping;
