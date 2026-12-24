import { useState } from 'react'
 
function Profile({ user, onUpdate, onChangePassword }) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [phone, setPhone] = useState(user.phone)
  const [message, setMessage] = useState('')
 
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwordError, setPasswordError] = useState('')
 
  function handleSave(e) {
    e.preventDefault()
    onUpdate({ name: name.trim(), phone })
    setIsEditing(false)
    setMessage('Profile updated successfully!')
  }
 
  function handlePassword(e) {
    e.preventDefault()
 
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.')
      setPasswordMessage('')
      return
    }
 
    const result = onChangePassword(oldPassword, newPassword)
 
    if (result) {
      setPasswordError(result)
      setPasswordMessage('')
      return
    }
 
    setPasswordError('')
    setPasswordMessage('Password changed successfully!')
    setOldPassword('')
    setNewPassword('')
    setShowPasswordForm(false)
  }
 
  return (
    <div className="profile-container">
      <h2>My Profile</h2>
 
      <div className="profile-card">
        <h3>User Information</h3>
 
        {message && <div className="success-msg">{message}</div>}
 
        {isEditing ? (
          <form onSubmit={handleSave}>
            <label>Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
 
            <label>Email (cannot be changed)</label>
            <input value={user.email} disabled />
 
            <label>Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              title="Enter a 10 digit phone number"
              required
            />
 
            <button type="submit">Save Changes</button>
            <button type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </form>
        ) : (
          <>
            <p>
              <strong>Full Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
 
            <button
              onClick={() => {
                setName(user.name)
                setPhone(user.phone)
                setMessage('')
                setIsEditing(true)
              }}
            >
              Edit Profile
            </button>
          </>
        )}
      </div>
 
      <div className="profile-card">
        <h3>Password</h3>
 
        {passwordMessage && (
          <div className="success-msg">{passwordMessage}</div>
        )}
        {passwordError && <div className="error-msg">{passwordError}</div>}
 
        {showPasswordForm ? (
          <form onSubmit={handlePassword}>
            <label>Current Password</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
            />
 
            <label>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
 
            <button type="submit">Update Password</button>
            <button type="button" onClick={() => setShowPasswordForm(false)}>
              Cancel
            </button>
          </form>
        ) : (
          <button
            onClick={() => {
              setPasswordMessage('')
              setPasswordError('')
              setShowPasswordForm(true)
            }}
          >
            Change Password
          </button>
        )}
      </div>
    </div>
  )
}
 
export default Profile