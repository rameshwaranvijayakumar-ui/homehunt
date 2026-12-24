import { useState } from 'react'
import useLocalStorage from './useLocalStorage'
import { baseProperties } from './data'
import Login from './Login'
import Signup from './Signup'
import ForgotPassword from './ForgotPassword'
import Dashboard from './Dashboard'
import PropertyDetails from './PropertyDetails'
import { About, Faq, Contact } from './HomeSections'
import './App.css'
 
function App() {
  // Which page is showing: home | login | signup | forgot | dashboard | details
  const [view, setView] = useState('home')
  const [selectedId, setSelectedId] = useState(null)
  const [pendingId, setPendingId] = useState(null)
 
  // Data saved in the browser
  const [users, setUsers] = useLocalStorage('homehunt-users', [])
  const [sessionEmail, setSessionEmail] = useLocalStorage('homehunt-session', null)
  const [listings, setListings] = useLocalStorage('homehunt-listings', [])
  const [savedIds, setSavedIds] = useLocalStorage('homehunt-saved-ids', [])
  const [bookings, setBookings] = useLocalStorage('homehunt-bookings', [])
 
  // Search and filters
  const [locationSearch, setLocationSearch] = useState('')
  const [typeSearch, setTypeSearch] = useState('All')
  const [minRent, setMinRent] = useState('')
  const [maxRent, setMaxRent] = useState('')
  const [bedroomFilter, setBedroomFilter] = useState('All')
  const [sortBy, setSortBy] = useState('default')
 
  const currentUser = users.find((u) => u.email === sessionEmail) || null
  const isLoggedIn = currentUser !== null
 
  const properties = [...baseProperties, ...listings]
  const savedProperties = properties.filter((p) => savedIds.includes(p.id))
  const selectedProperty = properties.find((p) => p.id === selectedId) || null
 
  const filteredProperties = properties
    .filter((property) => {
      const locationMatch = property.location
        .toLowerCase()
        .includes(locationSearch.toLowerCase())
 
      const typeMatch = typeSearch === 'All' || property.type === typeSearch
 
      const bedroomMatch =
        bedroomFilter === 'All' ||
        (bedroomFilter === '4'
          ? property.bedrooms >= 4
          : property.bedrooms === Number(bedroomFilter))
 
      const minMatch = minRent === '' || property.rent >= Number(minRent)
      const maxMatch = maxRent === '' || property.rent <= Number(maxRent)
 
      return (
        locationMatch && typeMatch && bedroomMatch && minMatch && maxMatch
      )
    })
    .sort((a, b) => {
      if (sortBy === 'low') return a.rent - b.rent
      if (sortBy === 'high') return b.rent - a.rent
      return 0
    })
 
  function clearFilters() {
    setLocationSearch('')
    setTypeSearch('All')
    setMinRent('')
    setMaxRent('')
    setBedroomFilter('All')
    setSortBy('default')
  }
 
  // ---------- Account functions ----------
 
  function registerUser(newUser) {
    const email = newUser.email.trim().toLowerCase()
 
    if (users.some((u) => u.email === email)) {
      return 'This email is already registered. Please login.'
    }
 
    setUsers([...users, { ...newUser, email }])
    return ''
  }
 
  function loginUser(emailInput, password) {
    const email = emailInput.trim().toLowerCase()
 
    if (users.length === 0) {
      return 'No accounts found. Please Sign Up first.'
    }
 
    const user = users.find((u) => u.email === email && u.password === password)
 
    if (!user) {
      return 'Invalid email or password.'
    }
 
    setSessionEmail(user.email)
 
    if (pendingId !== null) {
      setSelectedId(pendingId)
      setPendingId(null)
      setView('details')
    } else {
      setView('dashboard')
    }
 
    return ''
  }
 
  function logout() {
    setSessionEmail(null)
    setPendingId(null)
    setView('home')
  }
 
  function updateUser(fields) {
    setUsers(
      users.map((u) => (u.email === sessionEmail ? { ...u, ...fields } : u))
    )
  }
 
  function changePassword(oldPassword, newPassword) {
    if (currentUser.password !== oldPassword) {
      return 'Current password is incorrect.'
    }
 
    updateUser({ password: newPassword })
    return ''
  }
 
  function emailExists(emailInput) {
    const email = emailInput.trim().toLowerCase()
    return users.some((u) => u.email === email)
  }
 
  function resetPassword(emailInput, newPassword) {
    const email = emailInput.trim().toLowerCase()
    setUsers(
      users.map((u) => (u.email === email ? { ...u, password: newPassword } : u))
    )
  }
 
  // ---------- Property functions ----------
 
  function toggleSave(property) {
    setSavedIds((previous) =>
      previous.includes(property.id)
        ? previous.filter((id) => id !== property.id)
        : [...previous, property.id]
    )
  }
 
  function addBooking(property, type, visitDate = '') {
    if (
      type === 'Booking' &&
      bookings.some((b) => b.propertyId === property.id && b.type === 'Booking')
    ) {
      alert('You have already booked ' + property.name)
      return false
    }
 
    setBookings((previous) => [
      ...previous,
      {
        id: Date.now(),
        propertyId: property.id,
        property: property.name,
        location: property.location,
        rent: property.rent,
        type,
        visitDate,
        status: 'Pending'
      }
    ])
    return true
  }
 
  function cancelBooking(id) {
    setBookings((previous) => previous.filter((b) => b.id !== id))
  }
 
  function addListing(listing) {
    setListings((previous) => [...previous, listing])
  }
 
  function deleteListing(id) {
    setListings((previous) => previous.filter((l) => l.id !== id))
    setSavedIds((previous) => previous.filter((savedId) => savedId !== id))
  }
 
  function openDetails(property) {
    setSelectedId(property.id)
    setView('details')
  }
 
  // ---------- Pages ----------
 
  if (view === 'dashboard' && currentUser) {
    return (
      <Dashboard
        user={currentUser}
        onUpdateUser={updateUser}
        onChangePassword={changePassword}
        savedProperties={savedProperties}
        onRemoveSaved={toggleSave}
        bookings={bookings}
        onCancelBooking={cancelBooking}
        listings={listings.filter((l) => l.owner === currentUser.email)}
        onAddListing={addListing}
        onDeleteListing={deleteListing}
        onGoHome={() => setView('home')}
        onLogout={logout}
      />
    )
  }
 
  if (view === 'login') {
    return (
      <Login
        onLogin={loginUser}
        onSignup={() => setView('signup')}
        onForgot={() => setView('forgot')}
        onBack={() => {
          setPendingId(null)
          setView('home')
        }}
      />
    )
  }
 
  if (view === 'signup') {
    return (
      <Signup
        onRegister={registerUser}
        onLogin={() => setView('login')}
        onBack={() => setView('home')}
      />
    )
  }
 
  if (view === 'forgot') {
    return (
      <ForgotPassword
        onCheckEmail={emailExists}
        onReset={resetPassword}
        onLogin={() => setView('login')}
        onBack={() => setView('home')}
      />
    )
  }
 
  if (view === 'details' && selectedProperty) {
    return (
      <PropertyDetails
        property={selectedProperty}
        isSaved={savedIds.includes(selectedProperty.id)}
        isLoggedIn={isLoggedIn}
        onBack={() => setView('home')}
        onGoHome={() => setView('home')}
        onToggleSave={() => toggleSave(selectedProperty)}
        onBook={() => {
          if (addBooking(selectedProperty, 'Booking')) {
            alert('Booking request sent for ' + selectedProperty.name)
            setView('home')
          }
        }}
        onVisit={(visit) =>
          addBooking(selectedProperty, 'Site Visit', visit.date)
        }
        onLogin={() => {
          setPendingId(selectedProperty.id)
          setView('login')
        }}
      />
    )
  }
 
  // ---------- Home page ----------
 
  return (
    <div className="app">
      <header className="navbar">
        <h2 className="logo">
          Home<span>Hunt</span>
        </h2>
 
        <nav>
          <a href="#home">Home</a>
          <a href="#properties">Properties</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
 
          {isLoggedIn ? (
            <>
              <span className="nav-user">Hi, {currentUser.name.split(' ')[0]}</span>
              <button onClick={() => setView('dashboard')}>My Dashboard</button>
              <button className="logout-btn" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setView('login')}>Login</button>
              <button onClick={() => setView('signup')}>Sign Up</button>
            </>
          )}
        </nav>
      </header>
 
      <section className="hero" id="home">
        <h1>Find Your Perfect Rental Home</h1>
        <p>Discover comfortable homes at affordable prices.</p>
 
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter location (Chennai, Coimbatore...)"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
          />
 
          <select
            value={typeSearch}
            onChange={(e) => setTypeSearch(e.target.value)}
          >
            <option value="All">All Property Types</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
          </select>
        </div>
 
        <div className="search-box filter-row">
          <input
            type="number"
            min="0"
            placeholder="Min rent (₹)"
            value={minRent}
            onChange={(e) => setMinRent(e.target.value)}
          />
 
          <input
            type="number"
            min="0"
            placeholder="Max rent (₹)"
            value={maxRent}
            onChange={(e) => setMaxRent(e.target.value)}
          />
 
          <select
            value={bedroomFilter}
            onChange={(e) => setBedroomFilter(e.target.value)}
          >
            <option value="All">All Bedrooms</option>
            <option value="1">1 BHK</option>
            <option value="2">2 BHK</option>
            <option value="3">3 BHK</option>
            <option value="4">4+ BHK</option>
          </select>
 
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="low">Rent: Low to High</option>
            <option value="high">Rent: High to Low</option>
          </select>
        </div>
 
        <button className="clear-btn" onClick={clearFilters}>
          Clear Filters
        </button>
      </section>
 
      <section className="properties" id="properties">
        <h2>Available Properties</h2>
        <p className="result-count">
          {filteredProperties.length} properties found
        </p>
 
        <div className="property-list">
          {filteredProperties.length === 0 ? (
            <p>No properties found.</p>
          ) : (
            filteredProperties.map((property) => {
              const isSaved = savedIds.includes(property.id)
 
              return (
                <div className="property-card" key={property.id}>
                  <img src={property.image} alt={property.name} />
 
                  <h3>{property.name}</h3>
                  <p>Location: {property.location}</p>
                  <p>Type: {property.type}</p>
                  <p>Bedrooms: {property.bedrooms}</p>
                  <h4>₹{property.rent} / month</h4>
 
                  <button onClick={() => openDetails(property)}>
                    View Details
                  </button>
 
                  <button onClick={() => toggleSave(property)}>
                    {isSaved ? '❤️ Saved' : '♡ Save Property'}
                  </button>
                </div>
              )
            })
          )}
        </div>
      </section>
 
      <About />
      <Faq />
      <Contact />
 
      <footer className="footer">
        <p>© 2026 HomeHunt. All rights reserved.</p>
      </footer>
    </div>
  )
}
 
export default App
 