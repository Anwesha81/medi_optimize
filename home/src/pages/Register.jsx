import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Logo = () => (
  <div className="logo-block">
    <div className="logo-icon">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke="#2C5F8A" strokeWidth="1.8" />
        <rect x="12" y="7" width="4" height="14" rx="1.5" fill="#2C5F8A" />
        <rect x="7" y="12" width="14" height="4" rx="1.5" fill="#2C5F8A" />
      </svg>
    </div>
    <div className="logo-name">MediOptimise</div>
    <div className="logo-tagline">Find the right hospital, fast</div>
  </div>
);

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 10000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleSendOtp = async () => {
    if (!email || !phone || !name || !password) {
      alert("Please fill all fields");
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone })
      });
      if (response.ok) {
        setIsOtpSent(true);
        setShowToast(true);
      } else {
        alert("Failed to send OTP");
      }
    } catch (error) {
      alert("Backend connection error");
    }
  };

  const handleVerifyAndRegister = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, otp })
      });
      const data = await response.json();
      if (response.ok) {
        setShowSuccessModal(true);
        setTimeout(() => navigate('/'), 3000);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div className="page">
      {showToast && <div className="side-toast">OTP sent to your mail and phone!</div>}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="center-modal">
            <div className="success-icon">✓</div>
            <h2>Registration Successful!</h2>
            <p>Welcome to MediOptimise, {name}.</p>
          </div>
        </div>
      )}
      <div className="card">
        <Logo />
        <hr className="divider" />
        <h2 className="card-heading">Create account</h2>
        <div className="input-group">
          <label className="input-label">Full name</label>
          <input className="input-field" type="text" value={name} disabled={isOtpSent} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="input-group">
          <label className="input-label">Email address</label>
          <input className="input-field" type="email" value={email} disabled={isOtpSent} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="input-group">
          <label className="input-label">Phone Number</label>
          <input className="input-field" type="text" value={phone} disabled={isOtpSent} placeholder="10 digit number" onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div className="input-group">
          <label className="input-label">Password</label>
          <input className="input-field" type="password" value={password} disabled={isOtpSent} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {isOtpSent && (
          <div className="input-group">
            <label className="input-label">Enter OTP</label>
            <input className="input-field" type="text" value={otp} onChange={(e) => setOtp(e.target.value)} />
          </div>
        )}
        {!isOtpSent ? (
          <button className="btn-primary" onClick={handleSendOtp}>Send OTP</button>
        ) : (
          <button className="btn-primary" onClick={handleVerifyAndRegister}>Verify & Sign Up</button>
        )}
      </div>
    </div>
  );
}