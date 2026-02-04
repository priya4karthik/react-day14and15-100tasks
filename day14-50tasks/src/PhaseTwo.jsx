import React, { useState, useEffect } from 'react';

const PhaseTwo = () => {
  // --- STATE MANAGEMENT ---
  const [viewMode, setViewMode] = useState('grid'); // Task 11: Toggle Grid/List
  const [items, setItems] = useState(['React', 'Vite', 'JavaScript']); // Task 16: Initial List
  const [newItem, setNewItem] = useState(""); // Task 16: Input State
  const [isScrolled, setIsScrolled] = useState(false); // Task 15: Scroll State
  const [showBackToTop, setShowBackToTop] = useState(false); // Task 14: Back to Top State

  // --- TASK 14 & 15: SCROLL LISTENERS ---
  useEffect(() => {
    const handleScroll = () => {
      // Task 14: Show button if scrolled > 300px
      setShowBackToTop(window.scrollY > 300);
      // Task 15: Change header styling if scrolled > 50px
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- CRUD OPERATIONS ---
  const addItem = () => {
    if (newItem.trim()) {
      setItems([...items, newItem]); // Task 16: Add item
      setNewItem("");
    }
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index)); // Task 17: Delete item
  };

  const editItem = (index) => {
    const val = prompt("Task 18: Edit Item Name", items[index]); // Task 18: Edit via Prompt
    if (val && val.trim() !== "") {
      const updated = [...items];
      updated[index] = val;
      setItems(updated);
    }
  };

  return (
    <div style={{ minHeight: '150vh', position: 'relative' }}>
      
      {/* TASK 15: STICKY HEADER WITH DYNAMIC STYLE */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100, padding: '15px', transition: '0.3s',
        backgroundColor: isScrolled ? '#2563eb' : '#fff',
        color: isScrolled ? '#fff' : '#000',
        boxShadow: isScrolled ? '0 4px 10px rgba(0,0,0,0.1)' : 'none',
        borderBottom: '1px solid #ddd'
      }}>
        <strong>Task 15: Sticky Header</strong> (Scroll down to see color change)
      </header>

      <div style={{ padding: '20px' }}>
        
        {/* TASK 11: VIEW TOGGLE */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}><strong>Task 11: View Toggle</strong></label>
          <button onClick={() => setViewMode('grid')} style={tabBtn(viewMode === 'grid')}>Grid View</button>
          <button onClick={() => setViewMode('list')} style={tabBtn(viewMode === 'list')}>List View</button>
        </div>

        {/* TASK 16: ADD ITEM */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Task 16: New item..." 
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            style={inputStyle}
          />
          <button onClick={addItem} style={addBtn}>Add Item</button>
        </div>

        {/* TASK 19: TOTAL COUNT */}
        <div style={{ marginBottom: '15px', fontWeight: 'bold' }}>
          Task 19: Total Items: {items.length}
        </div>

        {/* TASK 20: EMPTY STATE */}
        {items.length === 0 ? (
          <div style={emptyStyle}>Task 20: The list is empty.</div>
        ) : (
          /* TASK 11: CONDITIONAL LAYOUT */
          <div style={viewMode === 'grid' ? gridLayout : listLayout}>
            {items.map((item, index) => (
              <div key={index} style={cardStyle}>
                <span>{item}</span>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <button onClick={() => editItem(index)} style={editBtn}>T18: Edit</button>
                  <button onClick={() => removeItem(index)} style={delBtn}>T17: X</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* TASK 14: BACK TO TOP BUTTON */}
      {showBackToTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={topBtn}
        >
          T14: Top ↑
        </button>
      )}
    </div>
  );
};

// --- STYLES (Fixed camelCase) ---
const tabBtn = (active) => ({ padding: '8px 16px', cursor: 'pointer', background: active ? '#2563eb' : '#eee', color: active ? '#fff' : '#000', border: 'none', borderRadius: '4px', marginRight: '5px' });
const inputStyle = { padding: '10px', border: '1px solid #ccc', borderRadius: '4px', flex: 1 };
const addBtn = { padding: '10px 20px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' };
const emptyStyle = { padding: '20px', background: '#fee2e2', color: '#b91c1c', borderRadius: '8px', textAlign: 'center' };
const gridLayout = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '15px' };
const listLayout = { display: 'flex', flexDirection: 'column', gap: '10px' };
const cardStyle = { padding: '15px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' };
const editBtn = { padding: '4px 8px', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' };
const delBtn = { padding: '4px 8px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' };
const topBtn = { position: 'fixed', bottom: '30px', right: '30px', padding: '12px 18px', background: '#1e293b', color: '#fff', border: 'none', borderRadius: '50px', cursor: 'pointer', zIndex: 1000 };

export default PhaseTwo;