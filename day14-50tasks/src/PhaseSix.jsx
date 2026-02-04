import React, { useState, useEffect } from 'react';

const PhaseSix = () => {
  // --- STATE MANAGEMENT ---
  const [isSidebarOpen, setSidebarOpen] = useState(true); // Task 51
  const [activeItem, setActiveItem] = useState('Dashboard'); // Task 52
  const [isSubmenuOpen, setSubmenuOpen] = useState(false); // Task 53: Submenu state
  const [isHeaderVisible, setHeaderVisible] = useState(true); // Task 54
  const [showStickyFooter, setShowStickyFooter] = useState(false); // Task 55: Sticky footer state
  const [banner, setBanner] = useState({ show: false, text: "" }); // Task 56 & 57
  const [showTooltip, setShowTooltip] = useState(false); // Task 59 & 60

  // --- TASK 55: STICKY FOOTER VISIBILITY ON SCROLL ---
  useEffect(() => {
    const handleScroll = () => {
      // Shows footer only if user has scrolled down more than 200px
      if (window.scrollY > 200) {
        setShowStickyFooter(true);
      } else {
        setShowStickyFooter(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- HANDLERS ---
  const triggerBanner = () => {
    setBanner({ show: true, text: "Task 57: Auto-hiding in 3 seconds..." });
    setTimeout(() => setBanner({ show: false, text: "" }), 3000); // Task 57
  };

  return (
    <div style={{ display: 'flex', minHeight: '150vh', position: 'relative', background: '#f8fafc' }}>
      
      {/* TASK 51: COLLAPSIBLE SIDEBAR */}
      <aside style={{
        width: isSidebarOpen ? '220px' : '70px',
        background: '#0f172a',
        color: 'white',
        transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)} style={sideToggleBtn}>
          {isSidebarOpen ? 'COLLAPSE ◀' : '▶'}
        </button>

        <div style={{ padding: '10px' }}>
          {/* TASK 52: ACTIVE SIDEBAR ITEM */}
          <div 
            onClick={() => setActiveItem('Dashboard')}
            style={menuItemStyle(activeItem === 'Dashboard', isSidebarOpen)}
          >
            📊 {isSidebarOpen && 'Dashboard'}
          </div>

          {/* TASK 53: EXPAND/COLLAPSE SUBMENU */}
          <div 
            onClick={() => setSubmenuOpen(!isSubmenuOpen)} 
            style={menuItemStyle(false, isSidebarOpen)}
          >
            ⚙️ {isSidebarOpen && (
              <span style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                Settings <span>{isSubmenuOpen ? '▴' : '▾'}</span>
              </span>
            )}
          </div>
          
          {/* Submenu Content */}
          {isSubmenuOpen && isSidebarOpen && (
            <div style={submenuContainer}>
              <div style={submenuItem}>Profile Settings</div>
              <div style={submenuItem}>Privacy Policy</div>
            </div>
          )}
        </div>
      </aside>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* TASK 54: HEADER VISIBILITY TOGGLE */}
        {isHeaderVisible && (
          <header style={headerStyle}>
            <span style={{ fontWeight: 'bold' }}>Task 54: Interactive Header</span>
            <button onClick={() => setHeaderVisible(false)} style={btnDanger}>Hide Header</button>
          </header>
        )}

        <div style={{ padding: '40px' }}>
          {!isHeaderVisible && (
            <button onClick={() => setHeaderVisible(true)} style={btnPrimary}>Show Header (Task 54)</button>
          )}

          <div style={{ marginTop: '20px' }}>
            <button onClick={triggerBanner} style={btnPrimary}>Show Notification (Task 56)</button>
          </div>

          <div style={{ marginTop: '50px' }}>
            <p>Scroll down to see the <strong>Sticky Footer (Task 55)</strong> appear!</p>
            {/* TASK 59 & 60: TOOLTIP */}
            <div style={{ display: 'inline-block', position: 'relative', marginTop: '20px' }}>
              <span 
                style={tooltipTrigger}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                ⓘ Hover for Task 59 Tooltip
              </span>
              {showTooltip && <div style={tooltipBox}>Task 60: Tooltip Hidden on Leave</div>}
            </div>
          </div>
        </div>

        {/* TASK 58: FLOATING ACTION BUTTON (FAB) */}
        <button 
          style={fabStyle} 
          onClick={() => alert("Task 58: FAB Clicked!")}
          title="Floating Action Button"
        >
          ＋
        </button>

        {/* TASK 55: STICKY FOOTER */}
        {showStickyFooter && (
          <footer style={stickyFooterStyle}>
            Task 55: Sticky Footer - Visible on Scroll
          </footer>
        )}

        {/* TASK 56 & 57: NOTIFICATION BANNER */}
        {banner.show && (
          <div style={bannerStyle}>
            {banner.text}
          </div>
        )}
      </main>
    </div>
  );
};

// --- STYLES ---
const sideToggleBtn = { width: '100%', padding: '15px', background: '#1e293b', color: '#3b82f6', border: 'none', cursor: 'pointer', fontWeight: 'bold' };
const menuItemStyle = (active, isOpen) => ({
  padding: '12px', marginBottom: '8px', borderRadius: '8px', cursor: 'pointer',
  background: active ? '#3b82f6' : 'transparent', display: 'flex', alignItems: 'center',
  whiteSpace: 'nowrap', transition: '0.2s'
});
const submenuContainer = { paddingLeft: '35px', marginBottom: '10px', borderLeft: '2px solid #334155', marginLeft: '20px' };
const submenuItem = { padding: '5px 0', fontSize: '13px', color: '#94a3b8', cursor: 'pointer' };

const headerStyle = { padding: '15px 30px', background: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const btnPrimary = { padding: '10px 20px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' };
const btnDanger = { padding: '6px 12px', background: '#fee2e2', color: '#ef4444', border: '1px solid #fecaca', borderRadius: '4px', cursor: 'pointer' };

const tooltipTrigger = { color: '#3b82f6', textDecoration: 'underline', cursor: 'help' };
const tooltipBox = { position: 'absolute', top: '-40px', left: '0', background: '#000', color: '#fff', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', zIndex: 1000 };

const bannerStyle = { position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)', background: '#10b981', color: 'white', padding: '15px 30px', borderRadius: '50px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', zIndex: 10000 };

const fabStyle = { position: 'fixed', bottom: '40px', right: '40px', width: '60px', height: '60px', borderRadius: '50%', background: '#ef4444', color: 'white', border: 'none', fontSize: '30px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)', zIndex: 999 };

const stickyFooterStyle = { position: 'fixed', bottom: 0, left: 0, right: 0, background: '#1e293b', color: '#fff', padding: '15px', textAlign: 'center', zIndex: 998, animation: 'slideUp 0.3s ease' };

export default PhaseSix;