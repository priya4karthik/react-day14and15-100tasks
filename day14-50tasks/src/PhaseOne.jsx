import React, { useState } from 'react';

const PhaseOne = () => {
  // --- STATE ---
  const [sidebarOpen, setSidebarOpen] = useState(true); // Task 1
  const [activeMenu, setActiveMenu] = useState('Home'); // Task 2
  const [openDropdown, setOpenDropdown] = useState(null); // Task 3 & 4
  const [showTooltip, setShowTooltip] = useState(false); // Task 5
  const [boxMsg, setBoxMsg] = useState("Hover me!"); // Task 6
  const [openAccords, setOpenAccords] = useState([]); // Task 7
  const [isModalOpen, setIsModalOpen] = useState(false); // Task 8, 9, 10

  // --- HANDLERS ---
  const toggleAccordion = (id) => {
    setOpenAccords(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ display: 'flex', minHeight: '500px', border: '2px solid #cbd5e1', borderRadius: '12px', background: '#fff', overflow: 'hidden' }}>
      
      {/* TASK 1: Sidebar Toggle & TASK 2: Active Highlighting */}
      <aside style={{ 
        width: sidebarOpen ? '200px' : '0', 
        background: '#0f172a', transition: '0.3s ease', overflow: 'hidden', color: 'white' 
      }}>
        <div style={{ padding: '20px', whiteSpace: 'nowrap' }}>
          <h4 style={{ color: '#3b82f6' }}>Tasks 1 & 2</h4>
          {['Home', 'Profile', 'Settings'].map(m => (
            <div 
              key={m} 
              onClick={() => setActiveMenu(m)}
              style={{ 
                padding: '10px', cursor: 'pointer', borderRadius: '4px',
                background: activeMenu === m ? '#3b82f6' : 'transparent', // Task 2
                marginBottom: '5px'
              }}
            >
              {m}
            </div>
          ))}
        </div>
      </aside>

      <main style={{ flex: 1, padding: '25px', position: 'relative', background: '#f8fafc' }}>
        
        {/* HEADER AREA */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', alignItems: 'center' }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={btnStyle}>
            T1: Toggle Sidebar
          </button>

          {/* TASK 3 & 4: Dropdowns (Auto-close logic) */}
          <div style={{ position: 'relative' }}>
            <button onClick={() => setOpenDropdown(openDropdown === 'A' ? null : 'A')} style={btnStyle}>
              T3: Drop A ▾
            </button>
            {openDropdown === 'A' && <div style={dropStyle}>Task 3: Dropdown A Content</div>}
          </div>

          <div style={{ position: 'relative' }}>
            <button onClick={() => setOpenDropdown(openDropdown === 'B' ? null : 'B')} style={btnStyle}>
              T4: Drop B ▾
            </button>
            {openDropdown === 'B' && <div style={dropStyle}>Task 4: Auto-closes A</div>}
          </div>
        </div>

        {/* INTERACTION AREA */}
        <div style={{ display: 'flex', gap: '30px', marginBottom: '30px' }}>
          {/* TASK 5: Tooltip */}
          <div style={{ position: 'relative' }}>
            <button 
              onMouseEnter={() => setShowTooltip(true)} 
              onMouseLeave={() => setShowTooltip(false)}
              style={btnStyle}
            >
              T5: Tooltip Hover
            </button>
            {showTooltip && <div style={tooltipBox}>Task 5: I am a tooltip!</div>}
          </div>

          {/* TASK 6: Mouse Hover Message */}
          <div 
            onMouseEnter={() => setBoxMsg("Inside!")}
            onMouseLeave={() => setBoxMsg("Outside!")}
            style={hoverBox}
          >
            T6: {boxMsg}
          </div>
        </div>

        {/* TASK 7: Multi-Accordion */}
        <div style={{ maxWidth: '300px', marginBottom: '30px' }}>
          <label><strong>Task 7: Accordion</strong></label>
          {[1, 2].map(i => (
            <div key={i} style={{ border: '1px solid #ddd', marginBottom: '5px' }}>
              <div onClick={() => toggleAccordion(i)} style={{ padding: '8px', background: '#f1f5f9', cursor: 'pointer' }}>
                Section {i} {openAccords.includes(i) ? '−' : '+'}
              </div>
              {openAccords.includes(i) && <div style={{ padding: '10px', background: 'white' }}>Task 7 Content {i}</div>}
            </div>
          ))}
        </div>

        {/* TASK 8, 9, 10: Modal */}
        <button onClick={() => setIsModalOpen(true)} style={{ ...btnStyle, background: '#ef4444', color: 'white', border: 'none' }}>
          T8: Open Modal
        </button>

        {isModalOpen && (
          <div 
            onClick={() => setIsModalOpen(false)} // Task 9: Close on background click
            style={overlayStyle} // Task 10: Disables background
          >
            <div 
              onClick={(e) => e.stopPropagation()} // Prevents modal from closing when clicking inside
              style={modalContent}
            >
              <h3>Task 8: Modal Active</h3>
              <p>Task 10: Interaction with the dashboard behind this is disabled.</p>
              <button onClick={() => setIsModalOpen(false)} style={btnStyle}>T9: Close</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// --- STYLES (Fixed camelCase) ---
const btnStyle = { padding: '8px 16px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer', background: 'white' };
const dropStyle = { position: 'absolute', top: '110%', left: 0, background: 'white', border: '1px solid #ddd', padding: '10px', borderRadius: '8px', zIndex: 50, width: '150px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
const tooltipBox = { position: 'absolute', top: '-35px', left: '50%', transform: 'translateX(-50%)', background: '#1e293b', color: 'white', padding: '5px 10px', borderRadius: '4px', fontSize: '11px', whiteSpace: 'nowrap' };
const hoverBox = { width: '150px', height: '60px', border: '2px dashed #94a3b8', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' };
const overlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 };
const modalContent = { background: 'white', padding: '30px', borderRadius: '12px', textAlign: 'center', minWidth: '300px' };

export default PhaseOne;