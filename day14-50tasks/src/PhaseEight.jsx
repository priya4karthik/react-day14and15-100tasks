import React, { useState, useEffect } from 'react';

const PhaseEight = () => {
  // --- INITIAL DATA ---
  const initialItems = [
    { id: 1, name: "React Course", category: "Web" },
    { id: 2, name: "Python Basics", category: "Data" },
    { id: 3, name: "UI Design", category: "Design" },
    { id: 4, name: "Node.js API", category: "Web" },
  ];

  // --- STATE MANAGEMENT ---
  const [items, setItems] = useState(initialItems); 
  const [viewMode, setViewMode] = useState('card'); // Task 71: Card vs List View
  const [activeCategory, setActiveCategory] = useState('All'); // Task 74: Active category
  const [isLoading, setIsLoading] = useState(true); // Task 27: Loading state

  // --- TASK 28: SIMULATED LOADING DELAY ---
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // --- FILTERING LOGIC ---
  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  // --- HANDLERS ---
  const addItem = () => { // Task 79: Add item
    const newItem = { id: Date.now(), name: "New Workshop", category: "Web" };
    setItems([...items, newItem]);
  };

  const removeItem = (id) => { // Task 79: Remove item
    setItems(items.filter(item => item.id !== id));
  };

  const resetFilters = () => { // Task 75: Reset filter
    setActiveCategory('All');
  };

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Phase 8: List & View Control (71-80)</h2>

      {/* TASK 72: TOTAL COUNT DISPLAY */}
      <div style={statsRow}>
        <span><strong>Task 72: Total Items:</strong> {filteredItems.length}</span>
        <button onClick={() => setViewMode(viewMode === 'card' ? 'list' : 'card')} style={toggleBtn}>
          Task 71: Switch to {viewMode === 'card' ? 'List' : 'Card'} View
        </button>
      </div>

      {/* TASK 73 & 74: CATEGORY FILTERS */}
      <div style={filterBar}>
        {['All', 'Web', 'Data', 'Design'].map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={filterBtn(activeCategory === cat)} // Task 74: Highlight active
          >
            {cat}
          </button>
        ))}
        <button onClick={resetFilters} style={resetBtn}>Task 75: Reset</button>
        <button onClick={addItem} style={addBtn}>Task 79: + Add</button>
      </div>

      <hr style={{ margin: '20px 0', opacity: 0.2 }} />

      {/* TASK 77: PLACEHOLDER UI WHILE LOADING */}
      {isLoading ? (
        <div style={skeletonContainer}>
          {[1, 2, 3].map(i => <div key={i} style={skeletonPulse} />)}
          <p>Task 77: Loading Data...</p>
        </div>
      ) : (
        /* TASK 71 & 76: RENDER CONTENT */
        <div style={viewMode === 'card' ? gridLayout : listLayout}>
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <div key={item.id} style={itemBox} className="fade-in">
                <div>
                  <strong>{item.name}</strong>
                  <div style={tagStyle}>{item.category}</div>
                </div>
                {/* TASK 79: REMOVE ITEM */}
                <button onClick={() => removeItem(item.id)} style={removeBtn}>Delete</button>
              </div>
            ))
          ) : (
            /* TASK 76: NO RESULTS UI */
            <div style={noResultsStyle}>
              Task 76: No items found in "{activeCategory}" category.
            </div>
          )}
        </div>
      )}

      {/* TASK 80: ANIMATION CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .fade-in { animation: fadeIn 0.3s ease forwards; }
      `}</style>
    </div>
  );
};

// --- STYLES ---
const containerStyle = { background: '#fff', padding: '25px', borderRadius: '15px', border: '1px solid #e2e8f0' };
const headerStyle = { borderBottom: '2px solid #ec4899', paddingBottom: '10px', color: '#be185d' };
const statsRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' };
const filterBar = { display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' };

const toggleBtn = { padding: '8px 12px', background: '#f1f5f9', border: '1px solid #cbd5e1', cursor: 'pointer', borderRadius: '6px' };
const filterBtn = (active) => ({
  padding: '8px 16px', borderRadius: '20px', cursor: 'pointer',
  background: active ? '#ec4899' : '#fff', 
  color: active ? '#fff' : '#475569',
  border: active ? 'none' : '1px solid #cbd5e1', transition: '0.2s'
});

const resetBtn = { background: '#f8fafc', border: '1px dashed #cbd5e1', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer' };
const addBtn = { background: '#10b981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer' };
const removeBtn = { background: '#fee2e2', color: '#ef4444', border: 'none', fontSize: '12px', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' };

const gridLayout = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' };
const listLayout = { display: 'flex', flexDirection: 'column', gap: '10px' };
const itemBox = { padding: '15px', border: '1px solid #f1f5f9', borderRadius: '10px', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const tagStyle = { fontSize: '10px', background: '#e2e8f0', display: 'inline-block', padding: '2px 6px', borderRadius: '4px', marginTop: '5px' };

const noResultsStyle = { gridColumn: '1/-1', textAlign: 'center', padding: '40px', background: '#f8fafc', borderRadius: '10px', border: '1px dashed #cbd5e1' };

const skeletonContainer = { display: 'flex', flexDirection: 'column', gap: '10px' };
const skeletonPulse = { height: '50px', background: '#f1f5f9', borderRadius: '8px', animation: 'pulse 1.5s infinite ease-in-out' };

export default PhaseEight;