import React, { useState, useEffect } from 'react';
import { parseSimpleSQL, oltpPresets, olapPresets } from '../queryEngine.js';

function QueryEngine() {
  const [oltpQuery, setOltpQuery] = useState(oltpPresets.all_customers || '');
  const [olapQuery, setOlapQuery] = useState(olapPresets.fact_sales || '');
  const [oltpResult, setOltpResult] = useState(null);
  const [olapResult, setOlapResult] = useState(null);

  // Run initial queries on mount
  useEffect(() => {
    handleRunOLTP(oltpPresets.all_customers);
    handleRunOLAP(olapPresets.fact_sales);
  }, []);

  const handleRunOLTP = (sqlText = oltpQuery) => {
    if (!sqlText.trim()) {
      setOltpResult({ error: 'Please enter a query' });
      return;
    }
    const res = parseSimpleSQL(sqlText);
    setOltpResult(res);
  };

  const handleRunOLAP = (sqlText = olapQuery) => {
    if (!sqlText.trim()) {
      setOlapResult({ error: 'Please enter a query' });
      return;
    }
    const res = parseSimpleSQL(sqlText);
    setOlapResult(res);
  };

  const handlePresetOLTP = (val) => {
    if (val && oltpPresets[val]) {
      setOltpQuery(oltpPresets[val]);
      handleRunOLTP(oltpPresets[val]);
    }
  };

  const handlePresetOLAP = (val) => {
    if (val && olapPresets[val]) {
      setOlapQuery(olapPresets[val]);
      handleRunOLAP(olapPresets[val]);
    }
  };

  const renderResult = (result) => {
    if (!result) return null;
    if (result.error) {
      return <div className="error-msg">❌ Error: {result.error}</div>;
    }
    const data = result.data;
    if (!data || data.length === 0) {
      return <div className="result-meta">0 rows returned</div>;
    }
    const cols = Object.keys(data[0]);
    // Simulate query execution time
    const elapsed = Math.floor(Math.random() * 77) + 12;

    return (
      <div className="query-result-container">
        <div className="result-meta">
          ✅ {data.length} rows · {elapsed}ms · Query executed successfully
        </div>
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                {cols.map(c => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx}>
                  {cols.map(c => (
                    <td key={c}>
                      {row[c] === null || row[c] === undefined ? (
                        <span style={{ color: 'var(--text3)' }}>NULL</span>
                      ) : (
                        row[c]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div id="query" className="section active">
      <h2>🔍 Interactive Query Engine</h2>
      <div className="justify">
        <strong>How to use:</strong> Select a preset query or write your own SQL-like query. The engine runs against in-memory OLTP and OLAP data loaded in this page. Try filtering, grouping, and analyzing!
      </div>

      <div className="query-engine">
        <div className="query-header">
          <h3>🟠 OLTP Queries — Source Tables</h3>
          <div className="query-controls">
            <select
              className="query-select"
              onChange={e => handlePresetOLTP(e.target.value)}
              defaultValue=""
            >
              <option value="">-- Preset Queries --</option>
              <option value="all_customers">All Customers</option>
              <option value="all_products">All Products</option>
              <option value="all_orders">All Orders</option>
              <option value="orders_by_status">Orders by Status Count</option>
              <option value="top_products">Products with Price &gt; 10000</option>
              <option value="orders_channel">Orders by Channel</option>
              <option value="customer_premium">Premium Customers</option>
              <option value="payments_success">Successful Payments</option>
              <option value="shipment_delivered">Delivered Shipments</option>
              <option value="emp_sales">Sales Department Employees</option>
            </select>
          </div>
        </div>
        <textarea
          className="sql-input"
          value={oltpQuery}
          onChange={e => setOltpQuery(e.target.value)}
          placeholder="SELECT * FROM customers LIMIT 10"
        />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="run-btn" onClick={() => handleRunOLTP()}>▶ Run Query</button>
          <button className="clear-btn" onClick={() => { setOltpQuery(''); setOltpResult(null); }}>Clear</button>
        </div>
        <div className="query-result">{renderResult(oltpResult)}</div>
      </div>

      <div className="query-engine">
        <div className="query-header">
          <h3>🟡 OLAP Queries — Gold Layer (Dims + Facts)</h3>
          <div className="query-controls">
            <select
              className="query-select"
              onChange={e => handlePresetOLAP(e.target.value)}
              defaultValue=""
            >
              <option value="">-- Preset Queries --</option>
              <option value="dim_customer">Dim_Customer Table</option>
              <option value="dim_product">Dim_Product Table</option>
              <option value="dim_date_sample">Dim_Date (sample)</option>
              <option value="fact_sales">Fact_Sales Table</option>
              <option value="revenue_by_month">Revenue by Month</option>
              <option value="revenue_by_category">Revenue by Category</option>
              <option value="revenue_by_segment">Revenue by Customer Segment</option>
              <option value="top_products_sales">Top Products by Revenue</option>
              <option value="revenue_by_city">Revenue by City</option>
              <option value="employee_performance">Sales Rep Performance</option>
              <option value="payment_method">Revenue by Payment Method</option>
              <option value="delivery_analysis">Delivery Performance</option>
              <option value="profit_analysis">Profit Analysis by Category</option>
              <option value="monthly_trend">Monthly Revenue Trend</option>
            </select>
          </div>
        </div>
        <textarea
          className="sql-input"
          value={olapQuery}
          onChange={e => setOlapQuery(e.target.value)}
          placeholder="SELECT * FROM fact_sales LIMIT 10"
        />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="run-btn" onClick={() => handleRunOLAP()}>▶ Run Query</button>
          <button className="clear-btn" onClick={() => { setOlapQuery(''); setOlapResult(null); }}>Clear</button>
        </div>
        <div className="query-result">{renderResult(olapResult)}</div>
      </div>
    </div>
  );
}

export default QueryEngine;
