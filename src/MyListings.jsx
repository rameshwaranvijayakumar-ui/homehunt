import { useState } from 'react'
import { resizeImage } from './imageUtils'
 
function MyListings({ listings, ownerEmail, onAdd, onDelete }) {
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('Apartment')
  const [bedrooms, setBedrooms] = useState('2')
  const [rent, setRent] = useState('')
  const [description, setDescription] = useState('')
  const [amenities, setAmenities] = useState('')
  const [photos, setPhotos] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
 
  async function handleFiles(e) {
    const files = Array.from(e.target.files).slice(0, 4 - photos.length)
    e.target.value = ''
 
    if (files.length === 0) return
 
    setLoading(true)
    setError('')
 
    try {
      const results = await Promise.all(files.map((file) => resizeImage(file)))
      setPhotos((previous) => [...previous, ...results])
    } catch (err) {
      setError(err.message)
    }
 
    setLoading(false)
  }
 
  function removePhoto(index) {
    setPhotos((previous) => previous.filter((_, i) => i !== index))
  }
 
  function handleSubmit(e) {
    e.preventDefault()
 
    if (photos.length === 0) {
      setError('Please add at least one photo of the property.')
      return
    }
 
    onAdd({
      id: Date.now(),
      name: name.trim(),
      location: location.trim(),
      type,
      bedrooms: Number(bedrooms),
      rent: Number(rent),
      image: photos[0],
      images: photos,
      description:
        description.trim() || 'The owner has not added a description yet.',
      amenities: amenities
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      owner: ownerEmail
    })
 
    setName('')
    setLocation('')
    setType('Apartment')
    setBedrooms('2')
    setRent('')
    setDescription('')
    setAmenities('')
    setPhotos([])
    setError('')
    setShowForm(false)
    setMessage('Your property has been added and is now visible on the Home page.')
  }
 
  function handleDelete(listing) {
    if (window.confirm('Delete "' + listing.name + '"?')) {
      onDelete(listing.id)
      setMessage('')
    }
  }
 
  return (
    <div className="listings-container">
      <h2>My Listings</h2>
      <p>Add your own properties for rent. They appear on the Home page.</p>
 
      {message && <div className="success-msg">{message}</div>}
 
      {showForm ? (
        <form className="listing-form" onSubmit={handleSubmit}>
          <h3>Add New Property</h3>
 
          {error && <div className="error-msg">{error}</div>}
 
          <label>Property Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: Sunshine 2BHK Apartment"
            required
          />
 
          <label>Location (City)</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Eg: Trichy"
            required
          />
 
          <div className="form-row">
            <div>
              <label>Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Villa">Villa</option>
              </select>
            </div>
 
            <div>
              <label>Bedrooms</label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>
 
            <div>
              <label>Rent per month (₹)</label>
              <input
                type="number"
                min="500"
                value={rent}
                onChange={(e) => setRent(e.target.value)}
                required
              />
            </div>
          </div>
 
          <label>Description</label>
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell tenants about the property"
          />
 
          <label>Amenities (separate with commas)</label>
          <input
            value={amenities}
            onChange={(e) => setAmenities(e.target.value)}
            placeholder="Parking, Lift, 24x7 Water"
          />
 
          <label>Photos (up to 4)</label>
          {photos.length < 4 && (
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFiles}
            />
          )}
 
          {loading && <p>Processing photos...</p>}
 
          <div className="photo-previews">
            {photos.map((photo, index) => (
              <div className="photo-preview" key={index}>
                <img src={photo} alt={'Upload ' + (index + 1)} />
                <button type="button" onClick={() => removePhoto(index)}>
                  ✕
                </button>
              </div>
            ))}
          </div>
 
          <div className="form-buttons">
            <button type="submit" disabled={loading}>
              Add Property
            </button>
            <button
              type="button"
              className="clear-btn"
              onClick={() => {
                setShowForm(false)
                setError('')
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => {
            setMessage('')
            setShowForm(true)
          }}
        >
          + Add New Property
        </button>
      )}
 
      <div className="saved-list">
        {listings.map((listing) => (
          <div className="saved-card" key={listing.id}>
            <img src={listing.image} alt={listing.name} />
            <h3>{listing.name}</h3>
            <p>Location: {listing.location}</p>
            <p>
              {listing.type} · {listing.bedrooms} Bedrooms
            </p>
            <p>Rent: ₹{listing.rent} / month</p>
 
            <button onClick={() => handleDelete(listing)}>
              Delete Property
            </button>
          </div>
        ))}
      </div>
 
      {listings.length === 0 && !showForm && (
        <p className="empty-note">You have not added any properties yet.</p>
      )}
    </div>
  )
}
 
export default MyListings