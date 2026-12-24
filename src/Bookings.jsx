function Bookings({ bookings, onCancel }) {
  return (
    <div className="bookings-container">
      <h2>My Bookings</h2>
      <p>View your property booking details.</p>
 
      {bookings.length === 0 ? (
        <p>
          No bookings yet. Open a property and click Book Now or send a visit
          request.
        </p>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div className="booking-card" key={booking.id}>
              <h3>{booking.property}</h3>
              <p>Type: {booking.type}</p>
              <p>Location: {booking.location}</p>
              <p>Rent: ₹{booking.rent} / month</p>
 
              {booking.visitDate && <p>Visit Date: {booking.visitDate}</p>}
 
              <p>
                Status:{' '}
                <span className="status-badge">{booking.status}</span>
              </p>
 
              <button onClick={() => onCancel(booking.id)}>Cancel</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
 
export default Bookings
 
 