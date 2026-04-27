import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Logo = () => (
  <div className="logo-block">
    <div className="logo-icon">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke="#2C5F8A" strokeWidth="1.8"/>
        <rect x="12" y="7" width="4" height="14" rx="1.5" fill="#2C5F8A"/>
        <rect x="7" y="12" width="14" height="4" rx="1.5" fill="#2C5F8A"/>
      </svg>
    </div>
    <div className="logo-name">MediOptimise</div>
    <div className="logo-tagline">Find the right hospital, fast</div>
  </div>
);

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLogin = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.trim(),
        password: password.trim()
      })
    });

    const data = await response.json();

    if (response.ok) {
      setIsSuccess(true);
      setShowModal(true);

      // optional: store logged-in user
      localStorage.setItem('user', JSON.stringify(data.user));
      setTimeout(() => {
          navigate("/dashboard");
      }, 1000); 

    } else {
      setIsSuccess(false);
      setShowModal(true);
    }

  } catch (error) {
    console.error("Login error:", error);
    setIsSuccess(false);
    setShowModal(true);
  }
};


  return (
    <div className="page">
      <div className="card">
        <Logo />
        <hr className="divider" />
        <h2 className="card-heading">Welcome back</h2>
        <p className="card-subtext">Sign in to discover hospitals near you</p>

        <div className="input-group">
          <label className="input-label">Email address</label>
          <input
            className="input-field"
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label className="input-label">Password</label>
          <input
            className="input-field"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={handleLogin}>
          Login
        </button>

        <p className="nav-link-row">
          New user?
          <button className="nav-link" onClick={() => navigate('/register')}>
            Register here
          </button>
        </p>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            {isSuccess ? (
              <>
                <h3 className="modal-title-success">Login Successful!</h3>
                <p>Welcome back! You have been authenticated.</p>
                <button className="btn-primary" onClick={() => navigate('/dashboard')}>
                  Go to Dashboard
                </button>
              </>
            ) : (
              <>
                <h3 className="modal-title-error">Access Denied</h3>
                <p>We couldn't find an account with those details.</p>
                <div className="modal-actions">
                  <button className="btn-secondary" onClick={() => setShowModal(false)}>
                    Try Again
                  </button>
                  <button className="btn-primary" onClick={() => navigate('/register')}>
                    Sign Up
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}