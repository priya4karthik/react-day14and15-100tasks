import React, { useState, useEffect } from 'react';

const PhaseNine = () => {
  // --- STATE ---
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // Task 86
  const [isEmailBlurred, setIsEmailBlurred] = useState(false); // Task 84
  const [isSubmitted, setIsSubmitted] = useState(false); // Task 90
  const [successMsg, setSuccessMsg] = useState(false); // Task 88 & 89

  // --- TASK 87: PASSWORD STRENGTH LOGIC ---
  const getStrength = (pwd) => {
    if (pwd.length === 0) return { text: "", color: "transparent" };
    if (pwd.length < 6) return { text: "Weak", color: "#ef4444" };
    if (pwd.length < 10) return { text: "Medium", color: "#f59e0b" };
    return { text: "Strong", color: "#10b981" };
  };

  // --- TASK 89: AUTO-CLEAR SUCCESS MESSAGE ---
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg(true); // Task 88
    setIsSubmitted(true); // Task 90
  };

  const isFormValid = email.includes('@') && password.length >= 6;
  const strength = getStrength(password);

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Phase 9: Form Logic (81-90)</h2>

      <form onSubmit={handleSubmit} style={formStyle}>
        
        {/* TASK 81 & 82: EMAIL WITH FLOATING LABEL */}
        <div className="input-container">
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setIsEmailBlurred(true)} // Task 84
            disabled={isSubmitted} // Task 90
            placeholder=" " // Crucial for :placeholder-shown CSS
            className="floating-input"
            style={{ border: isEmailBlurred && !email.includes('@') ? '1px solid #ef4444' : '1px solid #cbd5e1' }}
          />
          <label className="floating-label">Task 81: Email Address</label>
          
          {/* TASK 83: HELPER TEXT */}
          {email && !isEmailBlurred && (
            <small style={helperText}>Task 83: We'll check this format...</small>
          )}

          {/* TASK 84: ERROR MESSAGE */}
          {isEmailBlurred && !email.includes('@') && (
            <small style={errorText}>Task 84: Invalid email format.</small>
          )}
        </div>

        {/* TASK 81, 86, 87: PASSWORD FIELD */}
        <div className="input-container">
          <div style={{ position: 'relative' }}>
            <input 
              type={showPassword ? "text" : "password"} // Task 86
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitted} // Task 90
              placeholder=" "
              className="floating-input"
              style={{ border: '1px solid #cbd5e1' }}
            />
            <label className="floating-label">Task 81: Password</label>
            
            {/* TASK 86: TOGGLE ICON */}
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              style={toggleIconStyle}
            >
              {showPassword ? "🔓" : "🔒"}
            </button>
          </div>
          
          {/* TASK 87: STRENGTH INDICATOR */}
          {password && (
            <div style={{ marginTop: '8px', fontSize: '12px', color: strength.color }}>
              <strong>Task 87:</strong> {strength.text}
            </div>
          )}
        </div>

        {/* TASK 85: DISABLED SUBMIT BUTTON */}
        <button 
          type="submit" 
          disabled={!isFormValid || isSubmitted} // Task 85
          style={submitBtnStyle(!isFormValid || isSubmitted)}
        >
          {isSubmitted ? "Task 90: Submitted" : "Task 85: Submit Form"}
        </button>

        {/* TASK 88 & 89: SUCCESS UI */}
        {successMsg && (
          <div style={successBox}>
            Task 88: Submit Success! <br/>
            <small>Task 89: Clearing in 4s</small>
          </div>
        )}
      </form>

      {/* STYLES TO FIX THE HIDING TEXT ISSUE */}
      <style>{`
        .input-container {
          position: relative;
          margin-bottom: 5px;
        }

        .floating-input {
          width: 100%;
          padding: 22px 14px 10px 14px; /* EXTRA TOP PADDING FOR TEXT VISIBILITY */
          font-size: 16px;
          border-radius: 8px;
          outline: none;
          background: white;
          color: #1e293b;
          transition: 0.2s;
          box-sizing: border-box;
        }

        .floating-label {
          position: absolute;
          left: 14px;
          top: 16px; /* Centered initially */
          color: #94a3b8;
          pointer-events: none;
          transition: 0.2s ease all;
          font-size: 16px;
        }

        /* Task 81 & 82: Move label UP when focused or typed */
        .floating-input:focus ~ .floating-label,
        .floating-input:not(:placeholder-shown) ~ .floating-label {
          top: 6px;
          left: 12px;
          font-size: 11px;
          color: #6366f1;
          font-weight: bold;
        }

        /* Task 82: Border Highlight */
        .floating-input:focus {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
      `}</style>
    </div>
  );
};

// --- STYLES ---
const containerStyle = { background: '#fff', padding: '40px', borderRadius: '16px', border: '1px solid #e2e8f0', maxWidth: '400px', margin: '20px auto' };
const headerStyle = { color: '#1e293b', marginBottom: '30px', textAlign: 'center' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '20px' };
const helperText = { display: 'block', marginTop: '4px', color: '#6366f1', fontSize: '11px' };
const errorText = { display: 'block', marginTop: '4px', color: '#ef4444', fontSize: '11px' };
const toggleIconStyle = { position: 'absolute', right: '12px', top: '16px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' };
const submitBtnStyle = (disabled) => ({
  padding: '14px', background: disabled ? '#f1f5f9' : '#6366f1', color: disabled ? '#94a3b8' : '#fff',
  border: 'none', borderRadius: '8px', cursor: disabled ? 'not-allowed' : 'pointer', fontWeight: 'bold'
});
const successBox = { marginTop: '20px', padding: '15px', background: '#dcfce7', color: '#166534', borderRadius: '8px', textAlign: 'center' };

export default PhaseNine;