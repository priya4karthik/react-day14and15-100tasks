import React, { useState, useEffect } from 'react';

// --- TASK 42: CARD COMPONENT ---
// Receives data via props from the parent
const UserCard = ({ user, onDelete, onSelect, isSelected }) => {
  return (
    <div 
      onClick={() => onSelect(user.id)} // Task 44: Select on click
      style={cardStyle(isSelected)}
    >
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: '0 0 5px 0' }}>{user.name}</h4>
        <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>{user.role}</p>
      </div>
      
      {/* TASK 43 & 45: DELETE WITH CONFIRMATION */}
      <button 
        onClick={(e) => {
          e.stopPropagation(); // Prevents selection when clicking delete
          onDelete(user.id);
        }} 
        style={deleteBtn}
      >
        Delete
      </button>
    </div>
  );
};

const PhaseFive = () => {
  // --- INITIAL DATA ---
  const initialUsers = [
    { id: 1, name: 'Alex Rivera', role: 'Developer' },
    { id: 2, name: 'Sarah Chen', role: 'Designer' },
    { id: 3, name: 'Jordan Smyth', role: 'Manager' },
  ];

  // --- STATE MANAGEMENT ---
  const [users, setUsers] = useState(() => {
    // TASK 47: Retrieve data from localStorage on reload
    const saved = localStorage.getItem('phase5_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });
  
  const [selectedId, setSelectedId] = useState(null); // Task 44
  const [searchTerm, setSearchTerm] = useState(""); // Task 50

  // --- TASK 46 & 48: LOCALSTORAGE PERSISTENCE ---
  useEffect(() => {
    // Task 48: Update stored data when state changes
    localStorage.setItem('phase5_users', JSON.stringify(users));
  }, [users]);

  // --- HANDLERS ---
  const handleDelete = (id) => {
    // TASK 45: Show confirmation message
    if (window.confirm("Task 45: Are you sure you want to delete this card?")) {
      // Task 43: Delete card from UI
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const handleClearStorage = () => {
    // TASK 49: Clear stored data using button
    localStorage.removeItem('phase5_users');
    setUsers(initialUsers);
    alert("Task 49: LocalStorage Cleared!");
  };

  // --- TASK 50: COMBINE LIST + SEARCH + FILTER ---
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Phase 5: Props & Storage (41-50)</h2>

      {/* SEARCH BAR (PART OF TASK 50) */}
      <input 
        type="text" 
        placeholder="Task 50: Search by name or role..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={searchInput}
      />

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={handleClearStorage} style={clearBtn}>
          Task 49: Reset & Clear Storage
        </button>
      </div>

      {/* TASK 41: RENDER CARDS FROM ARRAY OF OBJECTS */}
      <div style={listLayout}>
        {filteredUsers.map(user => (
          <UserCard 
            key={user.id} 
            user={user} 
            onDelete={handleDelete}
            onSelect={setSelectedId}
            isSelected={selectedId === user.id} // Task 44 logic
          />
        ))}
        {filteredUsers.length === 0 && <p>No items found.</p>}
      </div>

      <div style={footerStatus}>
        <small>Task 48: LocalStorage synced automatically.</small>
      </div>
    </div>
  );
};

// --- STYLES ---
const containerStyle = { background: '#fff', padding: '25px', borderRadius: '12px', border: '1px solid #e2e8f0' };
const headerStyle = { borderBottom: '2px solid #8b5cf6', paddingBottom: '10px', color: '#5b21b6', marginBottom: '20px' };
const searchInput = { width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' };
const listLayout = { display: 'flex', flexDirection: 'column', gap: '12px' };

const cardStyle = (selected) => ({
  display: 'flex', alignItems: 'center', padding: '15px', borderRadius: '10px', cursor: 'pointer', transition: '0.2s',
  border: selected ? '2px solid #8b5cf6' : '1px solid #e2e8f0', // Task 44
  background: selected ? '#f5f3ff' : '#fff',
  boxShadow: selected ? '0 4px 6px -1px rgba(139, 92, 246, 0.2)' : 'none'
});

const deleteBtn = { padding: '6px 12px', background: '#fee2e2', color: '#b91c1c', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' };
const clearBtn = { padding: '8px 16px', background: '#334155', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' };
const footerStatus = { marginTop: '20px', padding: '10px', background: '#f8fafc', borderRadius: '6px', textAlign: 'center' };

export default PhaseFive;