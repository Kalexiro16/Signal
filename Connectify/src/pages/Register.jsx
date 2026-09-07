import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password || !username) {
      setError('Please fill in all fields');
      return;
    }

    const result = await register({ email, password, username, role: 0 });
    if (result.success) {
      navigate('/login');
    } else {
      setError(result.error || 'Failed to register');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Join Connectify</h2>
        <form onSubmit={handleSubmit}>
          {error && <div style={{color: 'var(--danger)', marginBottom: '12px', fontSize: '14px', textAlign: 'center'}}>{error}</div>}
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a username" 
            />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password" 
            />
          </div>
          <button type="submit" className="btn-primary">Register</button>
        </form>
        <Link to="/login" className="auth-link">Already have an account? Log in</Link>
      </div>
    </div>
  );
}
