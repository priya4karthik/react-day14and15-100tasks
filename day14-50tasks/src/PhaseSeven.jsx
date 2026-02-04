import React, { useState, useEffect, useRef } from 'react';

const PhaseSeven = () => {
  // --- STATE MANAGEMENT ---
  const [isOpen, setIsOpen] = useState(false); // Task 61 (Dropdown Logic)
  const [selectedId, setSelectedId] = useState(null); // Task 68 & 69 (Selection)
  const dropdownRef = useRef(null); // Task 62 (Click Outside)

  // Task 66: Array Data
  const courseData = [
    { id: 101, title: "Full Stack Dev", duration: "6 Months", level: "Advanced" },
    { id: 102, title: "UI/UX Design", duration: "3 Months", level: "Intermediate" },
    { id: 103, title: "Cloud Ops", duration: "4 Months", level: "Expert" }
  ];

  // --- TASK 62: CLOSE ON OUTSIDE CLICK ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- TASK 68 & 69: SELECTION LOGIC ---
  const handleSelect = (id) => {
    // If id matches current, set to null (Unselect - T69), else select new (T68)
    setSelectedId(prev => (prev === id ? null : id));
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', position: 'relative' }}>
      <h2 style={{ borderBottom: '2px solid #6366f1', paddingBottom: '10px' }}>
        Phase 7: Dropdowns & Cards (61-70)
      </h2>

      {/* TASK 61 - 64: DROPDOWN MENU */}
      <div style={{ marginBottom: '40px', position: 'relative', zIndex: 1001 }} ref={dropdownRef}>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          style={dropBtn}
        >
          {/* TASK 64: Different icons based on state */}
          {isOpen ? '📂' : '📁'} 
          <span style={{ margin: '0 10px' }}>Task 61: Options Menu</span>
          {/* TASK 63: Toggle arrow direction */}
          <span>{isOpen ? '▲' : '▼'}</span>
        </button>

        {isOpen && (
          <div style={menuStyle}>
            <div style={menuItem}>Profile Settings</div>
            <div style={menuItem}>Billing History</div>
            <div style={menuItem}>Logout</div>
          </div>
        )}
      </div>

      {/* TASK 66 - 70: CARD LIST */}
      <div style={gridContainer}>
        {courseData.map((item) => (
          <div 
            key={item.id}
            onClick={() => handleSelect(item.id)}
            className="card-hover-effect" // Task 67: Hover Highlight
            style={cardStyle(selectedId === item.id)}
          >
            <h4>{item.title}</h4>
            
            {/* TASK 70: Show selected details */}
            {selectedId === item.id ? (
              <div style={detailBox}>
                <p><strong>Duration:</strong> {item.duration}</p>
                <p><strong>Level:</strong> {item.level}</p>
              </div>
            ) : (
              <p style={{ fontSize: '12px', color: '#64748b' }}>Click to see details</p>
            )}
          </div>
        ))}
      </div>

      {/* TASK 65: OVERLAY / DISABLE BACKGROUND */}
      {isOpen && <div style={overlayStyle} />}

      {/* CSS for Task 67 */}
      <style>{`
        .card-hover-effect { transition: 0.3s; cursor: pointer; }
        .card-hover-effect:hover { 
          border-color: #6366f1 !important; 
          background: #f8fafc;
          transform: translateY(-4px);
        }
      `}</style>
    </div>
  );
};

// --- STYLES ---
const dropBtn = { padding: '12px 20px', display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const menuStyle = { position: 'absolute', top: '100%', left: 0, width: '220px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', marginTop: '8px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', overflow: 'hidden' };
const menuItem = { padding: '12px 16px', borderBottom: '1px solid #f1f5f9', fontSize: '14px', cursor: 'pointer' };
const gridContainer = { display: 'flex', gap: '20px', flexWrap: 'wrap' };
const cardStyle = (isSelected) => ({
  flex: '1 1 200px', padding: '20px', borderRadius: '12px', border: isSelected ? '2px solid #6366f1' : '1px solid #e2e8f0',
  background: isSelected ? '#eef2ff' : '#fff', position: 'relative'
});
const detailBox = { marginTop: '15px', padding: '10px', background: '#fff', borderRadius: '6px', border: '1px solid #6366f1', fontSize: '13px' };
const overlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.05)', zIndex: 1000 };

export default PhaseSeven;