import { useState, useEffect } from 'react'
 
function PropertyDetails({
  property,
  isSaved,
  isLoggedIn,
  onBack,
  onGoHome,
  onToggleSave,
  onBook,
  onVisit,
  onLogin
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [visitName, setVisitName] = useState('')
  const [visitPhone, setVisitPhone] = useState('')
  const [visitDate, setVisitDate] = useState('')
  const [visitMessage, setVisitMessage] = useState('')
  const [visitSent, setVisitSent] = useState(false)
 
  const today = new Date().toLocaleDateString('en-CA')
 
  const mapQuery = encodeURIComponent(property.location + ', India')
  const mapUrl = 'https://maps.google.com/maps?q=' + mapQuery + '&z=12&output=embed'
  const mapLink = 'https://www.google.com/maps/search/?api=1&query=' + mapQuery
 
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
 
  function handleVisitSubmit(e) {
    e.preventDefault()
 
    onVisit({
      name: visitName,
      phone: visitPhone,
      date: visitDate,
      message: visitMessage
    })
 
    setVisitSent(true)
    setVisitName('')
    setVisitPhone('')
    setVisitDate('')
    setVisitMessage('')
  }
 
  function showPrevious() {
    setActiveIndex(
      (activeIndex - 1 + property.images.length) % property.images.length
    )
  }
 
  function showNext() {
    setActiveIndex((activeIndex + 1) % property.images.length)
  }
 
  return (
    <>
      <header className="navbar">
        <h2 className="logo">
          Home<span>Hunt</span>
        </h2>
 
        <div className="nav-buttons">
          <button onClick={onGoHome}>🏠 Go to Home</button>
        </div>
      </header>
 
      <div className="details-page">
        <button onClick={onBack}>← Back to Properties</button>
 
        <div className="details-grid">
          <div className="gallery">
            <div className="gallery-main-wrap">
              <img
                className="gallery-main"
                src={property.images[activeIndex]}
                alt={property.name}
              />
 
              {property.images.length > 1 && (
                <>
                  <button className="gallery-arrow left" onClick={showPrevious}>
                    ‹
                  </button>
                  <button className="gallery-arrow right" onClick={showNext}>
                    ›
                  </button>
                </>
              )}
            </div>
 
            <div className="gallery-thumbs">
              {property.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={property.name + ' photo ' + (index + 1)}
                  className={index === activeIndex ? 'active' : ''}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
 
            <p className="photo-count">
              Photo {activeIndex + 1} of {property.images.length}
            </p>
 
            <div className="map-box">
              <h3>📍 Location</h3>
              <iframe
                title={'Map of ' + property.location}
                src={mapUrl}
                loading="lazy"
              />
              <a href={mapLink} target="_blank" rel="noreferrer">
                Open in Google Maps
              </a>
            </div>
          </div>
 
          <div className="details-info">
            <h1>{property.name}</h1>
            <p className="details-location">📍 {property.location}</p>
            <h2 className="details-rent">₹{property.rent} / month</h2>
 
            <p>
              <strong>Type:</strong> {property.type}
            </p>
            <p>
              <strong>Bedrooms:</strong> {property.bedrooms}
            </p>
 
            <h3>About this property</h3>
            <p>{property.description}</p>
 
            <h3>Amenities</h3>
            <div className="amenities">
              {property.amenities.length === 0 ? (
                <p>Not specified</p>
              ) : (
                property.amenities.map((item) => <span key={item}>{item}</span>)
              )}
            </div>
 
            <div className="details-actions">
              {isLoggedIn ? (
                <button onClick={onBook}>Book Now</button>
              ) : (
                <button onClick={onLogin}>Login to Book</button>
              )}
 
              <button onClick={onToggleSave}>
                {isSaved ? '❤️ Saved' : '♡ Save Property'}
              </button>
            </div>
 
            <div className="visit-form">
              <h3>Book a Site Visit / Contact Owner</h3>
 
              {visitSent && (
                <div className="success-msg">
                  ✅ Your visit request has been sent! The owner will contact
                  you soon. You can see it in Dashboard → My Bookings.
                </div>
              )}
 
              <form onSubmit={handleVisitSubmit}>
                <input
                  type="text"
                  placeholder="Your name"
                  value={visitName}
                  onChange={(e) => setVisitName(e.target.value)}
                  required
                />
 
                <input
                  type="tel"
                  placeholder="Phone number (10 digits)"
                  value={visitPhone}
                  onChange={(e) => setVisitPhone(e.target.value)}
                  pattern="[0-9]{10}"
                  title="Enter a 10 digit phone number"
                  required
                />
 
                <label>Preferred visit date</label>
                <input
                  type="date"
                  min={today}
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  required
                />
 
                <textarea
                  placeholder="Message (optional)"
                  rows="3"
                  value={visitMessage}
                  onChange={(e) => setVisitMessage(e.target.value)}
                />
 
                <button type="submit">Send Visit Request</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
 
export default PropertyDetails