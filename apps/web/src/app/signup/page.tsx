import Link from 'next/link';
import './signup.css';

export default function SignupPage() {
  return (
    <div className="auth-page">
      <div className="auth-card signup-card">
        <div className="club-logo">
          <div className="logo-circle">N</div>
        </div>

        <h1>NIT AP Coding Club</h1>

        <p className="auth-subtitle">Create your Coding Club account</p>

        <form>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>

            <input id="name" type="text" placeholder="Enter your full name" required />
          </div>

          <div className="form-group">
            <label htmlFor="roll">Roll Number</label>

            <input id="roll" type="text" placeholder="Enter your roll number" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input id="email" type="email" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label htmlFor="branch">Branch</label>

            <input id="branch" type="text" placeholder="Enter your branch" required />
          </div>

          <div className="form-group">
            <label htmlFor="year">Year</label>

            <select id="year" required>
              <option value="">Select your year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input id="password" type="password" placeholder="Create a password" required />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <p className="switch-text">
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
