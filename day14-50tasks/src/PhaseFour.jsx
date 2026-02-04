import React, { useState } from 'react';

const PhaseFour = () => {
  // --- STATE MANAGEMENT ---
  // Task 31: Object-based state for multiple inputs
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '', 
    confirmPassword: '' 
  }); 

  // Task 32: State for tracking validation errors
  const [errors, setErrors] = useState({}); 

  // Task 36: State to toggle password visibility
  const [showPassword, setShowPassword] = useState(false); 

  // Task 39: Submission loading state
  const [isSubmitting, setIsSubmitting] = useState(false); 

  // Task 40: Submission success state
  const [isSuccess, setIsSuccess] = useState(false);

  // --- LOGIC FUNCTIONS ---

  // Task 33 & 35: Validation Logic
  const validateField = (name, value) => {
    let errorMsg = "";

    if (name === 'email') {
      // Task 33: Regex for Email Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) errorMsg = "Please enter a valid email address.";
    }

    if (name === 'password') {
      // Task 35: Password length validation (min 8)
      if (value.length < 8) errorMsg = "Password must be at least 8 characters.";
    }

    if (name === 'confirmPassword') {
      // Task 37: Confirm Password Match Logic
      if (value !== formData.password) errorMsg = "Passwords do not match.";
    }

    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Task 32: Real-time validation trigger
    validateField(name, value);
  };

  // Task 34: Password Strength Calculation
  const checkStrength = () => {
    const pass = formData.password;
    if (!pass) return { label: 'Empty', color: '#cbd5e1', width: '0%' };
    if (pass.length < 6) return { label: 'Weak', color: '#ef4444', width: '30%' };
    if (pass.length < 10) return { label: 'Medium', color: '#f59e0b', width: '60%' };
    return { label: 'Strong', color: '#10b981', width: '100%' };
  };

  // Task 38: Form Submission Logic
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if any errors exist or fields are empty
    const hasErrors = Object.values(errors).some(msg => msg !== "");
    const isComplete = formData.email && formData.password && formData.confirmPassword;

    if (!hasErrors && isComplete) {
      setIsSubmitting(true); // Task 39: Start Loading
      
      // Simulate API Call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true); // Task 40: Show Success
        setFormData({ email: '', password: '', confirmPassword: '' });
      }, 2000);
    }
  };

  const strength = checkStrength();

  return (
    <div style={cardStyle}>
      <h2 style={{ borderBottom: '2px solid #3b82f6', paddingBottom: '10px' }}>
        Phase 4: Forms & Security (31-40)
      </h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* TASK 31 & 33: Email Input with Validation */}
        <div>
          <label style={labelStyle}>Task 31/33: Email Address</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            style={inputStyle(errors.email)}
            placeholder="example@mail.com"
          />
          {errors.email && <span style={errorTextStyle}>{errors.email}</span>}
        </div>

        {/* TASK 35 & 36: Password Input with Toggle */}
        <div style={{ position: 'relative' }}>
          <label style={labelStyle}>Task 35/36: Password</label>
          <div style={{ position: 'relative' }}>
            <input 
              type={showPassword ? "text" : "password"} 
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              style={inputStyle(errors.password)}
              placeholder="Minimum 8 characters"
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              style={toggleButtonStyle}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          
          {/* TASK 34: Password Strength Meter */}
          <div style={meterBgStyle}>
            <div style={meterFillStyle(strength.color, strength.width)} />
          </div>
          <small>Strength: <strong>{strength.label}</strong></small>
          {errors.password && <div style={errorTextStyle}>{errors.password}</div>}
        </div>

        {/* TASK 37: Confirm Password */}
        <div>
          <label style={labelStyle}>Task 37: Confirm Password</label>
          <input 
            type="password" 
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            style={inputStyle(errors.confirmPassword)}
          />
          {errors.confirmPassword && <span style={errorTextStyle}>{errors.confirmPassword}</span>}
        </div>

        {/* TASK 38, 39, 40: Submit Actions */}
        <button 
          type="submit" 
          disabled={isSubmitting}
          style={submitButtonStyle(isSubmitting)}
        >
          {isSubmitting ? "Task 39: Processing..." : "Task 38: Create Account"}
        </button>

        {isSuccess && (
          <div style={successBoxStyle}>
            Task 40: Registration Successful! Your account is ready.
          </div>
        )}
      </form>
    </div>
  );
};

// --- STYLES ---
const cardStyle = { background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' };
const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' };
const inputStyle = (err) => ({ width: '100%', padding: '12px', borderRadius: '6px', border: err ? '2px solid #ef4444' : '1px solid #cbd5e1', boxSizing: 'border-box' });
const errorTextStyle = { color: '#ef4444', fontSize: '12px', marginTop: '5px' };
const toggleButtonStyle = { position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontWeight: 'bold' };
const meterBgStyle = { width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', marginTop: '10px', overflow: 'hidden' };
const meterFillStyle = (color, width) => ({ width, height: '100%', background: color, transition: 'width 0.3s ease' });
const successBoxStyle = { marginTop: '20px', padding: '15px', background: '#dcfce7', color: '#166534', borderRadius: '6px', textAlign: 'center', fontWeight: 'bold' };
const submitButtonStyle = (loading) => ({ padding: '15px', background: loading ? '#94a3b8' : '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold', fontSize: '16px', marginTop: '10px' });

export default PhaseFour;