import { useState } from 'react'
 
function ForgotPassword({ onCheckEmail, onReset, onLogin, onBack }) {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
 
  function handleEmail(e) {
    e.preventDefault()
 
    if (onCheckEmail(email)) {
      setError('')
      setStep(2)
    } else {
      setError('No account found with this email.')
    }
  }
 
  function handleReset(e) {
    e.preventDefault()
 
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
 
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match!')
      return
    }
 
    onReset(email, newPassword)
    setError('')
    setStep(3)
  }
 
  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Reset Password</h2>
 
        {error && <div className="error-msg">{error}</div>}
 
        {step === 1 && (
          <>
            <p>Enter your registered email address.</p>
 
            <form onSubmit={handleEmail}>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
 
              <button type="submit">Continue</button>
            </form>
          </>
        )}
 
        {step === 2 && (
          <>
            <p>Choose a new password for {email}</p>
 
            <form onSubmit={handleReset}>
              <label>New Password</label>
              <input
                type="password"
                placeholder="At least 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
 
              <label>Confirm New Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
 
              <button type="submit">Update Password</button>
            </form>
          </>
        )}
 
        {step === 3 && (
          <>
            <div className="success-msg">
              ✅ Your password has been updated successfully.
            </div>
 
            <button className="full-btn" onClick={onLogin}>
              Go to Login
            </button>
          </>
        )}
 
        <p>
          <span className="auth-link" onClick={onBack}>
            ← Back to Home
          </span>
        </p>
      </div>
    </div>
  )
}
 
export default ForgotPassword
 