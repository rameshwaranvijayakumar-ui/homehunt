import { useState } from 'react'
 
function Signup({ onRegister, onLogin, onBack }) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
 
  function handleSubmit(e) {
    e.preventDefault()
 
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
 
    if (password !== confirmPassword) {
      setError('Passwords do not match!')
      return
    }
 
    const message = onRegister({
      name: fullName.trim(),
      email,
      phone,
      password
    })
 
    if (message) {
      setError(message)
      return
    }
 
    alert('Account created! Please login.')
    onLogin()
  }
 
  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Create Account</h2>
        <p>Join HomeHunt today!</p>
 
        {error && <div className="error-msg">{error}</div>}
 
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
 
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
 
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="10 digit phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            title="Enter a 10 digit phone number"
            required
          />
 
          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
 
          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
 
          <button type="submit">Create Account</button>
        </form>
 
        <p>
          Already have an account?{' '}
          <span className="auth-link" onClick={onLogin}>
            Login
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
 
export default Signup