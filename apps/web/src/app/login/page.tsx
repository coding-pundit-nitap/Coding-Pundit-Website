import Link from 'next/link';
import './login.css';

export default function LoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="club-logo">
          <div className="logo-circle">N</div>
        </div>

        <h1>NIT AP Coding Club</h1>

        <p className="auth-subtitle">Login to your Coding Club account</p>

        <form>
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input id="email" type="email" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input id="password" type="password" placeholder="Enter your password" required />
          </div>

          <div className="forgot-password">
            <Link href="#">Forgot Password?</Link>
          </div>

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <p className="switch-text">
          Don&apos;t have an account? <Link href="/signup">Create Account</Link>
        </p>
      </div>
    </div>
  );
}
