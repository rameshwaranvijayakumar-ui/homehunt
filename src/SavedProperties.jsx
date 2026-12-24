function SavedProperties({ savedHomes, onRemove }) {
  return (
    <div className="saved-container">
      <h2>Saved Properties</h2>
      <p>Your favorite properties are here.</p>
 
      {savedHomes.length === 0 ? (
        <p>No saved properties yet.</p>
      ) : (
        <div className="saved-list">
          {savedHomes.map((home) => (
            <div className="saved-card" key={home.id}>
              <img src={home.image} alt={home.name} />
 
              <h3>{home.name}</h3>
              <p>Location: {home.location}</p>
              <p>Type: {home.type}</p>
              <p>Rent: ₹{home.rent} / month</p>
 
              <button onClick={() => onRemove(home)}>
                Remove from Saved
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
 
export default SavedProperties
 