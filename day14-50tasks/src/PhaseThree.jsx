import React, { useState } from 'react';

const PhaseThree = () => {
  // Initial Data Array
  const initialData = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape', 'Honeydew'];

  // --- STATE MANAGEMENT ---
  const [searchTerm, setSearchTerm] = useState(""); // Task 21: Search Query
  const [sortOrder, setSortOrder] = useState('asc'); // Task 22 & 23: Asc/Desc Sort
  const [selectedItems, setSelectedItems] = useState([]); // Task 26 & 27: Selection Array

  // --- TASK 21 & 24: SEARCH & FILTER LOGIC ---
  const filteredData = initialData
    .filter(item => item.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      // Task 22 & 23: Sorting Logic
      if (sortOrder === 'asc') return a.localeCompare(b);
      return b.localeCompare(a);
    });

  // --- TASK 27: TOGGLE SELECTION ---
  const handleToggle = (item) => {
    setSelectedItems(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  // --- TASK 25: RESET FILTERS ---
  const resetFilters = () => {
    setSearchTerm("");
    setSortOrder('asc');
    setSelectedItems([]);
  };

  return (
    <div style={containerStyle}>
      <h3 style={{ borderBottom: '2px solid #3b82f6', paddingBottom: '10px' }}>
        Phase 3: Data Filtering (Tasks 21–30)
      </h3>

      {/* TASK 21: SEARCH INPUT */}
      <div style={inputGroup}>
        <label><strong>Task 21: Search</strong></label>
        <input 
          type="text" 
          placeholder="Search items..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {/* TASK 22 & 23: SORT TOGGLE */}
        <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} style={btnStyle}>
          Task 22/23: Sort {sortOrder === 'asc' ? 'A-Z ↑' : 'Z-A ↓'}
        </button>

        {/* TASK 25: RESET ALL */}
        <button onClick={resetFilters} style={resetBtn}>
          Task 25: Reset All
        </button>
      </div>

      {/* TASK 24: FILTERED COUNT */}
      <p style={{ fontSize: '14px', color: '#64748b' }}>
        <strong>Task 24:</strong> {filteredData.length} items found matching your search.
      </p>

      {/* TASK 26: LIST GENERATION */}
      <div style={listContainer}>
        {filteredData.map(item => (
          <div key={item} style={itemRow}>
            {/* TASK 27: CHECKBOX TOGGLE */}
            <input 
              type="checkbox" 
              checked={selectedItems.includes(item)} 
              onChange={() => handleToggle(item)}
              style={{ cursor: 'pointer' }}
            />
            <span style={{ marginLeft: '10px' }}>{item}</span>
          </div>
        ))}
      </div>

      {/* FOOTER ACTIONS */}
      <div style={footerStyle}>
        {/* TASK 28: SELECTION COUNTER */}
        <p><strong>Task 28: Selected:</strong> {selectedItems.length} items</p>

        <div style={{ display: 'flex', gap: '10px' }}>
          {/* TASK 30: CLEAR SELECTION */}
          <button onClick={() => setSelectedItems([])} style={btnStyle}>
            Task 30: Clear All
          </button>

          {/* TASK 29: SUBMIT (DISABLED IF EMPTY) */}
          <button 
            disabled={selectedItems.length === 0}
            style={{ ...submitBtn, opacity: selectedItems.length === 0 ? 0.5 : 1 }}
            onClick={() => alert(`Submitted: ${selectedItems.join(', ')}`)}
          >
            Task 29: Submit Selected
          </button>
        </div>
      </div>
    </div>
  );
};

// --- STYLES (Fixed camelCase) ---
const containerStyle = { background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '15px' };
const inputStyle = { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' };
const btnStyle = { padding: '8px 16px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' };
const resetBtn = { ...btnStyle, background: '#fee2e2', color: '#b91c1c', borderColor: '#fecaca' };
const listContainer = { border: '1px solid #f1f5f9', borderRadius: '8px', padding: '10px', maxHeight: '200px', overflowY: 'auto', background: '#f8fafc' };
const itemRow = { display: 'flex', alignItems: 'center', padding: '8px', borderBottom: '1px solid #f1f5f9' };
const footerStyle = { marginTop: '20px', paddingTop: '15px', borderTop: '2px solid #f1f5f9' };
const submitBtn = { padding: '10px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' };

export default PhaseThree;