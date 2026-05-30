import React, { useState, useEffect } from 'react';
import Overview from './components/Overview.jsx';
import OltpSource from './components/OltpSource.jsx';
import Design from './components/Design.jsx';
import Layers from './components/Layers.jsx';
import Dims from './components/Dims.jsx';
import Facts from './components/Facts.jsx';
import Grain from './components/Grain.jsx';
import Schema from './components/Schema.jsx';
import Joins from './components/Joins.jsx';
import Scd from './components/Scd.jsx';
import Mapping from './components/Mapping.jsx';
import Etl from './components/Etl.jsx';
import QueryEngine from './components/QueryEngine.jsx';

const sectionsList = [
  { id: 'overview', label: '📖 Overview' },
  { id: 'oltp', label: '🗄️ OLTP Source' },
  { id: 'design', label: '🎯 OLAP Design' },
  { id: 'layers', label: '🏗️ Layers' },
  { id: 'dims', label: '📐 Dimensions' },
  { id: 'facts', label: '📊 Facts' },
  { id: 'grain', label: '🌾 Grain' },
  { id: 'schema', label: '🔗 Schema Diagram' },
  { id: 'joins', label: '🤝 Joins' },
  { id: 'scd', label: '🕐 SCD' },
  { id: 'mapping', label: '🗺️ Column Mapping' },
  { id: 'etl', label: '⚙️ ETL/ELT Flow' },
  { id: 'query', label: '🔍 Query Engine' }
];

function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (id) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="hero">
        <div className="section-label">Complete Learning Guide</div>
        <h1>OLAP Data Modelling — End to End</h1>
        <p>Retail & E-Commerce Domain · 10 OLTP Source Tables · Star Schema · ETL/ELT Pipeline · Interactive SQL Query Engine</p>
        <div className="badges">
          <span className="badge badge-oltp">🟠 OLTP Source</span>
          <span className="badge badge-bronze">🟤 Bronze Layer</span>
          <span className="badge badge-silver">⚪ Silver Layer</span>
          <span className="badge badge-gold">🟡 Gold Layer (OLAP)</span>
        </div>
      </div>

      <nav className="nav">
        {sectionsList.map(s => (
          <button
            key={s.id}
            className={`nav-btn ${activeSection === s.id ? 'active' : ''}`}
            onClick={() => handleNavigate(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      <main>
        {activeSection === 'overview' && <Overview setActiveSection={handleNavigate} />}
        {activeSection === 'oltp' && <OltpSource setActiveSection={handleNavigate} />}
        {activeSection === 'design' && <Design setActiveSection={handleNavigate} />}
        {activeSection === 'layers' && <Layers setActiveSection={handleNavigate} />}
        {activeSection === 'dims' && <Dims setActiveSection={handleNavigate} />}
        {activeSection === 'facts' && <Facts setActiveSection={handleNavigate} />}
        {activeSection === 'grain' && <Grain setActiveSection={handleNavigate} />}
        {activeSection === 'schema' && <Schema setActiveSection={handleNavigate} />}
        {activeSection === 'joins' && <Joins setActiveSection={handleNavigate} />}
        {activeSection === 'scd' && <Scd setActiveSection={handleNavigate} />}
        {activeSection === 'mapping' && <Mapping setActiveSection={handleNavigate} />}
        {activeSection === 'etl' && <Etl setActiveSection={handleNavigate} />}
        {activeSection === 'query' && <QueryEngine setActiveSection={handleNavigate} />}
      </main>

      {showScrollTop && (
        <button
          className="scrolltop"
          style={{ display: 'flex' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}
    </>
  );
}

export default App;
