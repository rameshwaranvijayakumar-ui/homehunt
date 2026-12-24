import { useState } from 'react'
 
function Login({ onLogin, onSignup, onForgot, onBack }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
 
  function handleSubmit(e) {
    e.preventDefault()
 
    const message = onLogin(email, password)
 
    if (message) {
      setError(message)
    }
  }
 
  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Welcome Back!</h2>
        <p>Login to your HomeHunt account</p>
 
        {error && <div className="error-msg">{error}</div>}
 
        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
 
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
 
          <p className="forgot-password" onClick={onForgot}>
            Forgot Password?
          </p>
 
          <button type="submit">Login</button>
        </form>
 
        <p>
          Don't have an account?{' '}
          <span className="auth-link" onClick={onSignup}>
            Sign Up
          </span>
        </p>
 
        <p>
          <span className="auth-link" onClick={onBack}>
            ← Back to Home
          </span>
        </p>
      </div>
    </div>
  )
}
 
export default Login