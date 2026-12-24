import { useState } from 'react'
import Profile from './Profile'
import Bookings from './Bookings'
import SavedProperties from './SavedProperties'
import MyListings from './MyListings'
 
function Dashboard({
  user,
  onUpdateUser,
  onChangePassword,
  savedProperties,
  onRemoveSaved,
  bookings,
  onCancelBooking,
  listings,
  onAddListing,
  onDeleteListing,
  onGoHome,
  onLogout
}) {
  const [page, setPage] = useState('dashboard')
 
  const pageButtons = (
    <div className="page-buttons">
      <button onClick={() => setPage('dashboard')}>
        ← Back to Dashboard
      </button>
      <button onClick={onGoHome}>🏠 Go to Home</button>
    </div>
  )
 
  return (
    <>
      <header className="navbar">
        <h2 className="logo">
          Home<span>Hunt</span>
        </h2>
 
        <div className="nav-buttons">
          <button onClick={onGoHome}>🏠 Go to Home</button>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>
 
      <div className="dashboard">
        {page === 'profile' && (
          <>
            {pageButtons}
            <Profile
              user={user}
              onUpdate={onUpdateUser}
              onChangePassword={onChangePassword}
            />
          </>
        )}
 
        {page === 'bookings' && (
          <>
            {pageButtons}
            <Bookings bookings={bookings} onCancel={onCancelBooking} />
          </>
        )}
 
        {page === 'saved' && (
          <>
            {pageButtons}
            <SavedProperties
              savedHomes={savedProperties}
              onRemove={onRemoveSaved}
            />
          </>
        )}
 
        {page === 'listings' && (
          <>
            {pageButtons}
            <MyListings
              listings={listings}
              ownerEmail={user.email}
              onAdd={onAddListing}
              onDelete={onDeleteListing}
            />
          </>
        )}
 
        {page === 'dashboard' && (
          <>
            <h1>Welcome, {user.name}!</h1>
            <p>Manage your rental activities here.</p>
 
            <div className="dashboard-cards">
              <div className="dashboard-card">
                <h3>My Profile</h3>
                <p>View and edit your personal details.</p>
                <button onClick={() => setPage('profile')}>
                  View Profile
                </button>
              </div>
 
              <div className="dashboard-card">
                <h3>My Bookings</h3>
                <p>View your property bookings.</p>
                <button onClick={() => setPage('bookings')}>
                  View Bookings ({bookings.length})
                </button>
              </div>
 
              <div className="dashboard-card">
                <h3>Saved Properties</h3>
                <p>View your favorite properties.</p>
                <button onClick={() => setPage('saved')}>
                  View Saved Properties ({savedProperties.length})
                </button>
              </div>
 
              <div className="dashboard-card">
                <h3>My Listings</h3>
                <p>Add and manage your own properties.</p>
                <button onClick={() => setPage('listings')}>
                  Manage Listings ({listings.length})
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
 
export default Dashboard
 
 