import React from 'react';

function Schema({ setActiveSection }) {
  return (
    <div id="schema" className="section active">
      <h2>🔗 Star Schema Diagram</h2>
  <div className="justify">
    <strong>Reading the diagram:</strong> Fact tables are in the CENTER (gold). Dimension tables are on the OUTSIDE (blue). Lines show foreign key relationships. Every FK in a fact points to the SK of a dimension. This is why it looks like a STAR — facts in center, dims radiating outward.
  </div>
  <div className="card" style={{overflowX: "auto"}}>
    <svg viewBox="0 0 1100 800" xmlns="http://www.w3.org/2000/svg" style={{width: "100%", minWidth: "700px"}}>
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" opacity="0.7"/>
        </marker>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect width="1100" height="800" fill="#0a0e1a" rx="12"/>

      {/* Grid lines (subtle) */}
      <g opacity="0.04" stroke="#ffffff" strokeWidth="0.5">
        <line x1="0" y1="200" x2="1100" y2="200"/>
        <line x1="0" y1="400" x2="1100" y2="400"/>
        <line x1="0" y1="600" x2="1100" y2="600"/>
        <line x1="200" y1="0" x2="200" y2="800"/>
        <line x1="500" y1="0" x2="500" y2="800"/>
        <line x1="800" y1="0" x2="800" y2="800"/>
      </g>

      {/* Connection lines - Fact_Sales (center) */}
      {/* to Dim_Customer */}
      <line x1="500" y1="370" x2="160" y2="200" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" opacity="0.5" markerEnd="url(#arrowhead)"/>
      {/* to Dim_Product */}
      <line x1="500" y1="370" x2="160" y2="400" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" opacity="0.5" markerEnd="url(#arrowhead)"/>
      {/* to Dim_Date */}
      <line x1="500" y1="350" x2="500" y2="100" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" opacity="0.5" markerEnd="url(#arrowhead)"/>
      {/* to Dim_Employee */}
      <line x1="600" y1="370" x2="940" y2="200" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" opacity="0.5" markerEnd="url(#arrowhead)"/>
      {/* to Dim_Geography */}
      <line x1="600" y1="390" x2="940" y2="400" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" opacity="0.5" markerEnd="url(#arrowhead)"/>
      {/* to Dim_Category (via product) */}
      <line x1="500" y1="410" x2="160" y2="600" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" opacity="0.3" markerEnd="url(#arrowhead)"/>
      {/* to Dim_Supplier */}
      <line x1="600" y1="410" x2="940" y2="600" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" opacity="0.3" markerEnd="url(#arrowhead)"/>

      {/* Fact_Payments connections */}
      <line x1="380" y1="620" x2="160" y2="400" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" markerEnd="url(#arrowhead)"/>
      <line x1="380" y1="600" x2="500" y2="100" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" markerEnd="url(#arrowhead)"/>

      {/* Fact_Shipments connections */}
      <line x1="720" y1="620" x2="940" y2="400" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" markerEnd="url(#arrowhead)"/>
      <line x1="720" y1="600" x2="500" y2="100" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" markerEnd="url(#arrowhead)"/>
      <line x1="720" y1="620" x2="160" y2="200" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" markerEnd="url(#arrowhead)"/>

      {/* ===== DIM_DATE (top center) ===== */}
      <g filter="url(#glow)">
        <rect x="380" y="20" width="240" height="100" rx="10" fill="#0f1629" stroke="#3b82f6" strokeWidth="1.5"/>
        <rect x="380" y="20" width="240" height="28" rx="10" fill="#1e3a5f"/>
        <rect x="380" y="38" width="240" height="10" rx="0" fill="#1e3a5f"/>
        <text x="500" y="39" textAnchor="middle" fill="#93c5fd" fontFamily="JetBrains Mono" fontSize="12" fontWeight="bold">📅 Dim_Date</text>
        <text x="395" y="60" fill="#64748b" fontFamily="JetBrains Mono" fontSize="9">🔑 date_sk (PK)</text>
        <text x="395" y="73" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9">full_date, day_of_week</text>
        <text x="395" y="86" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9">month, quarter, year</text>
        <text x="395" y="99" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9">is_weekend, is_holiday</text>
        <text x="395" y="112" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9">fiscal_year, season</text>
      </g>

      {/* ===== DIM_CUSTOMER (left top) ===== */}
      <g>
        <rect x="20" y="130" width="200" height="110" rx="10" fill="#0f1629" stroke="#06b6d4" strokeWidth="1.5"/>
        <rect x="20" y="130" width="200" height="28" rx="10" fill="#0e3047"/>
        <rect x="20" y="148" width="200" height="10" rx="0" fill="#0e3047"/>
        <text x="120" y="149" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">👥 Dim_Customer</text>
        <text x="35" y="170" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8.5">🔑 customer_sk (PK)</text>
        <text x="35" y="183" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">customer_nk, full_name</text>
        <text x="35" y="196" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">city, state, segment</text>
        <text x="35" y="209" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">age_band, loyalty_tier</text>
        <text x="35" y="222" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">SCD Type 2 ✓</text>
      </g>

      {/* ===== DIM_PRODUCT (left middle) ===== */}
      <g>
        <rect x="20" y="340" width="200" height="110" rx="10" fill="#0f1629" stroke="#06b6d4" strokeWidth="1.5"/>
        <rect x="20" y="340" width="200" height="28" rx="10" fill="#0e3047"/>
        <rect x="20" y="358" width="200" height="10" rx="0" fill="#0e3047"/>
        <text x="120" y="359" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">📦 Dim_Product</text>
        <text x="35" y="380" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8.5">🔑 product_sk (PK)</text>
        <text x="35" y="393" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">product_nk, product_name</text>
        <text x="35" y="406" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">brand, category_name</text>
        <text x="35" y="419" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">price_band, margin_pct</text>
        <text x="35" y="432" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">SCD Type 2 ✓</text>
      </g>

      {/* ===== DIM_CATEGORY (left bottom) ===== */}
      <g>
        <rect x="20" y="550" width="200" height="90" rx="10" fill="#0f1629" stroke="#06b6d4" strokeWidth="1"/>
        <rect x="20" y="550" width="200" height="28" rx="10" fill="#0e3047"/>
        <rect x="20" y="568" width="200" height="10" rx="0" fill="#0e3047"/>
        <text x="120" y="569" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">🏷️ Dim_Category</text>
        <text x="35" y="590" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8.5">🔑 category_sk (PK)</text>
        <text x="35" y="603" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">category_name</text>
        <text x="35" y="616" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">parent_category</text>
        <text x="35" y="629" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">SCD Type 0</text>
      </g>

      {/* ===== DIM_EMPLOYEE (right top) ===== */}
      <g>
        <rect x="880" y="130" width="200" height="100" rx="10" fill="#0f1629" stroke="#06b6d4" strokeWidth="1.5"/>
        <rect x="880" y="130" width="200" height="28" rx="10" fill="#0e3047"/>
        <rect x="880" y="148" width="200" height="10" rx="0" fill="#0e3047"/>
        <text x="980" y="149" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">👔 Dim_Employee</text>
        <text x="895" y="170" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8.5">🔑 employee_sk (PK)</text>
        <text x="895" y="183" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">full_name, role</text>
        <text x="895" y="196" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">department, region</text>
        <text x="895" y="209" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">SCD Type 1</text>
      </g>

      {/* ===== DIM_GEOGRAPHY (right middle) ===== */}
      <g>
        <rect x="880" y="340" width="200" height="100" rx="10" fill="#0f1629" stroke="#06b6d4" strokeWidth="1.5"/>
        <rect x="880" y="340" width="200" height="28" rx="10" fill="#0e3047"/>
        <rect x="880" y="358" width="200" height="10" rx="0" fill="#0e3047"/>
        <text x="980" y="359" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">🌍 Dim_Geography</text>
        <text x="895" y="380" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8.5">🔑 geo_sk (PK)</text>
        <text x="895" y="393" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">city, state, country</text>
        <text x="895" y="406" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">region, zone, currency</text>
        <text x="895" y="419" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">SCD Type 1</text>
      </g>

      {/* ===== DIM_SUPPLIER (right bottom) ===== */}
      <g>
        <rect x="880" y="550" width="200" height="90" rx="10" fill="#0f1629" stroke="#06b6d4" strokeWidth="1"/>
        <rect x="880" y="550" width="200" height="28" rx="10" fill="#0e3047"/>
        <rect x="880" y="568" width="200" height="10" rx="0" fill="#0e3047"/>
        <text x="980" y="569" textAnchor="middle" fill="#67e8f9" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">🏭 Dim_Supplier</text>
        <text x="895" y="590" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8.5">🔑 supplier_sk (PK)</text>
        <text x="895" y="603" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">supplier_name, country</text>
        <text x="895" y="616" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">rating, contract_start</text>
        <text x="895" y="629" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="8.5">SCD Type 1</text>
      </g>

      {/* ===== FACT_SALES (center) ===== */}
      <g filter="url(#glow)">
        <rect x="390" y="300" width="320" height="180" rx="12" fill="#0f1629" stroke="#f59e0b" strokeWidth="2"/>
        <rect x="390" y="300" width="320" height="32" rx="12" fill="#2d1e00"/>
        <rect x="390" y="322" width="320" height="10" rx="0" fill="#2d1e00"/>
        <text x="550" y="322" textAnchor="middle" fill="#fbbf24" fontFamily="JetBrains Mono" fontSize="13" fontWeight="bold">💰 Fact_Sales</text>
        <text x="403" y="348" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8">🔑 sales_sk (PK)</text>
        <text x="403" y="362" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 date_sk → Dim_Date</text>
        <text x="403" y="376" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 customer_sk → Dim_Customer</text>
        <text x="403" y="390" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 product_sk → Dim_Product</text>
        <text x="403" y="404" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 employee_sk → Dim_Employee</text>
        <text x="403" y="418" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 geo_sk → Dim_Geography</text>
        <text x="403" y="436" fill="#10b981" fontFamily="JetBrains Mono" fontSize="8">📊 qty, unit_price, discount_amt</text>
        <text x="403" y="450" fill="#10b981" fontFamily="JetBrains Mono" fontSize="8">📊 line_total, cost_total, gross_profit</text>
        <text x="403" y="464" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8">Grain: 1 row per order line item</text>
      </g>

      {/* ===== FACT_PAYMENTS (bottom left) ===== */}
      <g>
        <rect x="220" y="590" width="230" height="120" rx="10" fill="#0f1629" stroke="#8b5cf6" strokeWidth="1.5"/>
        <rect x="220" y="590" width="230" height="28" rx="10" fill="#200b3d"/>
        <rect x="220" y="608" width="230" height="10" rx="0" fill="#200b3d"/>
        <text x="335" y="609" textAnchor="middle" fill="#c4b5fd" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">💳 Fact_Payments</text>
        <text x="235" y="630" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 date_sk, customer_sk</text>
        <text x="235" y="644" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 geo_sk</text>
        <text x="235" y="658" fill="#10b981" fontFamily="JetBrains Mono" fontSize="8">📊 amount, is_successful</text>
        <text x="235" y="672" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8">payment_method (deg dim)</text>
        <text x="235" y="686" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8">Grain: 1 per payment</text>
        <text x="235" y="700" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8">🔑 payment_fact_sk</text>
      </g>

      {/* ===== FACT_SHIPMENTS (bottom right) ===== */}
      <g>
        <rect x="650" y="590" width="230" height="120" rx="10" fill="#0f1629" stroke="#10b981" strokeWidth="1.5"/>
        <rect x="650" y="590" width="230" height="28" rx="10" fill="#052e1c"/>
        <rect x="650" y="608" width="230" height="10" rx="0" fill="#052e1c"/>
        <text x="765" y="609" textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="bold">🚚 Fact_Shipments</text>
        <text x="665" y="630" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 ship_date_sk, del_date_sk</text>
        <text x="665" y="644" fill="#3b82f6" fontFamily="JetBrains Mono" fontSize="8">🔗 customer_sk, geo_sk</text>
        <text x="665" y="658" fill="#10b981" fontFamily="JetBrains Mono" fontSize="8">📊 ship_cost, delivery_days</text>
        <text x="665" y="672" fill="#10b981" fontFamily="JetBrains Mono" fontSize="8">📊 is_on_time</text>
        <text x="665" y="686" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8">carrier, tracking_no (deg dim)</text>
        <text x="665" y="700" fill="#64748b" fontFamily="JetBrains Mono" fontSize="8">Grain: 1 per shipment</text>
      </g>

      {/* Legend */}
      <rect x="380" y="752" width="340" height="36" rx="6" fill="#0f1629" stroke="#1e2d52" strokeWidth="1"/>
      <line x1="395" y1="770" x2="420" y2="770" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3"/>
      <text x="428" y="773" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9">FK Relationship</text>
      <rect x="520" y="763" width="10" height="10" rx="2" fill="#f59e0b" opacity="0.5"/>
      <text x="536" y="773" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9">Fact Table</text>
      <rect x="610" y="763" width="10" height="10" rx="2" fill="#06b6d4" opacity="0.5"/>
      <text x="626" y="773" fill="#94a3b8" fontFamily="JetBrains Mono" fontSize="9">Dim Table</text>
    </svg>
  </div>
    </div>
  );
}

export default Schema;
