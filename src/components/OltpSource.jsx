import React, { useState } from 'react';
import {
  customers,
  products,
  employees,
  suppliers,
  orders,
  orderItems,
  payments,
  shipments,
  categories,
  regions
} from '../data.js';

function SourceTable({ title, tableId, data, columns, filter, setFilter, typeLabel, description }) {
  const filteredData = filter
    ? data.filter(row =>
        Object.values(row).some(v => String(v).toLowerCase().includes(filter.toLowerCase()))
      )
    : data;

  const showFilter = tableId !== 't_categories' && tableId !== 't_regions';

  return (
    <div className="card">
      <div className="card-title">
        <span className="icon">
          {tableId === 't_customers' && '👥'}
          {tableId === 't_products' && '📦'}
          {tableId === 't_employees' && '👔'}
          {tableId === 't_suppliers' && '🏭'}
          {tableId === 't_orders' && '🛒'}
          {tableId === 't_order_items' && '📋'}
          {tableId === 't_payments' && '💳'}
          {tableId === 't_shipments' && '🚚'}
          {tableId === 't_categories' && '🏷️'}
          {tableId === 't_regions' && '🌍'}
        </span>
        {' '}{title}{' '}
        <span className="badge badge-oltp" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
          {typeLabel}
        </span>
      </div>
      {description && <p dangerouslySetInnerHTML={{ __html: description }}></p>}
      {showFilter && (
        <div className="table-filter">
          <input
            className="filter-input"
            placeholder="Filter..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
          <span className="row-count">
            {filter ? `${filteredData.length} of ${data.length} rows` : `${data.length} rows`}
          </span>
        </div>
      )}
      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              {columns.map(c => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, idx) => (
              <tr key={idx}>
                {columns.map(col => {
                  const rawColName = col.replace(' 🔑', '');
                  const val = row[rawColName];
                  return (
                    <td key={col}>
                      {val === null || val === undefined ? (
                        <span style={{ color: 'var(--text3)' }}>NULL</span>
                      ) : (
                        val
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OltpSource() {
  const [customerFilter, setCustomerFilter] = useState('');
  const [productFilter, setProductFilter] = useState('');
  const [employeeFilter, setEmployeeFilter] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('');
  const [orderFilter, setOrderFilter] = useState('');
  const [itemFilter, setItemFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [shipmentFilter, setShipmentFilter] = useState('');

  return (
    <div id="oltp" className="section active">
      <h2>🗄️ OLTP Source Tables — Raw Data</h2>

      <div className="justify">
        <strong>What is OLTP?</strong> OLTP tables are normalised (3NF) to avoid data redundancy. Each table stores one type of entity. They link via foreign keys. But to analyse data, you'd need to join all of them — which is slow. That's why we build OLAP on top.
      </div>

      <SourceTable
        title="1. customers"
        tableId="t_customers"
        data={customers}
        typeLabel="MASTER TABLE"
        description="<strong>Type:</strong> Master — stores all customer records. Changes rarely (SCD candidate)."
        filter={customerFilter}
        setFilter={setCustomerFilter}
        columns={['customer_id 🔑', 'first_name', 'last_name', 'email', 'phone', 'city', 'state', 'country', 'pincode', 'segment', 'registered_date', 'loyalty_points', 'gender', 'dob']}
      />

      <SourceTable
        title="2. products"
        tableId="t_products"
        data={products}
        typeLabel="MASTER TABLE"
        description="<strong>Type:</strong> Master — product catalogue. Price & stock change (SCD candidate)."
        filter={productFilter}
        setFilter={setProductFilter}
        columns={['product_id 🔑', 'product_name', 'category_id', 'supplier_id', 'unit_price', 'cost_price', 'stock_qty', 'brand', 'weight_kg', 'status', 'launch_date', 'sku']}
      />

      <SourceTable
        title="3. employees"
        tableId="t_employees"
        data={employees}
        typeLabel="MASTER TABLE"
        description="<strong>Type:</strong> Master — sales reps and managers who handle orders."
        filter={employeeFilter}
        setFilter={setEmployeeFilter}
        columns={['employee_id 🔑', 'full_name', 'department', 'role', 'region_id', 'hire_date', 'salary', 'manager_id', 'email']}
      />

      <SourceTable
        title="4. suppliers"
        tableId="t_suppliers"
        data={suppliers}
        typeLabel="MASTER TABLE"
        filter={supplierFilter}
        setFilter={setSupplierFilter}
        columns={['supplier_id 🔑', 'supplier_name', 'contact_name', 'country', 'city', 'phone', 'email', 'contract_start', 'rating']}
      />

      <SourceTable
        title="5. orders"
        tableId="t_orders"
        data={orders}
        typeLabel="TRANSACTION TABLE"
        description="<strong>Type:</strong> Transaction — every customer order. Header-level data. Linked to order_items for line details."
        filter={orderFilter}
        setFilter={setOrderFilter}
        columns={['order_id 🔑', 'customer_id', 'employee_id', 'order_date', 'order_status', 'channel', 'total_amount', 'discount_pct', 'coupon_code', 'notes']}
      />

      <SourceTable
        title="6. order_items"
        tableId="t_order_items"
        data={orderItems}
        typeLabel="TRANSACTION TABLE"
        description="<strong>Type:</strong> Transaction — line-level detail for each order. This is the <strong>most granular</strong> table → becomes Fact_Sales grain."
        filter={itemFilter}
        setFilter={setItemFilter}
        columns={['item_id 🔑', 'order_id', 'product_id', 'qty', 'unit_price', 'discount_amt', 'line_total']}
      />

      <SourceTable
        title="7. payments"
        tableId="t_payments"
        data={payments}
        typeLabel="TRANSACTION TABLE"
        filter={paymentFilter}
        setFilter={setPaymentFilter}
        columns={['payment_id 🔑', 'order_id', 'payment_date', 'payment_method', 'amount', 'status', 'gateway_ref', 'currency']}
      />

      <SourceTable
        title="8. shipments"
        tableId="t_shipments"
        data={shipments}
        typeLabel="TRANSACTION TABLE"
        filter={shipmentFilter}
        setFilter={setShipmentFilter}
        columns={['shipment_id 🔑', 'order_id', 'ship_date', 'delivery_date', 'carrier', 'tracking_no', 'ship_city', 'ship_state', 'ship_country', 'ship_cost', 'status']}
      />

      <SourceTable
        title="9. categories"
        tableId="t_categories"
        data={categories}
        typeLabel="REFERENCE/LOOKUP"
        description="<strong>Type:</strong> Lookup — product categories. Small, rarely changes. Feeds into Dim_Category and Dim_Product."
        columns={['category_id 🔑', 'category_name', 'parent_category', 'description']}
      />

      <SourceTable
        title="10. regions"
        tableId="t_regions"
        data={regions}
        typeLabel="REFERENCE/LOOKUP"
        description="<strong>Type:</strong> Lookup — geographic hierarchy. Feeds into Dim_Geography."
        columns={['region_id 🔑', 'region_name', 'zone', 'country', 'currency']}
      />
    </div>
  );
}

export default OltpSource;
