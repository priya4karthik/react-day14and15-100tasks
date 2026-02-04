import React, { useState, useEffect } from 'react';

const PhaseTen = () => {
  // --- STATE MANAGEMENT ---
  const [activeTab, setActiveTab] = useState('Overview'); // Task 91-93
  const [currentStep, setCurrentStep] = useState(2); // Task 94-95
  const [showPopup, setShowPopup] = useState(false); // Task 96-97
  const [status, setStatus] = useState('idle'); // Task 98-99 (idle, loading, success)
  const [isSidebarOpen, setSidebarOpen] = useState(true); // Task 100

  // --- TASK 98 & 99: ACTION SIMULATION ---
  const handleAction = () => {
    setStatus('loading'); // Task 98: Show spinner
    setTimeout(() => {
      setStatus('success'); // Task 99: Show success
      setShowPopup(false);
    }, 2000);
  };

  // --- TASK 100: RESET UI ---
  const resetAll = () => {
    setActiveTab('Overview');
    setCurrentStep(1);
    setStatus('idle');
    setSidebarOpen(true);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f1f5f9' }}>
      
      {/* TASK 100: COLLAPSIBLE SIDEBAR */}
      <aside style={sidebarStyle(isSidebarOpen)}>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)} style={sideToggle}>
          {isSidebarOpen ? '◀ Close' : '▶'}
        </button>
        {isSidebarOpen && (
          <div style={{ padding: '20px' }}>
            <h3>Menu</h3>
            <p onClick={resetAll} style={{ cursor: 'pointer', color: '#6366f1' }}>Reset UI (Task 100)</p>
          </div>
        )}
      </aside>

      <main style={{ flex: 1, padding: '40px' }}>
        <h2 style={{ marginBottom: '20px' }}>Final Phase (91-100)</h2>

        {/* TASK 91-93: TAB NAVIGATION */}
        <div style={tabContainer}>
          {['Overview', 'Settings', 'Analytics'].map((tab) => (
            <div 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={tabItem(activeTab === tab)} // Task 92: Highlight active
            >
              {tab}
            </div>
          ))}
        </div>
        <div style={contentBox}>
          {/* Task 93: Switch Content */}
          <strong>Task 93 Content:</strong> Currently viewing {activeTab}
        </div>

        {/* TASK 94-95: STEP INDICATOR */}
        <div style={stepWrapper}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={stepCircle(s <= currentStep)}> {/* Task 95: Highlight completed */}
                {s < currentStep ? '✓' : s}
              </div>
              {s < 3 && <div style={stepLine(s < currentStep)} />}
            </div>
          ))}
        </div>

        {/* TASK 96-99: ACTION FLOW */}
        <div style={{ marginTop: '40px' }}>
          {status === 'success' ? (
            <div style={successMessage}>Task 99: Action Successful! ✅</div>
          ) : (
            <button onClick={() => setShowPopup(true)} style={actionBtn}>
              Trigger Action (Task 96)
            </button>
          )}
        </div>

        {/* TASK 96 & 97: CONFIRMATION POPUP */}
        {showPopup && (
          <div style={overlay}>
            <div style={modal}>
              <h3>Task 96: Are you sure?</h3>
              <p>This action will perform a simulated task.</p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={() => setShowPopup(false)} style={cancelBtn}>
                  Task 97: Cancel
                </button>
                <button onClick={handleAction} style={confirmBtn}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TASK 98: LOADING SPINNER */}
        {status === 'loading' && (
          <div style={overlay}>
            <div className="spinner"></div>
            <style>{`
              .spinner {
                width: 50px; height: 50px; border: 5px solid #e2e8f0;
                border-top-color: #6366f1; border-radius: 50%;
                animation: spin 1s linear infinite;
              }
              @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
          </div>
        )}
      </main>
    </div>
  );
};

// --- STYLES ---
const sidebarStyle = (isOpen) => ({
  width: isOpen ? '240px' : '60px', background: '#1e293b', color: 'white', transition: '0.3s', position: 'relative'
});
const sideToggle = { width: '100%', padding: '15px', background: '#334155', border: 'none', color: 'white', cursor: 'pointer' };

const tabContainer = { display: 'flex', borderBottom: '2px solid #e2e8f0', gap: '20px' };
const tabItem = (isActive) => ({
  padding: '10px 20px', cursor: 'pointer', color: isActive ? '#6366f1' : '#64748b',
  borderBottom: isActive ? '3px solid #6366f1' : '3px solid transparent', fontWeight: 'bold'
});
const contentBox = { padding: '20px', background: 'white', borderRadius: '0 0 8px 8px', marginBottom: '40px' };

const stepWrapper = { display: 'flex', alignItems: 'center', marginBottom: '40px' };
const stepCircle = (isActive) => ({
  width: '35px', height: '35px', borderRadius: '50%', background: isActive ? '#10b981' : '#cbd5e1',
  color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold'
});
const stepLine = (isActive) => ({ width: '50px', height: '4px', background: isActive ? '#10b981' : '#cbd5e1' });

const actionBtn = { padding: '12px 24px', background: '#6366f1', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' };
const overlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 };
const modal = { background: 'white', padding: '30px', borderRadius: '12px', textAlign: 'center' };
const cancelBtn = { padding: '8px 16px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' };
const confirmBtn = { padding: '8px 16px', background: '#6366f1', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' };
const successMessage = { padding: '15px', background: '#dcfce7', color: '#166534', borderRadius: '8px', fontWeight: 'bold' };

export default PhaseTen;