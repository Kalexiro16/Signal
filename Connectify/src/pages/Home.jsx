import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, Shield, Zap, Globe } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="landing-container">
      <nav className="landing-nav">
        <div className="logo">
          <MessageSquare size={28} color="var(--primary-color)" />
          <span>Connectify</span>
        </div>
        <div className="nav-links">
          {user ? (
            <Link to="/chat" className="btn-primary" style={{ textDecoration: 'none', padding: '8px 16px' }}>Open Web</Link>
          ) : (
            <>
              <Link to="/login" className="nav-link">Log In</Link>
              <Link to="/register" className="btn-primary" style={{ textDecoration: 'none', padding: '8px 16px' }}>Sign Up</Link>
            </>
          )}
        </div>
      </nav>

      <main className="landing-main">
        <div className="hero-section">
          <h1 className="hero-title">Simple. Secure. <br/> Reliable messaging.</h1>
          <p className="hero-subtitle">
            With Connectify, you'll get fast, simple, secure messaging for free, available all over the world.
          </p>
          <div className="hero-actions">
            {user ? (
              <Link to="/chat" className="btn-primary hero-btn">Go to Chat</Link>
            ) : (
              <Link to="/register" className="btn-primary hero-btn">Get Started</Link>
            )}
          </div>
        </div>

        <div className="features-section">
          <div className="feature-card">
            <Shield size={40} color="var(--primary-color)" className="feature-icon" />
            <h3>End-to-End Security</h3>
            <p>Your messages and calls are secured so only you and the person you're communicating with can read or listen to them.</p>
          </div>
          <div className="feature-card">
            <Zap size={40} color="var(--primary-color)" className="feature-icon" />
            <h3>Lightning Fast</h3>
            <p>Experience real-time messaging with no lag. Our optimized backend ensures your messages are delivered instantly.</p>
          </div>
          <div className="feature-card">
            <Globe size={40} color="var(--primary-color)" className="feature-icon" />
            <h3>Connect Anywhere</h3>
            <p>Stay in touch with friends and family anywhere in the world, with seamless synchronization across devices.</p>
          </div>
        </div>
      </main>
      
      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} Connectify. All rights reserved.</p>
      </footer>
    </div>
  );
}
