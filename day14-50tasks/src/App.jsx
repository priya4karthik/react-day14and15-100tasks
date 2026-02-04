// 
import React, { useState } from 'react';
// Importing our modular phase files
import PhaseOne from './PhaseOne';   // Tasks 1-10
import PhaseTwo from './PhaseTwo';   // Tasks 11-20
import PhaseThree from './PhaseThree'; // Tasks 21-30
import PhaseFour from './PhaseFour';
import PhaseFive from './PhaseFive';
import PhaseSix from './PhaseSix';
import PhaseSeven from './PhaseSeven';
import PhaseEight from './PhaseEight';
import PhaseNine from './PhaseNine';
import PhaseTen from './PhaseTen';
export default function App() {
  // Task 12 & 13: Using state to manage active navigation
  const [activePhase, setActivePhase] = useState(1);

  return (
    <div style={appContainer}>
      {/* GLOBAL NAVIGATION HEADER */}
      <nav style={navStyle}>
        <div style={logoStyle}>DevTask 100 <small style={{fontSize: '10px'}}>VITE</small></div>
        <div style={tabsContainer}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <button 
              key={num} 
              onClick={() => setActivePhase(num)}
              style={tabBtn(activePhase === num)}
            >
              {(num-1)*10 + 1}-{num*10}
            </button>
          ))}
        </div>
      </nav>

      {/* DYNAMIC CONTENT AREA */}
      <main style={mainContent}>
        {/* Only the active phase is rendered to prevent performance lag */}
        {activePhase === 1 && <PhaseOne />}
        {activePhase === 2 && <PhaseTwo />}
        {activePhase === 3 && <PhaseThree />}

        {/* Placeholder for future tasks */}
        {/* {activePhase > 3 && (
          <div style={pendingStyle}>
            <h2>Phase {activePhase} (Ready to Build)</h2>
            <p>Paste the Task { (activePhase-1)*10 + 1 } - { activePhase*10 } code here next!</p>
          </div>
        )} */}
        {activePhase ===4 && <PhaseFour/>}
        {activePhase ===5 && <PhaseFive/>}
        {activePhase ===6 && <PhaseSix/>}
        {
          activePhase ===7 && <PhaseSeven/>
        }
        {activePhase ===8 && <PhaseEight/>}
        {activePhase ===9 && <PhaseNine/>}
        {activePhase ===10 && <PhaseTen/>}
      </main>
    </div>
  );
}

// --- STYLES (Clean & Vite-Friendly) ---
const appContainer = {
  fontFamily: 'system-ui, -apple-system, sans-serif',
  background: '#f1f5f9',
  minHeight: '100vh',
  color: '#1e293b'
};

const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  background: '#fff',
  borderBottom: '1px solid #e2e8f0',
  position: 'sticky',
  top: 0,
  zIndex: 1000
};

const logoStyle = {
  fontWeight: '800',
  letterSpacing: '-0.5px',
  color: '#2563eb'
};

const tabsContainer = {
  display: 'flex',
  gap: '8px'
};

const tabBtn = (isActive) => ({
  padding: '8px 12px',
  cursor: 'pointer',
  border: 'none',
  borderRadius: '6px',
  background: isActive ? '#2563eb' : '#f8fafc',
  color: isActive ? '#fff' : '#64748b',
  fontWeight: '600',
  transition: 'all 0.2s ease',
  fontSize: '13px'
});

const mainContent = {
  padding: '2rem',
  maxWidth: '1200px',
  margin: '0 auto'
};

// const pendingStyle = {
//   textAlign: 'center',
//   padding: '100px',
//   background: '#fff',
//   borderRadius: '12px',
//   border: '2px dashed #cbd5e1',
//   color: '#94a3b8'
// };