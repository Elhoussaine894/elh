
import { Link } from 'react-router';
import './LoginSignup.css';

function Signup() {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <h1>SIGN UP</h1>
        <p className="auth-subtitle">Become part of Our Blooms</p>

        <form className="auth-form">
          <div className="auth-field">
            <label htmlFor="signup-name">Full Name</label>
            <input
              id="signup-name"
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-phone">Phone Number (optional)</label>
            <input
              id="signup-phone"
              type="tel"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="Create a password"
              required
              minLength="8"
            />
          </div>

          <button type="submit" className="auth-button">
            CREATE ACCOUNT
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </main>
  );
}

export default Signup;